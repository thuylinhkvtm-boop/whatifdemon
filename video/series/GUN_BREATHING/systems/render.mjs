import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(import.meta.url);
const video = resolve(dirname(script), "../../..");
const cli = resolve(video, "node_modules/@remotion/cli/remotion-cli.js");
const entry = "src/gun-breathing.tsx";
const filter = "loudnorm=I=-14:TP=-2:LRA=11";

function run(executable, args, capture = false) {
  const result = spawnSync(executable, args, {
    cwd: video,
    encoding: "utf8",
    stdio: capture ? "pipe" : "inherit",
  });
  if (result.error || result.status !== 0)
    throw new Error(
      result.error?.message || result.stderr || executable + " failed",
    );
  return result;
}
function remotion(...args) {
  run(process.execPath, [cli, ...args]);
}
export function probe(path) {
  return JSON.parse(
    run(
      "ffprobe",
      ["-v", "error", "-show_streams", "-show_format", "-of", "json", path],
      true,
    ).stdout,
  );
}
export function loudness(path) {
  const result = run(
    "ffmpeg",
    [
      "-hide_banner",
      "-i",
      path,
      "-af",
      filter + ":print_format=json",
      "-vn",
      "-f",
      "null",
      "-",
    ],
    true,
  );
  const json = result.stderr.match(/\{\s*"input_i"[\s\S]*?\}/);
  if (!json) throw new Error("FFmpeg did not report loudness");
  return JSON.parse(json[0]);
}
export function renderHook(path) {
  mkdirSync(dirname(path), { recursive: true });
  const unmastered = resolve(dirname(path), "hook-unmastered.mp4");
  remotion(
    "render",
    entry,
    "GunBreathingHook",
    unmastered,
    "--gl=angle",
    "--concurrency=3",
    "--port=3012",
    "--quiet",
  );
  const stats = loudness(unmastered);
  const duration = probe(unmastered).streams.find(
    (stream) => stream.codec_type === "video",
  ).duration;
  const secondPass =
    filter +
    ":measured_I=" +
    stats.input_i +
    ":measured_TP=" +
    stats.input_tp +
    ":measured_LRA=" +
    stats.input_lra +
    ":measured_thresh=" +
    stats.input_thresh +
    ":offset=" +
    stats.target_offset +
    ":linear=true";
  run("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-i",
    unmastered,
    "-c:v",
    "copy",
    "-t",
    duration,
    "-af",
    secondPass,
    "-ar",
    "48000",
    "-c:a",
    "aac",
    "-b:a",
    "320k",
    "-movflags",
    "+faststart",
    path,
  ]);
  const measured = loudness(path);
  const videoStream = probe(path).streams.find(
    (stream) => stream.codec_type === "video",
  );
  if (
    videoStream?.width !== 960 ||
    videoStream.height !== 540 ||
    Number(measured.input_tp) > -1 ||
    Math.abs(Number(measured.input_i) + 14) > 1
  ) {
    throw new Error("Hook master failed resolution or loudness checks");
  }
  console.log(
    JSON.stringify({
      integratedLufs: Number(measured.input_i),
      truePeakDbtp: Number(measured.input_tp),
    }),
  );
}
export function renderStill(
  composition,
  path,
  { frame = 0, props, legacy = false } = {},
) {
  mkdirSync(dirname(path), { recursive: true });
  remotion(
    "still",
    legacy ? "src/index.ts" : entry,
    composition,
    path,
    "--frame=" + frame,
    "--gl=angle",
    "--port=3012",
    "--quiet",
    ...(legacy ? ["--scale=0.5"] : []),
    ...(props ? ["--props=" + JSON.stringify(props)] : []),
  );
}
if (process.argv[1] && resolve(process.argv[1]) === script) {
  renderHook(
    resolve(
      process.argv[2] ??
        resolve(
          video,
          "../out/gun-breathing/GB_EP001_ZENITSU_HOOK_POC_540p.mp4",
        ),
    ),
  );
}

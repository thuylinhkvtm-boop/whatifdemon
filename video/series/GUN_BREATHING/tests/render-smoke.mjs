import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loudness, probe, renderStill } from "../systems/render.mjs";
import { hookBeats } from "../systems/presets.ts";

const output = resolve(process.argv[2] ?? "../out/gun-breathing");
const name = "GB_EP001_ZENITSU_HOOK_POC_540p.mp4";
const sample = resolve(output, name);
const media = probe(sample);
const video = media.streams.find((stream) => stream.codec_type === "video");
const audio = media.streams.find((stream) => stream.codec_type === "audio");
assert.equal(video.codec_name, "h264");
assert.equal(video.width, 960);
assert.equal(video.height, 540);
assert.equal(video.nb_frames, "360");
assert.equal(video.r_frame_rate, "30/1");
assert.equal(video.avg_frame_rate, "30/1");
assert.equal(audio.codec_name, "aac");
assert.equal(audio.sample_rate, "48000");
assert.ok(Math.abs(Number(media.format.duration) - 12) < 0.04);
const mix = loudness(sample);
assert.ok(Math.abs(Number(mix.input_i) + 14) <= 1);
assert.ok(Number(mix.input_tp) <= -1);

const defaultFrame = resolve(output, "early-rank.jpg");
const comparison = resolve(output, "standard-rank-alternate.jpg");
const frame = hookBeats(12, "early").rank + 10;
const altFrame = hookBeats(12, "standard").rank + 10;
renderStill("GunBreathingHook", defaultFrame, { frame });
renderStill("GunBreathingHook", comparison, {
  frame: altFrame,
  props: {
    rank: "A",
    overallScore: 81.25,
    themeId: "water",
    timing: "standard",
  },
});
assert.notDeepEqual(readFileSync(defaultFrame), readFileSync(comparison));
renderStill("GunBreathingForm", resolve(output, "form-showcase.jpg"), {
  frame: 25,
  props: { formId: "thunder-chain", allowUltimate: false },
});
renderStill(
  "GunBreathingThumbnail",
  resolve(output, "GB_EP001_ZENITSU_THUMBNAIL.jpg"),
);
const thumbnail = probe(resolve(output, "GB_EP001_ZENITSU_THUMBNAIL.jpg"))
  .streams[0];
assert.deepEqual([thumbnail.width, thumbnail.height], [1280, 720]);
renderStill("GunBreathingLeaderboard", resolve(output, "leaderboard.jpg"));
const legacy = resolve(output, "legacy-smoke.jpg");
renderStill("WhatIfV2", legacy, { frame: 605, legacy: true });
const old = probe(legacy).streams[0];
assert.deepEqual([old.width, old.height], [540, 960]);
console.log(
  "PASS: hook master, editable rank/theme/timing, standalone form, thumbnail, leaderboard and legacy render",
);

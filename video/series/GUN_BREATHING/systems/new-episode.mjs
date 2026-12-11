import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  loadDatabase,
  validateDatabase,
  validateEpisode,
} from "./database.mjs";

const scriptPath = fileURLToPath(import.meta.url);
const defaultDirectory = resolve(dirname(scriptPath), "../episodes");
const json = (value) => JSON.stringify(value, null, 2) + "\n";

export function createEpisode(
  episodeId,
  directory = defaultDirectory,
  db = loadDatabase(),
) {
  const index = validateDatabase(db);
  const entry = index.episodes.get(episodeId);
  if (!entry)
    throw new Error("Episode ID must exist in database/episodes.json");
  if (entry.approvalStatus !== "DRAFT")
    throw new Error("Only draft entries can be scaffolded");
  const character = index.characters.get(entry.characterId);
  const formIds = character.adaptationIds;
  const ultimateFormId =
    formIds.find((id) => index.forms.get(id).isUltimate) ?? null;
  const config = {
    ...entry,
    aspectRatio: "16:9",
    durationSeconds: 150,
    voice: db.settings.voice,
    formIds,
    ultimateFormId,
    rankEvaluationId: character.rankEvaluationId,
    assetDependencies: character.assetId ? [character.assetId] : [],
  };
  validateEpisode(config, db, index);
  const destination = join(
    directory,
    "GB_EP" +
      String(entry.number).padStart(3, "0") +
      "_" +
      entry.characterId.toUpperCase(),
  );
  mkdirSync(directory, { recursive: true });
  mkdirSync(destination);
  for (const folder of [
    "script",
    "direction",
    "assets",
    "audio",
    "renders",
    "qa",
  ])
    mkdirSync(join(destination, folder));
  const files = {
    "README.md":
      "# " + entry.id + " — " + character.name + "\n\n" + entry.premise + "\n",
    "episode.json": json(config),
    "character_profile.json": json(character),
    "rank_evaluation.json": json(
      character.rankEvaluationId
        ? index.rankings.get(character.rankEvaluationId)
        : {
            characterId: character.id,
            episodeId,
            rulesVersion: db.settings.version,
            scores: null,
            evidence: [],
            approvalStatus: "DRAFT",
          },
    ),
    "canon_research.md":
      "# Canon research\n\n- [Starting reference](" +
      character.canonReference +
      ")\n- Citation and form verification pending.\n",
    "script/script_en.txt": "",
    "script/script_vi_reference.md":
      "# Vietnamese reference\n\nPending English script.\n",
    "direction/hook_direction.md":
      "# Hook direction\n\nRecognition → transformation → proof → stats → rank → challenge.\n",
    "direction/storyboard.md":
      "# Storyboard\n\nAdd composition, movement, and outcome for each beat.\n",
    "direction/shotlist.json": json([]),
    "direction/form_showcase.md":
      "# Form showcase\n\nLog anticipation, execution, impact and recovery for each form.\n",
    "qa/QA_REPORT.md":
      "# Quality assurance\n\nTests pending. Record timestamps, measured audio and video specs, and gate results.\n",
    "APPROVAL.md":
      "# Approval\n\n- [ ] Character and rank\n- [ ] Script\n- [ ] Hook\n- [ ] Draft\n- [ ] Final and publication approval\n",
  };
  for (const [path, body] of Object.entries(files))
    writeFileSync(join(destination, path), body, { flag: "wx" });
  return destination;
}
if (process.argv[1] && resolve(process.argv[1]) === scriptPath) {
  try {
    console.log(createEpisode(process.argv[2], process.argv[3]));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

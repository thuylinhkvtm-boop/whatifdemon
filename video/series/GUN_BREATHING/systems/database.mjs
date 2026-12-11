import { readFileSync, statSync, realpathSync } from "node:fs";
import { dirname, resolve, relative, isAbsolute, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { approvalStates, evaluateRank, ranks } from "./ranking.ts";

const seriesRoot = dirname(dirname(fileURLToPath(import.meta.url)));
export const publicRoot = resolve(seriesRoot, "../../public");
const tables = [
  "characters",
  "breathing_styles",
  "forms",
  "rankings",
  "matchups",
  "episodes",
  "assets",
];
const voice = {
  provider: "ElevenLabs",
  gateway: "Vibi",
  name: "Joel",
  voiceId: "Xju4Klbc1r0SkckSAl5Q",
  language: "en",
};
const string = (value) => typeof value === "string" && value.trim().length > 0;
const strings = (value) => Array.isArray(value) && value.every(string);
const nullableString = (value) => value === null || string(value);
const duration = (value, min, max) =>
  Number.isFinite(value) && value >= min && value <= max;
const status = (row) => approvalStates.includes(row.approvalStatus);

const schemas = {
  characters: (row) =>
    string(row.name) &&
    string(row.affiliation) &&
    string(row.canonReference) &&
    ["assetId", "breathingStyleId", "rankEvaluationId", "visualIdentity"].every(
      (key) => nullableString(row[key]),
    ) &&
    [
      "canonAbilities",
      "canonForms",
      "existingVariations",
      "adaptationIds",
      "strengths",
      "weaknesses",
      "matchupIds",
      "animationRequirements",
    ].every((key) => strings(row[key])) &&
    row.provenance === "CANON" &&
    status(row),
  breathing_styles: (row) =>
    string(row.name) &&
    string(row.visualLanguage) &&
    row.provenance === "CANON" &&
    row.visualLanguageProvenance === "ORIGINAL_SERIES_CREATION" &&
    ["TECHNICAL_PREVIEW", "DESIGN_ONLY"].includes(row.themeStatus) &&
    status(row),
  forms: (row) =>
    [
      "characterId",
      "breathingStyleId",
      "canonFormName",
      "canonFormNumber",
      "canonReference",
      "adaptationName",
      "description",
      "animationId",
      "cameraPresetId",
      "vfxPresetId",
      "sfxPresetId",
    ].every((key) => string(row[key])) &&
    nullableString(row.variant) &&
    row.canonProvenance === "CANON" &&
    row.provenance === "ORIGINAL_SERIES_CREATION" &&
    duration(row.revealDuration, 0.1, 15) &&
    strings(row.limitations) &&
    row.limitations.length > 0 &&
    typeof row.isUltimate === "boolean" &&
    status(row),
  rankings: (row) =>
    string(row.characterId) &&
    string(row.episodeId) &&
    string(row.rulesVersion) &&
    ranks.includes(row.expectedRank) &&
    row.scores &&
    typeof row.scores === "object" &&
    Array.isArray(row.evidence) &&
    row.evidence.length === 4 &&
    row.evidence.every(
      (item) => item && string(item.formId) && string(item.reason),
    ) &&
    status(row),
  matchups: (row) =>
    string(row.characterId) &&
    nullableString(row.opponentId) &&
    string(row.premise) &&
    row.provenance === "WHAT_IF_ASSUMPTION" &&
    status(row),
  episodes: (row) =>
    Number.isInteger(row.number) &&
    row.number >= 1 &&
    row.id === "GB" + String(row.number).padStart(3, "0") &&
    string(row.characterId) &&
    string(row.breathingStyleId) &&
    ranks.includes(row.proposedRank) &&
    nullableString(row.opponentId) &&
    string(row.premise) &&
    row.provenance === "WHAT_IF_ASSUMPTION" &&
    status(row),
  assets: (row) =>
    row.kind === "procedural"
      ? row.file === null
      : row.kind === "public" && string(row.file),
};
export function loadDatabase(root = resolve(seriesRoot, "database")) {
  return Object.fromEntries(
    [...tables, "settings"].map((name) => [
      name,
      JSON.parse(readFileSync(resolve(root, name + ".json"), "utf8")),
    ]),
  );
}
export function validateVoice(value) {
  if (!value || Object.keys(voice).some((key) => value[key] !== voice[key]))
    throw new Error("Invalid locked voice configuration");
}
export function requireAsset(file, root = publicRoot) {
  if (
    !string(file) ||
    isAbsolute(file) ||
    file.includes("\\") ||
    file.includes(":") ||
    file.split("/").some((part) => part === ".." || part === "." || !part)
  ) {
    throw new Error("Invalid asset path " + file);
  }
  const realRoot = realpathSync(root);
  try {
    const realFile = realpathSync(resolve(realRoot, file)),
      subpath = relative(realRoot, realFile);
    if (
      isAbsolute(subpath) ||
      subpath === ".." ||
      subpath.startsWith(".." + sep) ||
      !statSync(realFile).isFile()
    )
      throw new Error();
  } catch {
    throw new Error("Missing asset " + file);
  }
}

const requireRef = (table, id, where) => {
  const row = table.get(id);
  if (!row) throw new Error(where + " refers to unknown ID " + id);
  return row;
};
export function validateDatabase(db, root = publicRoot) {
  if (
    !string(db.settings?.version) ||
    !approvalStates.includes(db.settings.thresholdStatus)
  )
    throw new Error("Invalid settings schema");
  validateVoice(db.settings.voice);
  evaluateRank(
    { compatibility: 0, adaptability: 0, combat: 0, counterplay: 0 },
    db.settings,
  );
  const indexes = {};
  for (const name of tables) {
    if (!Array.isArray(db[name])) throw new Error("Invalid table " + name);
    const table = new Map();
    for (const row of db[name]) {
      if (!row || !string(row.id) || !schemas[name](row))
        throw new Error("Invalid schema in " + name + ": " + row?.id);
      if (table.has(row.id))
        throw new Error("Duplicate ID in " + name + ": " + row.id);
      table.set(row.id, row);
    }
    indexes[name] = table;
  }
  const {
    characters,
    breathing_styles: styles,
    forms,
    rankings,
    matchups,
    episodes,
    assets,
  } = indexes;
  for (const row of characters.values()) {
    if (row.breathingStyleId) requireRef(styles, row.breathingStyleId, row.id);
    if (row.assetId) requireRef(assets, row.assetId, row.id);
    const links = [
      [forms, row.adaptationIds],
      [rankings, row.rankEvaluationId ? [row.rankEvaluationId] : []],
      [matchups, row.matchupIds],
    ];
    for (const [table, ids] of links)
      for (const id of ids) {
        if (requireRef(table, id, row.id).characterId !== row.id)
          throw new Error("Mismatched character for " + id);
      }
  }
  for (const row of forms.values()) {
    if (
      requireRef(characters, row.characterId, row.id).breathingStyleId !==
      row.breathingStyleId
    )
      throw new Error("Mismatched form style");
    requireRef(styles, row.vfxPresetId, row.id);
    requireAsset(row.sfxPresetId, root);
  }
  for (const row of matchups.values()) {
    requireRef(characters, row.characterId, row.id);
    if (row.opponentId) requireRef(characters, row.opponentId, row.id);
  }
  for (const row of episodes.values()) {
    if (
      requireRef(characters, row.characterId, row.id).breathingStyleId !==
      row.breathingStyleId
    )
      throw new Error("Mismatched episode style");
    if (row.opponentId) requireRef(characters, row.opponentId, row.id);
  }
  const rankedEpisodes = new Set();
  for (const row of rankings.values()) {
    if (rankedEpisodes.has(row.episodeId))
      throw new Error("Duplicate episode evaluation " + row.episodeId);
    rankedEpisodes.add(row.episodeId);
    if (
      requireRef(episodes, row.episodeId, row.id).characterId !==
      row.characterId
    )
      throw new Error("Mismatched rank character");
    if (
      row.rulesVersion !== db.settings.version ||
      evaluateRank(row.scores, db.settings).rank !== row.expectedRank
    )
      throw new Error("Mismatched rank evaluation");
    for (const evidence of row.evidence) {
      if (
        requireRef(forms, evidence.formId, row.id).characterId !==
        row.characterId
      )
        throw new Error("Mismatched rank evidence");
    }
  }
  for (const row of assets.values())
    if (row.kind === "public") requireAsset(row.file, root);
  return indexes;
}

export function validateEpisode(config, db, indexes = validateDatabase(db)) {
  if (!schemas.episodes(config)) throw new Error("Invalid episode schema");
  if (
    !duration(config.durationSeconds, 120, 180) ||
    config.aspectRatio !== "16:9"
  )
    throw new Error("Invalid episode duration or aspect ratio");
  validateVoice(config.voice);
  const source = requireRef(indexes.episodes, config.id, config.id);
  if (
    source.characterId !== config.characterId ||
    source.breathingStyleId !== config.breathingStyleId ||
    source.opponentId !== config.opponentId ||
    source.proposedRank !== config.proposedRank
  )
    throw new Error("Episode differs from catalog");
  if (
    !strings(config.formIds) ||
    !strings(config.assetDependencies) ||
    new Set(config.formIds).size !== config.formIds.length ||
    new Set(config.assetDependencies).size !== config.assetDependencies.length
  )
    throw new Error("Invalid form or dependency list");
  for (const id of config.formIds) {
    if (
      requireRef(indexes.forms, id, config.id).characterId !==
      config.characterId
    )
      throw new Error("Mismatched episode form");
  }
  for (const id of config.assetDependencies)
    requireRef(indexes.assets, id, config.id);
  if (
    config.ultimateFormId !== null &&
    (!config.formIds.includes(config.ultimateFormId) ||
      !indexes.forms.get(config.ultimateFormId)?.isUltimate)
  )
    throw new Error("Invalid episode ultimate form");
  if (
    config.rankEvaluationId !== null &&
    requireRef(indexes.rankings, config.rankEvaluationId, config.id)
      .episodeId !== config.id
  )
    throw new Error("Invalid episode rank evaluation");
  const hook = config.hook;
  if (hook) {
    if (
      hook.characterId !== config.characterId ||
      hook.breathingStyleId !== config.breathingStyleId ||
      hook.opponentId !== config.opponentId ||
      hook.rank !== config.proposedRank ||
      !duration(hook.durationSeconds, 10, 15) ||
      !["early", "standard"].includes(hook.timing) ||
      !config.formIds.includes(hook.signatureFormId) ||
      indexes.forms.get(hook.signatureFormId).isUltimate ||
      !config.assetDependencies.includes(hook.fictionalPropId) ||
      !Array.isArray(hook.attributes) ||
      hook.attributes.length === 0 ||
      !hook.attributes.every(
        (item) => string(item?.name) && string(item?.value),
      ) ||
      !duration(hook.overallScore, 0, 100)
    )
      throw new Error("Invalid episode hook");
    requireRef(indexes.breathing_styles, hook.themeId, config.id);
    const evaluation = requireRef(
      indexes.rankings,
      config.rankEvaluationId,
      config.id,
    );
    if (
      evaluateRank(evaluation.scores, db.settings).overallScore !==
      hook.overallScore
    )
      throw new Error("Hook score differs from evaluation");
  }
  return config;
}

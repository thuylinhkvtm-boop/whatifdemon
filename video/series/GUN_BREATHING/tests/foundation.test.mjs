import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { evaluateRank, leaderboard } from "../systems/ranking.ts";
import { hookBeats, rankEffects, themes } from "../systems/presets.ts";
import {
  loadDatabase,
  requireAsset,
  validateDatabase,
  validateEpisode,
  validateVoice,
} from "../systems/database.mjs";
import { createEpisode } from "../systems/new-episode.mjs";

const db = loadDatabase();
const pilot = JSON.parse(
  readFileSync(
    new URL("../episodes/GB_EP001_ZENITSU/episode.json", import.meta.url),
    "utf8",
  ),
);
const copy = () => structuredClone(db);
const all = (score) => ({
  compatibility: score,
  adaptability: score,
  combat: score,
  counterplay: score,
});

test("weighted score and configured rank equal the pilot", () => {
  assert.deepEqual(evaluateRank(db.rankings[0].scores, db.settings), {
    rank: "S",
    overallScore: 89.35,
  });
  assert.throws(() => evaluateRank(all(Infinity), db.settings), /criterion/);
  assert.throws(
    () => evaluateRank(all(90), { ...db.settings, weights: all(30) }),
    /configuration/,
  );
});
test("exact rank thresholds and the hundredth below", () => {
  for (const [score, rank] of [
    [0, "D"],
    [49.99, "D"],
    [50, "C"],
    [64.99, "C"],
    [65, "B"],
    [74.99, "B"],
    [75, "A"],
    [84.99, "A"],
    [85, "S"],
    [94.99, "S"],
    [95, "SS"],
    [100, "SS"],
  ]) {
    assert.equal(evaluateRank(all(score), db.settings).rank, rank);
  }
});
test("real database and pilot schema", () => {
  assert.equal(validateDatabase(db).episodes.size, 15);
  assert.equal(validateEpisode(pilot, db).id, "GB001");
  const broken = copy();
  delete broken.forms[0].description;
  assert.throws(() => validateDatabase(broken), /schema in forms/);
});
test("duplicate IDs and mismatched foreign references fail validation", () => {
  const duplicate = copy();
  duplicate.forms.push(duplicate.forms[0]);
  assert.throws(() => validateDatabase(duplicate), /Duplicate ID/);
  const orphan = copy();
  orphan.forms[0].characterId = "unknown";
  assert.throws(
    () => validateDatabase(orphan),
    /Mismatched character|unknown ID/,
  );
  const wrongOwner = copy();
  wrongOwner.rankings[0].characterId = "akaza";
  assert.throws(
    () => validateDatabase(wrongOwner),
    /Mismatched character|Mismatched rank/,
  );
});
test("duration, signature and voice requirements", () => {
  assert.equal(
    validateEpisode({ ...pilot, durationSeconds: 180 }, db).durationSeconds,
    180,
  );
  assert.throws(
    () => validateEpisode({ ...pilot, durationSeconds: 181 }, db),
    /duration/,
  );
  assert.throws(
    () =>
      validateEpisode(
        { ...pilot, hook: { ...pilot.hook, durationSeconds: 16 } },
        db,
      ),
    /hook/,
  );
  assert.throws(
    () =>
      validateEpisode(
        {
          ...pilot,
          hook: { ...pilot.hook, signatureFormId: pilot.ultimateFormId },
        },
        db,
      ),
    /hook/,
  );
  assert.throws(
    () => validateVoice({ ...pilot.voice, voiceId: "different" }),
    /locked voice/,
  );
});
test("assets exist and unknown/traversal dependencies are rejected", () => {
  assert.doesNotThrow(() => requireAsset("sfx/boom.wav"));
  assert.throws(() => requireAsset("sfx/missing.wav"), /Missing asset/);
  assert.throws(() => requireAsset("../secret.txt"), /Invalid asset/);
  assert.throws(
    () => validateEpisode({ ...pilot, assetDependencies: ["missing"] }, db),
    /unknown ID/,
  );
  for (const effect of Object.values(rankEffects))
    requireAsset("sfx/" + effect.sound + ".wav");
  for (const theme of Object.values(themes))
    requireAsset("sfx/" + theme.activation + ".wav");
});
test("leaderboard filters unpublished proposals and future episode spoilers", () => {
  const project = (rows, upTo) =>
    leaderboard(rows, db.episodes, db.characters, db.settings, upTo);
  assert.deepEqual(project(db.rankings, 1), []);
  for (const approvalStatus of ["APPROVED", "LOCKED", "PUBLISHED"]) {
    const sample = [{ ...db.rankings[0], approvalStatus }];
    assert.equal(project(sample, 1)[0].rank, "S");
    assert.deepEqual(project(sample, 0), []);
  }
  assert.throws(
    () =>
      project(
        [
          {
            ...db.rankings[0],
            approvalStatus: "PUBLISHED",
            rulesVersion: "0.9",
          },
        ],
        1,
      ),
    /original rules version/,
  );
});
test("episode generator creates independent draft and refuses to replace it", () => {
  const temporary = mkdtempSync(join(tmpdir(), "gun-breathing-"));
  try {
    const folder = createEpisode("GB002", temporary, db);
    const episode = JSON.parse(readFileSync(join(folder, "episode.json")));
    assert.equal(validateEpisode(episode, db).characterId, "rengoku");
    assert.equal(
      readFileSync(join(folder, "script", "script_en.txt"), "utf8"),
      "",
    );
    assert.throws(() => createEpisode("GB002", temporary, db), {
      code: "EEXIST",
    });
    assert.throws(
      () => createEpisode("../invalid", temporary, db),
      /must exist/,
    );
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
});
test("rank timing supports pacing comparison and separates all primary event cues", () => {
  const early = hookBeats(12, "early"),
    standard = hookBeats(12, "standard");
  for (const sequence of [early, standard]) {
    const ordered = [
      sequence.transform,
      sequence.lock,
      sequence.launch,
      sequence.impact,
      sequence.stats,
      sequence.rank,
      sequence.challenge,
      sequence.end,
    ];
    assert.ok(
      ordered.every((beat, index) => index === 0 || beat > ordered[index - 1]),
    );
  }
  assert.ok(early.rank >= 150 && early.rank <= 240);
  assert.ok(standard.rank > early.rank && standard.rank < 450);
  assert.throws(() => hookBeats(9, "early"), /Hook duration/);
});

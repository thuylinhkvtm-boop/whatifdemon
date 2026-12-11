export const ranks = ["SS", "S", "A", "B", "C", "D"] as const;
export type Rank = (typeof ranks)[number];
export const criteria = [
  "compatibility",
  "adaptability",
  "combat",
  "counterplay",
] as const;
export type Scores = Record<(typeof criteria)[number], number>;
export type RankRules = {
  version: string;
  weights: Scores;
  thresholds: Record<Rank, number>;
};

export const approvalStates = [
  "DRAFT",
  "REVIEW_REQUIRED",
  "APPROVED",
  "LOCKED",
  "PUBLISHED",
  "DEPRECATED",
];
const publicStates = new Set(["APPROVED", "LOCKED", "PUBLISHED"]);

export function evaluateRank(scores: Scores, rules: RankRules) {
  if (
    !criteria.every(
      (key) =>
        Number.isFinite(scores[key]) && scores[key] >= 0 && scores[key] <= 100,
    )
  ) {
    throw new Error("Each criterion requires a score in [0, 100]");
  }
  if (
    !criteria.every(
      (key) => Number.isInteger(rules.weights[key]) && rules.weights[key] > 0,
    ) ||
    criteria.reduce((sum, key) => sum + rules.weights[key], 0) !== 100 ||
    rules.thresholds.D !== 0 ||
    !ranks.every((rank, index) => {
      const minimum = rules.thresholds[rank];
      return (
        Number.isFinite(minimum) &&
        minimum >= 0 &&
        minimum <= 100 &&
        (index === 0 || minimum < rules.thresholds[ranks[index - 1]])
      );
    })
  )
    throw new Error("Invalid ranking configuration");
  const points = criteria.reduce(
    (sum, key) => sum + scores[key] * rules.weights[key],
    0,
  );
  const overallScore = Math.round(points + 1e-9) / 100;
  const rank = ranks.find(
    (candidate) => overallScore >= rules.thresholds[candidate],
  )!;
  return { rank, overallScore };
}

export function leaderboard<
  E extends {
    id: string;
    number: number;
    characterId: string;
    breathingStyleId: string;
  },
  C extends { id: string; name: string; assetId: string | null },
>(
  evaluations: {
    characterId: string;
    episodeId: string;
    approvalStatus: string;
    rulesVersion: string;
    scores: Scores;
  }[],
  episodes: E[],
  characters: C[],
  rules: RankRules,
  upToEpisode: number,
) {
  return evaluations
    .filter((row) => publicStates.has(row.approvalStatus))
    .flatMap((row) => {
      const episode = episodes.find(
        (candidate) =>
          candidate.id === row.episodeId &&
          candidate.characterId === row.characterId,
      );
      const character = characters.find(
        (candidate) => candidate.id === row.characterId,
      );
      if (!episode || !character || episode.number > upToEpisode) return [];
      if (row.rulesVersion !== rules.version)
        throw new Error("Load the original rules version for " + row.episodeId);
      return [{ ...evaluateRank(row.scores, rules), character, episode }];
    })
    .sort(
      (a, b) =>
        b.overallScore - a.overallScore || a.episode.number - b.episode.number,
    );
}

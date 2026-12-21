import { ratingScale, type FeedbackEntry } from "./types";

export function summarize(entries: FeedbackEntry[]) {
  const total = entries.length;
  const share = (count: number) => (total ? (count / total) * 100 : 0);
  const sum = entries.reduce((acc, e) => acc + e.rating, 0);

  return {
    total,
    visitorTotal: entries.filter((e) => e.origin === "visitor").length,
    average: total ? sum / total : 0,
    satisfiedPercent: Math.round(share(entries.filter((e) => e.rating >= 4).length)),
    distribution: ratingScale
      .map((step) => {
        const count = entries.filter((e) => e.rating === step.value).length;
        return { ...step, count, percent: share(count) };
      })
      .reverse(),
  };
}

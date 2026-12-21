export type Rating = 1 | 2 | 3 | 4 | 5;

export type FeedbackEntry = {
  /** Internal key only. Never shown in the interface. */
  id: string;
  rating: Rating;
  comment: string;
  /** Day only (YYYY-MM-DD); the exact time is deliberately not kept. */
  date: string;
  /** demo = bundled sample, visitor = submitted through the form */
  origin: "demo" | "visitor";
};

export type NewFeedback = Pick<FeedbackEntry, "rating" | "comment">;

/**
 * Everything the interface needs from a data source. To go live, write another
 * implementation that calls your API and export it from ./repository.
 */
export interface FeedbackRepository {
  /** Oldest first. */
  list(): Promise<FeedbackEntry[]>;
  add(input: NewFeedback): Promise<FeedbackEntry>;
  /** Removes entries this visitor saved on this device. */
  clearOwn(): Promise<void>;
}

/** Lowest to highest. `ratingLabel` relies on this order. */
export const ratingScale: { value: Rating; label: string; color: string }[] = [
  { value: 1, label: "Very Dissatisfied", color: "#f2b3a9" },
  { value: 2, label: "Dissatisfied", color: "#f7cdb4" },
  { value: 3, label: "Neutral", color: "#f3dfae" },
  { value: 4, label: "Satisfied", color: "#cfdcae" },
  { value: 5, label: "Very Satisfied", color: "#f6bcc6" },
];

export const ratingLabel = (rating: Rating) => ratingScale[rating - 1].label;

export const MAX_COMMENT_LENGTH = 500;

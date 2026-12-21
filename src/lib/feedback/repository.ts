import { demoFeedback } from "@/data/feedback";
import { MAX_COMMENT_LENGTH, type FeedbackEntry, type FeedbackRepository } from "./types";

const STORAGE_KEY = "berrys-feedback-v1";

function isEntry(value: unknown): value is FeedbackEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === "string" &&
    typeof entry.comment === "string" &&
    typeof entry.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
    [1, 2, 3, 4, 5].includes(entry.rating as number)
  );
}

function readOwn(): FeedbackEntry[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isEntry).map((e) => ({ ...e, origin: "visitor" as const }));
  } catch {
    return [];
  }
}

function today() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Saves to this browser only. Nothing is sent to the café or any server. */
const localRepository: FeedbackRepository = {
  async list() {
    return [...demoFeedback, ...readOwn()];
  },
  async add({ rating, comment }) {
    const entry: FeedbackEntry = {
      id: `own-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      rating,
      comment: comment.trim().slice(0, MAX_COMMENT_LENGTH),
      date: today(),
      origin: "visitor",
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...readOwn(), entry]));
    return entry;
  },
  async clearOwn() {
    localStorage.removeItem(STORAGE_KEY);
  },
};

/** Swap this one export when a real backend is ready. */
export const feedbackRepository: FeedbackRepository = localRepository;

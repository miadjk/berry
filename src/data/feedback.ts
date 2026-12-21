import type { FeedbackEntry } from "@/lib/feedback/types";

/**
 * Demo entries only: written for the preview, not left by real customers.
 * Empty this array before launch. Keep entries oldest first.
 */
export const demoFeedback: FeedbackEntry[] = [
  {
    id: "demo-1",
    rating: 5,
    comment: "The ube matcha was so pretty I almost didn’t want to stir it.",
    date: "2026-11-21",
    origin: "demo",
  },
  {
    id: "demo-2",
    rating: 4,
    comment: "Lechon kawali was crispy and the atchara was a nice touch.",
    date: "2026-11-24",
    origin: "demo",
  },
  {
    id: "demo-3",
    rating: 3,
    comment: "Good food, but we waited a while for our table.",
    date: "2026-11-29",
    origin: "demo",
  },
  {
    id: "demo-4",
    rating: 5,
    comment: "Shared the noodles and the skewers. Coming back with my sister.",
    date: "2026-12-03",
    origin: "demo",
  },
  {
    id: "demo-5",
    rating: 2,
    comment: "My fries were cold by the time I got home.",
    date: "2026-12-06",
    origin: "demo",
  },
  { id: "demo-6", rating: 4, comment: "", date: "2026-12-10", origin: "demo" },
  {
    id: "demo-7",
    rating: 5,
    comment: "Big serving of bolognese. I had enough for lunch the next day!",
    date: "2026-12-13",
    origin: "demo",
  },
  {
    id: "demo-8",
    rating: 4,
    comment: "Cozy spot. Would love to see more pastries.",
    date: "2026-12-17",
    origin: "demo",
  },
];

"use client";

import { Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SmileyFace } from "@/components/ui/SmileyFace";
import { ratingLabel, type FeedbackEntry } from "@/lib/feedback/types";

const PAGE_SIZE = 6;

// Dates are day-only, so format in UTC to avoid shifting them by a time zone.
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

type Props = {
  entries: (FeedbackEntry & { label: string })[];
  onClearOwn: () => Promise<void>;
};

export function FeedbackList({ entries, onClearOwn }: Props) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? entries : entries.slice(0, PAGE_SIZE);
  const hasOwn = entries.some((e) => e.origin === "visitor");

  return (
    <div className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-serif text-3xl">What people are saying</h3>
        {hasOwn && (
          <button
            type="button"
            onClick={onClearOwn}
            className="inline-flex min-h-11 items-center gap-2 text-sm text-berry underline-offset-4 hover:underline"
          >
            <Trash2 className="size-4" aria-hidden />
            Remove my feedback
          </button>
        )}
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ id, label, rating, comment, date, origin }) => (
          <motion.li
            key={id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`flex flex-col rounded-3xl border bg-milk p-5 ${
              origin === "visitor" ? "border-berry/50" : "border-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              <SmileyFace rating={rating} className="size-11 shrink-0" />
              <div className="min-w-0">
                <p className="text-[0.95rem] font-semibold leading-snug">{label}</p>
                <p className="text-sm text-mocha">{ratingLabel(rating)}</p>
              </div>
            </div>
            <p className={`mt-4 wrap-anywhere ${comment ? "" : "text-sm italic text-mocha"}`}>
              {comment || "Left a rating without a comment."}
            </p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-mocha">
              <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
              <span
                className={`rounded-full px-2.5 py-1 ${
                  origin === "visitor"
                    ? "bg-petal text-berry-dark"
                    : "border border-dashed border-mocha/50"
                }`}
              >
                {origin === "visitor" ? "Your submission" : "Demo feedback"}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>

      {entries.length > PAGE_SIZE && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="mx-auto mt-7 flex min-h-11 items-center rounded-full border border-berry/35 bg-milk px-6 text-sm font-medium text-berry transition-colors hover:border-berry"
        >
          {showAll ? "Show fewer" : `Show all ${entries.length}`}
        </button>
      )}
    </div>
  );
}

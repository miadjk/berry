"use client";

import { Heart, Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { buttonStyles } from "@/components/ui/ButtonLink";
import { SmileyFace } from "@/components/ui/SmileyFace";
import {
  MAX_COMMENT_LENGTH,
  ratingLabel,
  ratingScale,
  type NewFeedback,
  type Rating,
} from "@/lib/feedback/types";

export function FeedbackForm({ onSubmit }: { onSubmit: (input: NewFeedback) => Promise<void> }) {
  const [rating, setRating] = useState<Rating | null>(null);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const thanksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) thanksRef.current?.focus({ preventScroll: true });
  }, [sent]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (rating === null) {
      setError("Pick the face that fits your visit first.");
      return;
    }
    setSending(true);
    setError("");
    try {
      await onSubmit({ rating, comment });
      setSent(true);
      setRating(null);
      setComment("");
    } catch {
      setError(
        "Your feedback couldn’t be saved. Check that your browser allows site storage, then try again.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-[2rem] bg-milk p-5 shadow-soft sm:p-8">
      {sent ? (
        <motion.div
          key="thanks"
          ref={thanksRef}
          tabIndex={-1}
          role="status"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex min-h-96 flex-col items-center justify-center text-center outline-none"
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0.4, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 13 }}
            >
              <SmileyFace rating={5} className="size-24" />
            </motion.div>
            {[-46, -16, 16, 46].map((x, i) => (
              <motion.span
                key={x}
                aria-hidden
                className="absolute left-1/2 top-2 -ml-2 text-oven"
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], x, y: i % 2 ? -62 : -44 }}
                transition={{ duration: 1.5, delay: 0.15 + i * 0.08, ease: "easeOut" }}
              >
                <Heart className="size-4 fill-current" />
              </motion.span>
            ))}
          </div>
          <p className="mt-6 max-w-md font-serif text-xl leading-relaxed">
            Thank you for sharing your experience with us! Your feedback helps us make every café
            visit even better.
          </p>
          <p className="mt-3 max-w-sm text-sm text-mocha">
            This is a demo, so your note was saved in this browser only. The café hasn’t received
            it.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className={`${buttonStyles.outline} mt-6`}
          >
            Share another
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <fieldset aria-describedby="rating-message">
            <legend className="text-lg font-semibold">How satisfied were you?</legend>
            <div className="mt-4 flex justify-between gap-1 sm:justify-start sm:gap-4">
              {ratingScale.map(({ value, label }) => {
                const selected = rating === value;
                return (
                  <label key={value} title={label} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      value={value}
                      checked={selected}
                      onChange={() => {
                        setRating(value);
                        setError("");
                      }}
                      className="peer sr-only"
                    />
                    <motion.span
                      className={`block rounded-full p-1 transition-[opacity,box-shadow] duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-berry ${
                        selected
                          ? "shadow-[0_0_0_3px_var(--color-berry)]"
                          : rating
                            ? "opacity-50 hover:opacity-100"
                            : ""
                      }`}
                      animate={
                        selected
                          ? { scale: [1, 1.25, 1.08], rotate: [0, -10, 8, 0] }
                          : { scale: 1, rotate: 0 }
                      }
                      whileHover={selected ? undefined : { scale: 1.1 }}
                      transition={{ duration: 0.45 }}
                    >
                      <SmileyFace rating={value} className="size-12 sm:size-15" />
                    </motion.span>
                    <span className="sr-only">{label}</span>
                  </label>
                );
              })}
            </div>
            <p
              id="rating-message"
              aria-live="polite"
              className={`mt-4 min-h-6 ${error ? "text-berry" : rating ? "font-serif text-xl text-berry" : "text-sm text-mocha"}`}
            >
              {error || (rating ? ratingLabel(rating) : "Tap a face to rate your visit.")}
            </p>
          </fieldset>

          <label htmlFor="comment" className="mt-5 block text-lg font-semibold">
            Anything to add? <span className="text-sm font-normal text-mocha">(optional)</span>
          </label>
          <textarea
            id="comment"
            rows={4}
            maxLength={MAX_COMMENT_LENGTH}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            aria-describedby="comment-hint"
            placeholder="Tell us about your experience. We’d love to hear your thoughts!"
            className="mt-3 w-full resize-y rounded-2xl border border-mocha/40 bg-cream/60 px-4 py-3 placeholder:text-mocha focus:border-berry"
          />
          <p id="comment-hint" className="mt-1.5 text-sm text-mocha">
            Shown as “Anonymous Customer”. Please leave out names and contact details.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="submit"
              disabled={sending}
              className={`${buttonStyles.solid} disabled:opacity-60`}
            >
              Share my experience
              <Send
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </button>
            <p className="max-w-60 text-sm leading-snug text-mocha">
              Demo only: saved in this browser, not sent to the café.
            </p>
          </div>
        </motion.form>
      )}
    </div>
  );
}

"use client";

import { FlaskConical } from "lucide-react";
import { FeedbackForm } from "@/components/feedback/FeedbackForm";
import { FeedbackList } from "@/components/feedback/FeedbackList";
import { SatisfactionSummary } from "@/components/feedback/SatisfactionSummary";
import { Reveal } from "@/components/ui/Reveal";
import { useFeedback } from "@/lib/feedback/useFeedback";

export function Feedback() {
  const { entries, summary, submit, clearOwn } = useFeedback();

  return (
    <section id="feedback" className="bg-ube-soft py-20 lg:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-dashed border-mocha/50 bg-milk/70 px-3.5 py-1.5 text-sm text-cocoa">
            <FlaskConical className="size-4 text-berry" aria-hidden />
            Demonstration feature, not a live customer feedback system
          </p>
          <h2 className="section-title">How was your café experience?</h2>
          <p className="mt-4 text-mocha">
            Tell us the good and the not-so-good. No sign-up, no name, just how it went. In this
            concept, entries stay in your own browser and are never sent to the café.
          </p>
        </Reveal>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <FeedbackForm onSubmit={submit} />
          </Reveal>
          <Reveal delay={0.08}>
            <SatisfactionSummary summary={summary} />
          </Reveal>
        </div>

        <FeedbackList entries={entries} onClearOwn={clearOwn} />
      </div>
    </section>
  );
}

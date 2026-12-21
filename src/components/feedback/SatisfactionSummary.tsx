"use client";

import { motion } from "motion/react";
import { SmileyFace } from "@/components/ui/SmileyFace";
import type { summarize } from "@/lib/feedback/stats";

export function SatisfactionSummary({ summary }: { summary: ReturnType<typeof summarize> }) {
  const { total, visitorTotal, average, satisfiedPercent, distribution } = summary;

  const stats = [
    { label: "Average rating", value: average.toFixed(1), suffix: "out of 5" },
    { label: "Satisfied", value: `${satisfiedPercent}%`, suffix: "of customers" },
    { label: "Feedback", value: String(total), suffix: total === 1 ? "entry" : "entries" },
  ];

  return (
    <div className="rounded-[2rem] bg-milk p-5 shadow-soft sm:p-8">
      <h3 className="text-lg font-semibold">Customer satisfaction</h3>

      <dl className="mt-5 grid grid-cols-3 gap-3">
        {stats.map(({ label, value, suffix }) => (
          <div key={label} className="flex flex-col">
            <dt className="text-sm text-mocha">{label}</dt>
            <dd>
              <motion.span
                key={value}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="block font-serif text-4xl leading-tight text-berry"
              >
                {value}
              </motion.span>
              <span className="text-xs text-mocha">{suffix}</span>
            </dd>
          </div>
        ))}
      </dl>

      <ul className="mt-7 space-y-4 border-t border-latte pt-6">
        {distribution.map(({ value, label, color, count, percent }) => (
          <li key={value} className="grid grid-cols-[2rem_1fr] items-center gap-3">
            <SmileyFace rating={value} className="size-8" />
            <div>
              <div className="flex justify-between gap-3 text-sm">
                <span>{label}</span>
                <span className="tabular-nums text-mocha">
                  {count} ({Math.round(percent)}%)
                </span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-latte/55" aria-hidden>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-mocha">
        Based on {total - visitorTotal} demo entries
        {visitorTotal > 0 && ` and ${visitorTotal} from this browser`}.
      </p>
    </div>
  );
}

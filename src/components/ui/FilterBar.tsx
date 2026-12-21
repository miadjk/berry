"use client";

import { motion } from "motion/react";

type Props<T extends string> = {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
};

/** Pill filters. They scroll sideways on narrow screens instead of wrapping. */
export function FilterBar<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={`relative isolate min-h-11 shrink-0 rounded-full border px-5 text-[0.92rem] transition-colors duration-300 ${
              selected
                ? "border-berry text-milk"
                : "border-latte bg-milk text-cocoa hover:border-petal hover:text-berry"
            }`}
          >
            {selected && (
              <motion.span
                layoutId={`filter-${label}`}
                className="absolute inset-0 -z-10 rounded-full bg-berry"
              />
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

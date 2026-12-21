import { PencilLine } from "lucide-react";

/** Marks details the café still has to supply. */
export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2.5 rounded-2xl border border-dashed border-mocha/45 px-4 py-3 text-sm text-mocha">
      <PencilLine className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

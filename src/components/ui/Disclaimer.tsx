import { Info } from "lucide-react";
import { site } from "@/data/site";

/** The unofficial-concept notice. Its wording comes from `site.disclaimer`. */
export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={`flex items-start justify-center gap-2 text-center text-sm ${className ?? ""}`}>
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{site.disclaimer}</span>
    </p>
  );
}

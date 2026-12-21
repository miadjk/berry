import { ratingScale, type Rating } from "@/lib/feedback/types";

const ink = "#46291f";

const features: Record<Rating, React.ReactNode> = {
  1: (
    <>
      <path d="M14 17 L20 20 M34 17 L28 20" />
      <path d="M17 34 Q24 27 31 34" />
      <Eyes y={23} />
    </>
  ),
  2: (
    <>
      <path d="M17 33 Q24 28 31 33" />
      <Eyes y={21} />
    </>
  ),
  3: (
    <>
      <path d="M18 32 H30" />
      <Eyes y={21} />
    </>
  ),
  4: (
    <>
      <path d="M16 29 Q24 37 32 29" />
      <Eyes y={20} />
    </>
  ),
  5: (
    <>
      <path d="M15 28 Q24 42 33 28 Z" fill={ink} strokeLinejoin="round" />
      <Heart x={16.5} />
      <Heart x={31.5} />
    </>
  ),
};

function Eyes({ y }: { y: number }) {
  return (
    <g fill={ink} stroke="none">
      <circle cx="17.5" cy={y} r="2" />
      <circle cx="30.5" cy={y} r="2" />
    </g>
  );
}

function Heart({ x }: { x: number }) {
  return (
    <path
      transform={`translate(${x} 19)`}
      d="M0 5 C-6 1 -5 -4.5 -2 -4.5 C-0.8 -4.5 0 -3.4 0 -2.6 C0 -3.4 0.8 -4.5 2 -4.5 C5 -4.5 6 1 0 5 Z"
      fill="#ef432b"
      stroke="none"
    />
  );
}

/** Decorative: always pair it with the rating's text label. */
export function SmileyFace({ rating, className }: { rating: Rating; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill={ratingScale[rating - 1].color} />
      {rating >= 4 && (
        <g fill="#ef432b" opacity="0.22">
          <circle cx="10.5" cy="27" r="3.4" />
          <circle cx="37.5" cy="27" r="3.4" />
        </g>
      )}
      <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round">
        {features[rating]}
      </g>
    </svg>
  );
}

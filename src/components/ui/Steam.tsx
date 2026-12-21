/** A curl of steam that draws itself and fades. */
export function Steam({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 70"
      className={`steam ${className ?? ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M40 68 C34 50 44 44 58 45 C76 46 84 32 76 20 C69 9 52 11 50 23 C48 34 62 38 66 29 C68 24 62 20 59 24"
      />
      <path pathLength="1" d="M28 60 C24 48 32 42 27 33 C22 24 9 29 13 37 C16 42 22 38 19 35" />
    </svg>
  );
}

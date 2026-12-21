/* Lucide no longer ships brand logos, so these follow its 24px outline style. */

type Props = { className?: string };

const outline = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const FacebookIcon = ({ className }: Props) => (
  <svg {...outline} className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const InstagramIcon = ({ className }: Props) => (
  <svg {...outline} className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

export const MessengerIcon = ({ className }: Props) => (
  <svg {...outline} className={className}>
    <path d="M12 2.5C6.5 2.5 2.2 6.5 2.2 11.8c0 2.8 1.2 5.2 3.1 6.8v3l2.9-1.6c1.2.3 2.4.5 3.8.5 5.5 0 9.8-3.900 9.800-8.700S17.500 2.500 12 2.500Z" />
    <path d="m7 13.500 3.200-3.400 3.200 2.600 3.600-3.200" />
  </svg>
);

/**
 * Simple line drawings for items with no photo yet.
 */
export type ArtKind =
  | "latte"
  | "cappuccino"
  | "iced-americano"
  | "iced-latte"
  | "peach-tea"
  | "hot-tea"
  | "croissant"
  | "cinnamon-roll"
  | "pizza"
  | "halo-halo";

const backdrop: Record<ArtKind, string> = {
  latte: "bg-latte/70",
  cappuccino: "bg-blush",
  "iced-americano": "bg-matcha/70",
  "iced-latte": "bg-ube/70",
  "peach-tea": "bg-blush",
  "hot-tea": "bg-matcha/70",
  croissant: "bg-ube/70",
  "cinnamon-roll": "bg-latte/70",
  pizza: "bg-blush",
  "halo-halo": "bg-ube/70",
};

function IcedCup({ top, bottom }: { top: string; bottom: string }) {
  return (
    <>
      <path d="M126 58 L137 18 L150 14" />
      <path d="M90 62 H150 L141 170 Q140 176 134 176 H106 Q100 176 99 170 Z" fill="#fffdf8" />
      <path d="M92 84 H148 L144.500 126 H95.500 Z" fill={top} stroke="none" />
      <path
        d="M95.500 126 H144.500 L141 168 Q140 174 134 174 H106 Q100 174 99 168 Z"
        fill={bottom}
        stroke="none"
      />
      <rect
        x="102"
        y="90"
        width="15"
        height="15"
        rx="3"
        transform="rotate(-14 109 97)"
        fill="#fffdf8"
        fillOpacity="0.55"
      />
      <rect
        x="123"
        y="98"
        width="14"
        height="14"
        rx="3"
        transform="rotate(16 130 105)"
        fill="#fffdf8"
        fillOpacity="0.55"
      />
      <path d="M90 62 H150 L141 170 Q140 176 134 176 H106 Q100 176 99 170 Z" />
      <rect x="84" y="54" width="72" height="9" rx="4.500" fill="#fffdf8" />
    </>
  );
}

function Mug({ drink, children }: { drink: string; children?: React.ReactNode }) {
  return (
    <>
      <path d="M104 62 C98 52 110 48 104 36 M124 62 C118 52 130 48 124 36" opacity="0.6" />
      <path d="M158 94 H166 A17 17 0 0 1 166 128 H152" />
      <path d="M72 82 H158 V118 A36 36 0 0 1 122 154 H108 A36 36 0 0 1 72 118 Z" fill="#fffdf8" />
      <ellipse cx="115" cy="82" rx="43" ry="9" fill={drink} />
      <path d="M62 166 H170" />
      {children}
    </>
  );
}

const drawings: Record<ArtKind, React.ReactNode> = {
  latte: (
    <>
      <circle cx="116" cy="100" r="70" fill="#fffdf8" />
      <path d="M164 92 H184 A8 8 0 0 1 184 108 H164" fill="#fffdf8" />
      <circle cx="116" cy="100" r="50" fill="#fffdf8" />
      <circle cx="116" cy="100" r="41" fill="#d3a582" />
      <path
        d="M116 126 C88 108 90 82 104 82 C111 82 116 88 116 93 C116 88 121 82 128 82 C142 82 144 108 116 126 Z"
        fill="#fffdf8"
        stroke="none"
      />
    </>
  ),
  cappuccino: (
    <Mug drink="#e3bd9b">
      <path
        d="M74 80 C76 66 92 70 96 64 C104 56 116 60 120 64 C130 58 142 64 142 70 C152 68 157 74 156 81 Z"
        fill="#fffdf8"
      />
      <path d="M104 72 h.1 M118 70 h.1 M130 75 h.1" strokeWidth="4" />
    </Mug>
  ),
  "iced-americano": <IcedCup top="#a87455" bottom="#8a5a41" />,
  "iced-latte": <IcedCup top="#c9976f" bottom="#f1ddc6" />,
  "peach-tea": <IcedCup top="#f5bd91" bottom="#f7a98b" />,
  "hot-tea": (
    <Mug drink="#e8b878">
      <path d="M92 88 C92 100 90 104 90 112" />
      <rect x="81" y="112" width="18" height="20" rx="3" fill="#f5cbc5" />
    </Mug>
  ),
  croissant: (
    <>
      <path
        d="M44 142 C46 84 84 52 120 52 C156 52 194 84 196 142 C178 146 164 134 157 121 C149 106 136 99 120 99 C104 99 91 106 83 121 C76 134 62 146 44 142 Z"
        fill="#f0c795"
        strokeLinejoin="round"
      />
      <path d="M98 56 Q106 78 103 102 M142 56 Q134 78 137 102 M67 81 Q84 94 87 114 M173 81 Q156 94 153 114" />
    </>
  ),
  "cinnamon-roll": (
    <>
      <circle cx="120" cy="100" r="62" fill="#f0c795" />
      <path
        d="M66 84 C74 48 106 38 132 44 C164 50 178 78 174 100 C172 112 160 108 160 118 C160 130 148 128 146 138 C142 152 128 144 120 148 C108 154 104 142 94 142 C82 142 84 126 74 122 C62 116 64 98 66 84 Z"
        fill="#fffdf8"
        stroke="none"
      />
      <path
        d="M116 100 a6 6 0 0 1 12 0 a13 13 0 0 1 -26 0 a20 20 0 0 1 40 0 a27 27 0 0 1 -54 0 a34 34 0 0 1 68 0 a41 41 0 0 1 -41 41"
        stroke="#a5683f"
      />
      <circle cx="120" cy="100" r="62" />
    </>
  ),
  pizza: (
    <>
      <circle cx="120" cy="100" r="72" fill="#f0c795" />
      <circle cx="120" cy="100" r="59" fill="#fbe3a9" />
      <path d="M120 41 V159 M69 70.500 L171 129.500 M171 70.500 L69 129.500" opacity="0.45" />
      <g fill="#f09a88">
        <circle cx="101" cy="69" r="9" />
        <circle cx="146" cy="76" r="9" />
        <circle cx="84" cy="101" r="9" />
        <circle cx="142" cy="121" r="9" />
        <circle cx="103" cy="134" r="9" />
      </g>
      <g fill="#c3d59a">
        <path d="M112 100 q10 -12 20 0 q-10 10 -20 0 Z" />
        <path d="M124 61 q8 -9 15 0 q-7 8 -15 0 Z" transform="rotate(60 131 61)" />
        <path d="M152 100 q7 -8 14 0 q-7 7 -14 0 Z" />
      </g>
    </>
  ),
  "halo-halo": (
    <>
      <path d="M158 22 L138 72" />
      <path d="M84 76 C84 46 102 34 120 34 C138 34 156 46 156 76 Z" fill="#fffdf8" />
      <path d="M86 58 A17 17 0 0 1 119 58 Z" fill="#c9addf" />
      <rect x="122" y="46" width="24" height="15" rx="4" fill="#f7cf83" />
      <path d="M78 76 H162 L148 166 Q147 172 140 172 H100 Q93 172 92 166 Z" fill="#fffdf8" />
      <path d="M81 94 H159 L156 114 H84 Z" fill="#e6daf1" stroke="none" />
      <path d="M84 114 H156 L152.500 134 H87.500 Z" fill="#f7cdb4" stroke="none" />
      <path d="M87.500 134 H152.500 L149.500 152 H90.500 Z" fill="#cfdcae" stroke="none" />
      <path
        d="M90.500 152 H149.500 L147 168 Q146 171 140 171 H100 Q94 171 93 168 Z"
        fill="#f09a88"
        stroke="none"
      />
      <path d="M78 76 H162 L148 166 Q147 172 140 172 H100 Q93 172 92 166 Z" />
    </>
  ),
};

export function ProductArt({ kind, className }: { kind: ArtKind; className?: string }) {
  return (
    <div className={`grid place-items-center ${backdrop[kind]} ${className ?? ""}`}>
      <svg
        viewBox="0 0 240 200"
        className="h-[84%] w-[84%]"
        fill="none"
        stroke="#46291f"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {drawings[kind]}
      </svg>
    </div>
  );
}

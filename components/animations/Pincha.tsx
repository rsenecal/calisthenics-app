'use client';
// Pincha Mayurasana (Forearm Stand) — full inversion, slight balance sway. Thick-stroke.

export default function PinchaAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} aria-label="Pincha forearm stand animation">
      <style>{`
        @keyframes ph-sway {
          0%,100%  { transform: rotate(0deg); }
          25%      { transform: rotate(2.5deg); }
          75%      { transform: rotate(-2.5deg); }
        }
        @keyframes ph-legs {
          0%,100%  { transform: rotate(0deg); }
          25%      { transform: rotate(3deg); }
          75%      { transform: rotate(-3deg); }
        }
        .ph-sway { animation: ph-sway  4s ease-in-out infinite; transform-origin: 100px 190px; }
        .ph-legs { animation: ph-legs  4s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="210" x2="190" y2="210" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Forearms on floor (fixed) */}
      <line x1="80" y1="172" x2="68" y2="210" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="58" y1="210" x2="78" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="120" y1="172" x2="132" y2="210" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="122" y1="210" x2="142" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Whole inverted body sways */}
      <g className="ph-sway">
        {/* Shoulder bar (inverted at bottom of body, near floor) */}
        <line x1="80" y1="168" x2="120" y2="168" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="80" cy="168" r="7" fill="#0D1B3E" />
        <circle cx="120" cy="168" r="7" fill="#0D1B3E" />

        {/* Spine going UP (inverted) — shoulder to hip */}
        <line x1="100" y1="168" x2="100" y2="108" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Hip bar */}
        <line x1="88" y1="108" x2="112" y2="108" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="88" cy="108" r="7" fill="#0D1B3E" />
        <circle cx="112" cy="108" r="7" fill="#0D1B3E" />

        {/* Legs going up from hip */}
        <g style={{ transformOrigin: '100px 108px' }} className="ph-legs">
          {/* L thigh */}
          <line x1="92" y1="108" x2="88" y2="58" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="88" cy="58" r="5" fill="#0D1B3E" />
          {/* L calf */}
          <line x1="88" y1="58" x2="86" y2="20" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          {/* L foot */}
          <line x1="82" y1="20" x2="90" y2="14" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

          {/* R thigh (behind) */}
          <line x1="108" y1="108" x2="112" y2="58" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" opacity="0.4" />
          <line x1="112" y1="58" x2="114" y2="20" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" opacity="0.4" />
        </g>

        {/* Head (between/above elbows, at bottom in this inverted pose) */}
        <ellipse cx="100" cy="155" rx="13" ry="14" fill="#0D1B3E" />
      </g>
    </svg>
  );
}

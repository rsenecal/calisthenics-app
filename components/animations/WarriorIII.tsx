'use client';
// Warrior III — one leg balance, body horizontal, arms forward. Thick-stroke.

export default function WarriorIIIAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 180" width={size} height={size * 0.69} aria-label="Warrior III animation">
      <style>{`
        @keyframes w3-sway {
          0%,100%  { transform: rotate(0deg); }
          30%      { transform: rotate(2deg); }
          70%      { transform: rotate(-2deg); }
        }
        @keyframes w3-raised {
          0%,100%  { transform: rotate(0deg); }
          30%      { transform: rotate(3deg); }
          70%      { transform: rotate(-3deg); }
        }
        .w3-sway  { animation: w3-sway   4s ease-in-out infinite; transform-origin: 120px 100px; }
        .w3-raised{ animation: w3-raised 4s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="250" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Standing leg (fixed to floor) */}
      <line x1="120" y1="100" x2="118" y2="142" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
      <circle cx="118" cy="142" r="5" fill="#0D1B3E" />
      <line x1="118" y1="142" x2="116" y2="158" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      <line x1="104" y1="158" x2="128" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Body — balanced at hip over standing leg */}
      <g className="w3-sway">
        {/* Head (far left, body horizontal, arms forward) */}
        <ellipse cx="22" cy="88" rx="14" ry="15" fill="#0D1B3E" />
        {/* Neck + horizontal spine */}
        <line x1="36" y1="90" x2="120" y2="96" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />

        {/* Shoulder joint */}
        <circle cx="52" cy="88" r="7" fill="#0D1B3E" />
        {/* Hip joint */}
        <circle cx="120" cy="97" r="7" fill="#0D1B3E" />

        {/* Arms extended forward */}
        <line x1="36" y1="90" x2="14" y2="90" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="14" cy="90" r="4" fill="#0D1B3E" />

        {/* Raised leg (horizontal behind, knee straight) */}
        <g style={{ transformOrigin: '120px 96px' }} className="w3-raised">
          <line x1="120" y1="96" x2="172" y2="92" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="172" cy="92" r="5" fill="#0D1B3E" />
          <line x1="172" y1="92" x2="216" y2="88" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          {/* Foot flexed */}
          <line x1="216" y1="84" x2="220" y2="92" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

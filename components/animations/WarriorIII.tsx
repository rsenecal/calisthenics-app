'use client';
// Warrior III — one leg balance, body horizontal, arms forward. Slight sway.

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
      <line x1="10" y1="158" x2="250" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Standing leg (fixed to floor) */}
      <line x1="120" y1="100" x2="118" y2="140" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="118" y1="140" x2="116" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="104" y1="158" x2="128" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body — balanced at hip over standing leg */}
      <g className="w3-sway">
        {/* Head (far left, body is horizontal, arms forward) */}
        <circle cx="22" cy="88" r="14" fill="#1A1A1A"/>
        {/* Neck + horizontal spine */}
        <line x1="36" y1="90" x2="120" y2="96" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="52" y1="84" x2="68" y2="84" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

        {/* Arms extended forward */}
        <line x1="36" y1="90" x2="14" y2="90" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Raised leg (horizontal behind, knee straight) */}
        <g style={{ transformOrigin: '120px 96px' }} className="w3-raised">
          <line x1="120" y1="96" x2="172" y2="92" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="172" y1="92" x2="216" y2="88" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Foot flexed */}
          <line x1="216" y1="84" x2="220" y2="92" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* Hip indicator */}
        <circle cx="120" cy="97" r="4" fill="#4A6CF7" opacity="0.6"/>
      </g>
    </svg>
  );
}

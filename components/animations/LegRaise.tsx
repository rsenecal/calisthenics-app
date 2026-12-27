'use client';
// Leg Raise — lying on back, legs cycle from flat to 90°. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function LegRaiseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 160" width={size} height={size * 0.57} aria-label="Leg raise animation">
      <style>{`
        @keyframes lr-legs {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-82deg); }
        }
        @keyframes lr-lfeet {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(8deg); }
        }
        @keyframes lr-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .lr-legs  { animation: lr-legs  3s cubic-bezier(.45,0,.55,1) infinite; }
        .lr-lfeet { animation: lr-lfeet 3s cubic-bezier(.45,0,.55,1) infinite; }
        .lr-arr   { animation: lr-arr   3s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="138" x2="270" y2="138" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Upper body lying flat (fixed) */}
      <ellipse cx="30" cy="112" rx="14" ry="15" fill="#0D1B3E" />
      {/* Torso */}
      <line x1="44" y1="118" x2="162" y2="118" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
      {/* Arms beside body */}
      <line x1="80" y1="118" x2="80" y2="138" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
      <line x1="128" y1="118" x2="128" y2="138" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />

      {/* Hip joint */}
      <circle cx="162" cy="118" r="7" fill="#0D1B3E" />

      {/* Arrow on legs */}
      <g className="lr-arr"><ArrowUp x={210} y={70} /></g>

      {/* Legs — both legs rotate up from hip */}
      <g style={{ transformOrigin: '162px 118px' }} className="lr-legs">
        {/* L thigh */}
        <line x1="162" y1="118" x2="208" y2="118" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="208" cy="118" r="5" fill="#0D1B3E" />
        {/* L calf */}
        <g style={{ transformOrigin: '208px 118px' }} className="lr-lfeet">
          <line x1="208" y1="118" x2="250" y2="118" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          {/* Foot */}
          <line x1="248" y1="114" x2="254" y2="122" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* R leg (behind, slightly offset) */}
        <line x1="162" y1="118" x2="208" y2="124" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" opacity="0.4" />
        <line x1="208" y1="124" x2="250" y2="124" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" opacity="0.4" />
      </g>
    </svg>
  );
}

'use client';
// Side Plank — body sideways, one hand on floor. Thick-stroke with ArrowUp on hip.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function SidePlankAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 180" width={size} height={size * 0.69} aria-label="Side plank animation">
      <style>{`
        @keyframes sp-hip {
          0%,100%  { transform: translateY(0px); }
          50%      { transform: translateY(8px); }
        }
        @keyframes sp-arr {
          0%,40%   { opacity: 0.9; }
          55%,80%  { opacity: 0.1; }
          95%,100% { opacity: 0.9; }
        }
        .sp-hip { animation: sp-hip 3.5s ease-in-out infinite; }
        .sp-arr { animation: sp-arr 3.5s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="250" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Fixed: hand and feet */}
      <line x1="40" y1="148" x2="62" y2="158" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="52" y1="158" x2="72" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="186" y1="150" x2="210" y2="158" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="200" y1="158" x2="224" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Body — hip lifts and dips */}
      <g className="sp-hip">
        {/* Arrow on hip */}
        <g className="sp-arr"><ArrowUp x={120} y={80} /></g>

        {/* Head */}
        <ellipse cx="30" cy="62" rx="16" ry="17" fill="#0D1B3E" />
        {/* Body (diagonal line from shoulder to hip) */}
        <line x1="46" y1="70" x2="196" y2="118" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />

        {/* Shoulder joint */}
        <circle cx="62" cy="76" r="7" fill="#0D1B3E" />
        {/* Hip joint */}
        <circle cx="186" cy="114" r="7" fill="#0D1B3E" />

        {/* Support arm: shoulder→elbow→hand */}
        <line x1="62" y1="76" x2="52" y2="114" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="52" cy="114" r="5" fill="#0D1B3E" />
        <line x1="52" y1="114" x2="62" y2="148" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Free arm — raised up */}
        <line x1="80" y1="80" x2="96" y2="52" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="96" cy="52" r="5" fill="#0D1B3E" />
        <line x1="96" y1="52" x2="104" y2="34" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Top leg */}
        <line x1="186" y1="114" x2="210" y2="150" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        {/* Bottom leg (behind) */}
        <line x1="186" y1="120" x2="208" y2="156" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" opacity="0.4" />
      </g>
    </svg>
  );
}

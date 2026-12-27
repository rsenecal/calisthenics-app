'use client';
// Side Plank — body sideways, one hand on floor, slight hip dip/raise.

export default function SidePlankAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 180" width={size} height={size * 0.69} aria-label="Side plank animation">
      <style>{`
        @keyframes sp-hip {
          0%,100%  { transform: translateY(0px); }
          50%      { transform: translateY(8px); }
        }
        .sp-hip { animation: sp-hip 3.5s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="250" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Fixed: hand and feet */}
      {/* Hand on floor */}
      <line x1="40" y1="148" x2="62" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="52" y1="158" x2="72" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Feet stacked */}
      <line x1="186" y1="150" x2="210" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="200" y1="158" x2="224" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body — hip lifts and dips */}
      <g className="sp-hip">
        {/* Head */}
        <circle cx="30" cy="62" r="14" fill="#1A1A1A"/>
        {/* Body (diagonal line from shoulder to hip) */}
        <line x1="44" y1="68" x2="196" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Support arm: shoulder(62,76) → elbow(54,112) → hand(62,148) */}
        <line x1="62" y1="76" x2="52" y2="114" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="52" y1="114" x2="62" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Free arm — raised up */}
        <line x1="80" y1="80" x2="96" y2="52" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="96" y1="52" x2="104" y2="34" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Top leg */}
        <line x1="186" y1="114" x2="210" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Bottom leg (behind) */}
        <line x1="186" y1="120" x2="208" y2="156" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      </g>
    </svg>
  );
}

'use client';
// Horse Stance (Ma Bu) — wide squat, held. Breathing pulse effect.

export default function HorseStanceAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 220" width={size} height={size * 0.92} aria-label="Horse stance animation">
      <style>{`
        @keyframes hs-breath {
          0%,100%  { transform: scaleY(1); }
          50%      { transform: scaleY(1.025); }
        }
        @keyframes hs-pulse {
          0%,100%  { opacity: 0.15; }
          50%      { opacity: 0.3; }
        }
        .hs-breath { animation: hs-breath 3.5s ease-in-out infinite; transform-origin: 120px 100px; }
        .hs-pulse  { animation: hs-pulse  3.5s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="230" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Qi glow circle — breathing indicator */}
      <circle cx="120" cy="130" r="30" fill="#4A6CF7" className="hs-pulse"/>

      <g className="hs-breath">
        {/* Head */}
        <circle cx="120" cy="24" r="15" fill="#1A1A1A"/>
        {/* Spine */}
        <line x1="120" y1="39" x2="120" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="80" y1="58" x2="160" y2="58" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Arms — bent at 90°, fists forward (guard position) */}
        {/* L upper arm */}
        <line x1="80" y1="58" x2="62" y2="82" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* L forearm forward */}
        <line x1="62" y1="82" x2="80" y2="94" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* R upper arm */}
        <line x1="160" y1="58" x2="178" y2="82" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* R forearm forward */}
        <line x1="178" y1="82" x2="160" y2="94" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Hips (wide) */}
        <line x1="90" y1="102" x2="150" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L thigh — wide out, nearly horizontal */}
        <line x1="90" y1="102" x2="45" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* L calf — vertical */}
        <line x1="45" y1="148" x2="40" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* L foot */}
        <line x1="28" y1="195" x2="52" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* R thigh */}
        <line x1="150" y1="102" x2="195" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* R calf */}
        <line x1="195" y1="148" x2="200" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* R foot */}
        <line x1="188" y1="195" x2="212" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

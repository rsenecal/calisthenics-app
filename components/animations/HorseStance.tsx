'use client';
// Horse Stance (Ma Bu) — wide squat, held. Breathing pulse effect. Thick-stroke.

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
      <line x1="10" y1="195" x2="230" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Qi glow circle — breathing indicator */}
      <circle cx="120" cy="130" r="30" fill="#3B5BDB" className="hs-pulse" />

      <g className="hs-breath">
        {/* Head */}
        <ellipse cx="120" cy="24" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="120" y1="41" x2="120" y2="106" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="80" y1="60" x2="160" y2="60" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="80" cy="60" r="7" fill="#0D1B3E" />
        <circle cx="160" cy="60" r="7" fill="#0D1B3E" />

        {/* Arms — bent at 90°, fists forward */}
        <line x1="80" y1="60" x2="62" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="62" cy="84" r="5" fill="#0D1B3E" />
        <line x1="62" y1="84" x2="80" y2="96" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        <line x1="160" y1="60" x2="178" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="178" cy="84" r="5" fill="#0D1B3E" />
        <line x1="178" y1="84" x2="160" y2="96" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Hips (wide) */}
        <line x1="90" y1="106" x2="150" y2="106" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="90" cy="106" r="7" fill="#0D1B3E" />
        <circle cx="150" cy="106" r="7" fill="#0D1B3E" />

        {/* L thigh */}
        <line x1="90" y1="106" x2="45" y2="152" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="45" cy="152" r="5" fill="#0D1B3E" />
        {/* L calf */}
        <line x1="45" y1="152" x2="40" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        {/* L foot */}
        <line x1="28" y1="195" x2="52" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

        {/* R thigh */}
        <line x1="150" y1="106" x2="195" y2="152" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="195" cy="152" r="5" fill="#0D1B3E" />
        {/* R calf */}
        <line x1="195" y1="152" x2="200" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        {/* R foot */}
        <line x1="188" y1="195" x2="212" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      </g>
    </svg>
  );
}

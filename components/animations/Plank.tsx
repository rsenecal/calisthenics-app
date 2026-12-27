'use client';
// Plank — side view. Subtle hip sag animation simulates isometric hold with breathing.

export default function PlankAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 160" width={size} height={size * 0.615} aria-label="Plank animation">
      <style>{`
        @keyframes pk-sag {
          0%,100%  { transform: translateY(0px); }
          50%      { transform: translateY(5px); }
        }
        @keyframes pk-breath {
          0%,100%  { transform: scaleY(1); }
          50%      { transform: scaleY(1.04); }
        }
        .pk-sag    { animation: pk-sag    4s ease-in-out infinite; }
        .pk-breath { animation: pk-breath 4s ease-in-out infinite; transform-origin: 100px 75px; }
      `}</style>

      <line x1="10" y1="148" x2="250" y2="148" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Head (fixed) */}
      <circle cx="30" cy="68" r="14" fill="#1A1A1A"/>

      {/* Body — slight sag at hips */}
      <g className="pk-sag">
        {/* Neck + spine (horizontal) */}
        <line x1="44" y1="74" x2="178" y2="74" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Upper arm from shoulder (66,74) straight down */}
        <line x1="66" y1="74" x2="66" y2="120" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Forearm (elbow at 66,120 → hand at 50,148) */}
        <line x1="66" y1="120" x2="50" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Rear thigh from hip (168,74) */}
        <line x1="168" y1="74" x2="184" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Rear calf */}
        <line x1="184" y1="118" x2="192" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>

      {/* Foot (fixed) */}
      <line x1="186" y1="148" x2="210" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Hand (fixed) */}
      <line x1="40" y1="148" x2="62" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
    </svg>
  );
}

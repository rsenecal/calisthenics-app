'use client';
// Plank — side view. Static, thick-stroke athletic silhouette.

export default function PlankAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 160" width={size} height={size * 0.615} aria-label="Plank animation">
      <style>{`
        @keyframes pk-sag {
          0%,100%  { transform: translateY(0px); }
          50%      { transform: translateY(5px); }
        }
        .pk-sag { animation: pk-sag 4s ease-in-out infinite; }
      `}</style>

      <line x1="10" y1="148" x2="250" y2="148" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Head (fixed) */}
      <ellipse cx="30" cy="68" rx="16" ry="17" fill="#0D1B3E" />

      {/* Body — slight sag at hips */}
      <g className="pk-sag">
        {/* Neck + spine (horizontal) */}
        <line x1="46" y1="74" x2="178" y2="74" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />

        {/* Shoulder joint */}
        <circle cx="66" cy="74" r="7" fill="#0D1B3E" />
        {/* Hip joint */}
        <circle cx="168" cy="74" r="7" fill="#0D1B3E" />

        {/* Upper arm from shoulder (66,74) straight down */}
        <line x1="66" y1="74" x2="66" y2="118" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        {/* Elbow joint */}
        <circle cx="66" cy="118" r="5" fill="#0D1B3E" />
        {/* Forearm */}
        <line x1="66" y1="118" x2="50" y2="148" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Rear thigh from hip */}
        <line x1="168" y1="74" x2="184" y2="118" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        {/* Knee joint */}
        <circle cx="184" cy="118" r="5" fill="#0D1B3E" />
        {/* Rear calf */}
        <line x1="184" y1="118" x2="192" y2="148" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Foot (fixed) */}
      <line x1="186" y1="148" x2="210" y2="148" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      {/* Hand (fixed) */}
      <line x1="40" y1="148" x2="62" y2="148" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

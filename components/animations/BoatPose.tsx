'use client';
// Boat Pose (Navasana) — V-shape, legs rise and lower slightly. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function BoatPoseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={size * 0.83} aria-label="Boat pose animation">
      <style>{`
        @keyframes bp-legs {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-10deg); }
        }
        @keyframes bp-torso {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(8deg); }
        }
        @keyframes bp-arms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(8deg); }
        }
        @keyframes bp-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .bp-legs  { animation: bp-legs  3s ease-in-out infinite; }
        .bp-torso { animation: bp-torso 3s ease-in-out infinite; }
        .bp-arms  { animation: bp-arms  3s ease-in-out infinite; }
        .bp-arr   { animation: bp-arr   3s ease-in-out infinite; }
      `}</style>

      {/* Arrow on legs */}
      <g className="bp-arr"><ArrowUp x={180} y={75} /></g>

      {/* Torso + head — angled back */}
      <g style={{ transformOrigin: '120px 148px' }} className="bp-torso">
        {/* Spine angled back ~40° from hip */}
        <line x1="120" y1="148" x2="82" y2="90" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Head */}
        <ellipse cx="72" cy="78" rx="14" ry="15" fill="#0D1B3E" />
        {/* Shoulder bar */}
        <line x1="96" y1="108" x2="66" y2="98" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="96" cy="108" r="7" fill="#0D1B3E" />
        <circle cx="66" cy="98" r="7" fill="#0D1B3E" />

        {/* Arms extended forward parallel to legs */}
        <g style={{ transformOrigin: '96px 108px' }} className="bp-arms">
          <line x1="96" y1="108" x2="142" y2="118" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="142" cy="118" r="4" fill="#0D1B3E" />
          <line x1="142" y1="118" x2="174" y2="128" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
          {/* R arm (behind) */}
          <line x1="90" y1="104" x2="136" y2="122" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" opacity="0.4" />
          <line x1="136" y1="122" x2="168" y2="134" stroke="#0D1B3E" strokeWidth="9" strokeLinecap="round" opacity="0.4" />
        </g>
      </g>

      {/* Hip joint */}
      <circle cx="120" cy="148" r="7" fill="#0D1B3E" />

      {/* Legs — angled up ~40° from hip */}
      <g style={{ transformOrigin: '120px 148px' }} className="bp-legs">
        {/* L thigh */}
        <line x1="120" y1="148" x2="168" y2="102" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="168" cy="102" r="5" fill="#0D1B3E" />
        {/* L calf + foot */}
        <line x1="168" y1="102" x2="210" y2="88" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        <line x1="207" y1="84" x2="215" y2="92" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

        {/* R leg (behind) */}
        <line x1="120" y1="148" x2="166" y2="108" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" opacity="0.4" />
        <line x1="166" y1="108" x2="208" y2="96" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" opacity="0.4" />
      </g>
    </svg>
  );
}

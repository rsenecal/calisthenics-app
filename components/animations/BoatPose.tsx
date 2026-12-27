'use client';
// Boat Pose (Navasana) — V-shape, legs rise and lower slightly for each rep.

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
        .bp-legs  { animation: bp-legs  3s ease-in-out infinite; }
        .bp-torso { animation: bp-torso 3s ease-in-out infinite; }
        .bp-arms  { animation: bp-arms  3s ease-in-out infinite; }
      `}</style>

      {/* Hip pivot point — everything rotates from here */}
      {/* Hip at (120, 148) */}

      {/* Torso + head — angled back */}
      <g style={{ transformOrigin: '120px 148px' }} className="bp-torso">
        {/* Spine angled back ~40° from hip */}
        <line x1="120" y1="148" x2="82" y2="90" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Head */}
        <circle cx="72" cy="78" r="14" fill="#1A1A1A"/>
        {/* Shoulder bar */}
        <line x1="96" y1="108" x2="66" y2="98" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Arms extended forward parallel to legs */}
        <g style={{ transformOrigin: '96px 108px' }} className="bp-arms">
          {/* L arm */}
          <line x1="96" y1="108" x2="142" y2="118" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="142" y1="118" x2="174" y2="128" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          {/* R arm (behind, opacity) */}
          <line x1="90" y1="104" x2="136" y2="122" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
          <line x1="136" y1="122" x2="168" y2="134" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
        </g>
      </g>

      {/* Legs — angled up ~40° from hip */}
      <g style={{ transformOrigin: '120px 148px' }} className="bp-legs">
        {/* L thigh */}
        <line x1="120" y1="148" x2="168" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* L calf + foot */}
        <line x1="168" y1="102" x2="210" y2="88" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="207" y1="84" x2="215" y2="92" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

        {/* R leg (behind) */}
        <line x1="120" y1="148" x2="166" y2="108" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
        <line x1="166" y1="108" x2="208" y2="96" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      </g>
    </svg>
  );
}

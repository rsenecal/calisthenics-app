'use client';
// Crow Pose (Bakasana) — knees rest on triceps, feet lift. Thick-stroke.

export default function CrowPoseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 180" width={size} height={size * 0.75} aria-label="Crow pose animation">
      <style>{`
        @keyframes cp-body {
          0%,30%   { transform: translateY(12px); }
          45%,75%  { transform: translateY(0px); }
          90%,100% { transform: translateY(12px); }
        }
        @keyframes cp-sway {
          0%,100%  { transform: rotate(0deg); }
          50%      { transform: rotate(1.5deg); }
        }
        .cp-body  { animation: cp-body  3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .cp-sway  { animation: cp-sway  3.5s ease-in-out infinite; transform-origin: 100px 110px; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="230" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Fixed: arms and hands on floor */}
      {/* L arm: shoulder→elbow→hand */}
      <line x1="88" y1="88" x2="72" y2="120" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
      <circle cx="72" cy="120" r="5" fill="#0D1B3E" />
      <line x1="72" y1="120" x2="62" y2="158" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="52" y1="158" x2="72" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* R arm */}
      <line x1="112" y1="88" x2="128" y2="120" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
      <circle cx="128" cy="120" r="5" fill="#0D1B3E" />
      <line x1="128" y1="120" x2="138" y2="158" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="128" y1="158" x2="148" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Body floats */}
      <g className="cp-body">
        <g className="cp-sway" style={{ transformOrigin: '100px 90px' }}>
          {/* Head */}
          <ellipse cx="100" cy="52" rx="14" ry="15" fill="#0D1B3E" />
          {/* Neck + torso */}
          <line x1="100" y1="67" x2="100" y2="88" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
          {/* Shoulder bar */}
          <line x1="80" y1="80" x2="120" y2="80" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
          <circle cx="80" cy="80" r="7" fill="#0D1B3E" />
          <circle cx="120" cy="80" r="7" fill="#0D1B3E" />

          {/* Shoulder to arm connection */}
          <line x1="88" y1="82" x2="88" y2="92" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <line x1="112" y1="82" x2="112" y2="92" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />

          {/* Hips (folded forward) */}
          <line x1="88" y1="92" x2="112" y2="92" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
          <circle cx="90" cy="92" r="7" fill="#0D1B3E" />
          <circle cx="110" cy="92" r="7" fill="#0D1B3E" />

          {/* L thigh — knee resting on tricep */}
          <line x1="90" y1="92" x2="74" y2="118" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="74" cy="118" r="5" fill="#0D1B3E" />
          {/* L calf folded back */}
          <line x1="74" y1="118" x2="90" y2="136" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          <line x1="90" y1="136" x2="118" y2="140" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

          {/* R thigh */}
          <line x1="110" y1="92" x2="126" y2="118" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="126" cy="118" r="5" fill="#0D1B3E" />
          <line x1="126" y1="118" x2="112" y2="136" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

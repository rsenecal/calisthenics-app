'use client';
// Crow Pose (Bakasana) — knees rest on triceps, feet lift, body balances forward.

export default function CrowPoseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 180" width={size} height={size * 0.75} aria-label="Crow pose animation">
      <style>{`
        @keyframes cp-body {
          0%,30%   { transform: translateY(12px); } /* feet touching floor */
          45%,75%  { transform: translateY(0px); }  /* lifted, balanced */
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
      <line x1="10" y1="158" x2="230" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Fixed: arms and hands on floor */}
      {/* L arm: shoulder(88,88) → elbow(72,118) → hand on floor */}
      <line x1="88" y1="88" x2="72" y2="120" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="72" y1="120" x2="62" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="52" y1="158" x2="72" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* R arm */}
      <line x1="112" y1="88" x2="128" y2="120" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="128" y1="120" x2="138" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="128" y1="158" x2="148" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body floats — lifts off floor */}
      <g className="cp-body">
        <g className="cp-sway" style={{ transformOrigin: '100px 90px' }}>
          {/* Head (forward lean) */}
          <circle cx="100" cy="52" r="14" fill="#1A1A1A"/>
          {/* Neck + torso (leaning forward, compressed) */}
          <line x1="100" y1="66" x2="100" y2="88" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Shoulder bar */}
          <line x1="80" y1="80" x2="120" y2="80" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Shoulder to arm connection */}
          <line x1="88" y1="82" x2="88" y2="92" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="112" y1="82" x2="112" y2="92" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

          {/* Hips (folded forward) */}
          <line x1="88" y1="92" x2="112" y2="92" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

          {/* L thigh — knee resting on tricep ~(72,118) */}
          <line x1="90" y1="92" x2="74" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* L calf folded back, feet together lifted */}
          <line x1="74" y1="118" x2="90" y2="136" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="90" y1="136" x2="118" y2="140" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

          {/* R thigh */}
          <line x1="110" y1="92" x2="126" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="126" y1="118" x2="112" y2="136" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}

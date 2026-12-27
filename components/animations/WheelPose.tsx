'use client';
// Wheel Pose (Urdhva Dhanurasana) — back-bend bridge. Hips pulse up and down.

export default function WheelPoseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 180" width={size} height={size * 0.75} aria-label="Wheel pose animation">
      <style>{`
        @keyframes wp-hips {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(-18px); }
        }
        @keyframes wp-arms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-8deg); }
        }
        @keyframes wp-rarms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(8deg); }
        }
        .wp-hips  { animation: wp-hips  3s cubic-bezier(.45,0,.55,1) infinite; }
        .wp-larm  { animation: wp-arms  3s cubic-bezier(.45,0,.55,1) infinite; }
        .wp-rarm  { animation: wp-rarms 3s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="230" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Hands on floor (fixed) */}
      <line x1="52" y1="148" x2="72" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="62" y1="158" x2="82" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="158" y1="148" x2="178" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="168" y1="158" x2="188" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Feet on floor (fixed) */}
      <line x1="84" y1="158" x2="108" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="132" y1="158" x2="156" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body arches — hips float up */}
      <g className="wp-hips">
        {/* Curved spine arc (approximated with lines) */}
        {/* Head (at top of arc, inverted) */}
        <circle cx="120" cy="52" r="13" fill="#1A1A1A"/>

        {/* Spine arc: shoulder(80,80) → apex(120,52) → shoulder(160,80) */}
        <line x1="80" y1="80" x2="100" y2="58" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="100" y1="58" x2="120" y2="50" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="120" y1="50" x2="140" y2="58" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="140" y1="58" x2="160" y2="80" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L arm: shoulder(80,80) → elbow(68,114) → hand(72,148) */}
        <g style={{ transformOrigin: '80px 80px' }} className="wp-larm">
          <line x1="80" y1="80" x2="68" y2="114" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="68" y1="114" x2="72" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* R arm */}
        <g style={{ transformOrigin: '160px 80px' }} className="wp-rarm">
          <line x1="160" y1="80" x2="172" y2="114" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="172" y1="114" x2="168" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* L leg: hip(96,100) → knee(90,130) → foot(96,158) */}
        <line x1="96" y1="100" x2="90" y2="130" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="90" y1="130" x2="96" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* R leg */}
        <line x1="144" y1="100" x2="150" y2="130" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="150" y1="130" x2="144" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

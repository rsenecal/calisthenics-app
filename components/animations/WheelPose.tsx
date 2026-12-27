'use client';
// Wheel Pose (Urdhva Dhanurasana) — back-bend bridge. Hips pulse up and down. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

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
        @keyframes wp-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .wp-hips  { animation: wp-hips  3s cubic-bezier(.45,0,.55,1) infinite; }
        .wp-larm  { animation: wp-arms  3s cubic-bezier(.45,0,.55,1) infinite; }
        .wp-rarm  { animation: wp-rarms 3s cubic-bezier(.45,0,.55,1) infinite; }
        .wp-arr   { animation: wp-arr   3s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="230" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Hands on floor (fixed) */}
      <line x1="52" y1="148" x2="72" y2="158" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="62" y1="158" x2="82" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="158" y1="148" x2="178" y2="158" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="168" y1="158" x2="188" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Feet on floor (fixed) */}
      <line x1="84" y1="158" x2="108" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="132" y1="158" x2="156" y2="158" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Body arches — hips float up */}
      <g className="wp-hips">
        {/* Arrow on hips */}
        <g className="wp-arr"><ArrowUp x={120} y={30} /></g>

        {/* Head (at top of arc, inverted) */}
        <ellipse cx="120" cy="52" rx="13" ry="14" fill="#0D1B3E" />

        {/* Spine arc */}
        <line x1="80" y1="80" x2="100" y2="58" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        <line x1="100" y1="58" x2="120" y2="50" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        <line x1="120" y1="50" x2="140" y2="58" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        <line x1="140" y1="58" x2="160" y2="80" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />

        {/* Shoulder joints */}
        <circle cx="80" cy="80" r="7" fill="#0D1B3E" />
        <circle cx="160" cy="80" r="7" fill="#0D1B3E" />

        {/* L arm: shoulder → elbow → hand */}
        <g style={{ transformOrigin: '80px 80px' }} className="wp-larm">
          <line x1="80" y1="80" x2="68" y2="114" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="68" cy="114" r="5" fill="#0D1B3E" />
          <line x1="68" y1="114" x2="72" y2="148" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* R arm */}
        <g style={{ transformOrigin: '160px 80px' }} className="wp-rarm">
          <line x1="160" y1="80" x2="172" y2="114" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="172" cy="114" r="5" fill="#0D1B3E" />
          <line x1="172" y1="114" x2="168" y2="148" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip joints */}
        <circle cx="96" cy="100" r="7" fill="#0D1B3E" />
        <circle cx="144" cy="100" r="7" fill="#0D1B3E" />

        {/* L leg: hip → knee → foot */}
        <line x1="96" y1="100" x2="90" y2="130" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="90" cy="130" r="5" fill="#0D1B3E" />
        <line x1="90" y1="130" x2="96" y2="158" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />

        {/* R leg */}
        <line x1="144" y1="100" x2="150" y2="130" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="150" cy="130" r="5" fill="#0D1B3E" />
        <line x1="150" y1="130" x2="144" y2="158" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      </g>
    </svg>
  );
}

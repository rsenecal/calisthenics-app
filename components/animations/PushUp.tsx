'use client';
// Push-up — side view, person facing right. Thick-stroke athletic silhouette.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

function ArrowDown({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y - 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y - 10} ${x},${y} ${x + 6},${y - 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function PushUpAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 320 190" width={size} height={size * (190 / 320)} aria-label="Push-up animation">
      <style>{`
        @keyframes pu-body {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(36px); }
        }
        @keyframes pu-elbow {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-55deg); }
        }
        @keyframes pu-forearm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(90deg); }
        }
        @keyframes pu-arrow-up {
          0%,30%   { opacity: 0.9; }
          40%,65%  { opacity: 0; }
          75%,100% { opacity: 0.9; }
        }
        @keyframes pu-arrow-down {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .pu-body    { animation: pu-body    2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .pu-elbow   { animation: pu-elbow   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .pu-forearm { animation: pu-forearm 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .pu-arr-up  { animation: pu-arrow-up   2.8s ease-in-out infinite; }
        .pu-arr-dn  { animation: pu-arrow-down 2.8s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="168" x2="310" y2="168" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrows */}
      <g className="pu-arr-up"><ArrowUp x={130} y={40} /></g>
      <g className="pu-arr-dn"><ArrowDown x={130} y={50} /></g>

      {/* Body group */}
      <g className="pu-body" style={{ transformOrigin: '74px 168px' }}>
        {/* Head */}
        <ellipse cx="38" cy="60" rx="16" ry="17" fill="#0D1B3E" />
        {/* Neck + torso horizontal */}
        <line x1="54" y1="72" x2="168" y2="72" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder joint */}
        <circle cx="74" cy="72" r="7" fill="#0D1B3E" />
        {/* Hip joint */}
        <circle cx="158" cy="72" r="7" fill="#0D1B3E" />

        {/* Upper arm — rotates at shoulder */}
        <g style={{ transformOrigin: '74px 72px' }} className="pu-elbow">
          <line x1="74" y1="72" x2="74" y2="122" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          {/* Elbow joint */}
          <circle cx="74" cy="122" r="5" fill="#0D1B3E" />
          {/* Forearm — rotates at elbow */}
          <g style={{ transformOrigin: '74px 122px' }} className="pu-forearm">
            <line x1="74" y1="122" x2="74" y2="162" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
          </g>
        </g>

        {/* Thigh from hip */}
        <line x1="158" y1="72" x2="172" y2="130" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        {/* Knee joint */}
        <circle cx="172" cy="130" r="5" fill="#0D1B3E" />
        {/* Calf */}
        <line x1="172" y1="130" x2="180" y2="168" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Foot (fixed) */}
      <line x1="172" y1="168" x2="200" y2="168" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

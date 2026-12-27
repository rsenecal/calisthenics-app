'use client';
// Mountain Climber — plank, alternating knees drive to chest. Thick-stroke.

function ArrowRight({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x - 20} y1={y} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 10},${y - 6} ${x},${y} ${x - 10},${y + 6}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

function ArrowLeft({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x + 20} y1={y} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x + 10},${y - 6} ${x},${y} ${x + 10},${y + 6}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function MountainClimberAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 160" width={size} height={size * 0.57} aria-label="Mountain climber animation">
      <style>{`
        @keyframes mc-lknee {
          0%,100%  { transform: rotate(0deg); }
          25%,45%  { transform: rotate(-55deg); }
        }
        @keyframes mc-rknee {
          0%,50%   { transform: rotate(0deg); }
          75%,95%  { transform: rotate(-55deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes mc-lcalf {
          0%,100%  { transform: rotate(0deg); }
          25%,45%  { transform: rotate(60deg); }
        }
        @keyframes mc-rcalf {
          0%,50%   { transform: rotate(0deg); }
          75%,95%  { transform: rotate(60deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes mc-arr-r {
          0%,100%  { opacity: 0.9; }
          50%,70%  { opacity: 0; }
        }
        @keyframes mc-arr-l {
          0%,100%  { opacity: 0; }
          50%,70%  { opacity: 0.9; }
        }
        .mc-lknee { animation: mc-lknee 1.6s ease-in-out infinite; }
        .mc-rknee { animation: mc-rknee 1.6s ease-in-out infinite; }
        .mc-lcalf { animation: mc-lcalf 1.6s ease-in-out infinite; }
        .mc-rcalf { animation: mc-rcalf 1.6s ease-in-out infinite; }
        .mc-arr-r { animation: mc-arr-r 1.6s ease-in-out infinite; }
        .mc-arr-l { animation: mc-arr-l 1.6s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="142" x2="270" y2="142" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Alternating arrows on knees */}
      <g className="mc-arr-r"><ArrowRight x={195} y={80} /></g>
      <g className="mc-arr-l"><ArrowLeft x={180} y={80} /></g>

      {/* Fixed: head, body, and support arm */}
      <ellipse cx="28" cy="58" rx="13" ry="14" fill="#0D1B3E" />
      {/* Body (plank, horizontal) */}
      <line x1="40" y1="64" x2="176" y2="64" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
      {/* Shoulder joint */}
      <circle cx="60" cy="64" r="7" fill="#0D1B3E" />
      {/* Hip joint */}
      <circle cx="168" cy="64" r="7" fill="#0D1B3E" />
      {/* Support arm */}
      <line x1="60" y1="64" x2="52" y2="104" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
      <circle cx="52" cy="104" r="5" fill="#0D1B3E" />
      <line x1="52" y1="104" x2="46" y2="142" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="36" y1="142" x2="58" y2="142" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* L thigh */}
      <g style={{ transformOrigin: '168px 64px' }} className="mc-lknee">
        <line x1="168" y1="64" x2="192" y2="104" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="192" cy="104" r="5" fill="#0D1B3E" />
        <g style={{ transformOrigin: '192px 104px' }} className="mc-lcalf">
          <line x1="192" y1="104" x2="208" y2="142" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          <line x1="200" y1="142" x2="220" y2="142" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
        </g>
      </g>

      {/* R thigh (behind, same hip) */}
      <g style={{ transformOrigin: '176px 64px' }} className="mc-rknee">
        <line x1="176" y1="64" x2="204" y2="102" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" opacity="0.4" />
        <circle cx="204" cy="102" r="4" fill="#0D1B3E" opacity="0.4" />
        <g style={{ transformOrigin: '204px 102px' }} className="mc-rcalf">
          <line x1="204" y1="102" x2="224" y2="138" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" opacity="0.4" />
          <line x1="216" y1="138" x2="234" y2="142" stroke="#0D1B3E" strokeWidth="9" strokeLinecap="round" opacity="0.4" />
        </g>
      </g>
    </svg>
  );
}

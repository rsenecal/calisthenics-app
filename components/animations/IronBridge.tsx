'use client';
// Iron Bridge — Shaolin back arch. Hips cycle from standing to full arch bridge. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function IronBridgeAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={size * 0.83} aria-label="Iron bridge animation">
      <style>{`
        @keyframes ib-arc {
          0%,20%   { transform: translateY(0px) rotate(0deg); }
          50%,70%  { transform: translateY(60px) rotate(28deg); }
          100%     { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes ib-lthigh {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(-45deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-rthigh {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(-45deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-arms {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(55deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-rarms {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(-55deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-arr {
          0%,40%   { opacity: 0; }
          50%,70%  { opacity: 0.9; }
          85%,100% { opacity: 0; }
        }
        .ib-arc   { animation: ib-arc   3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-lthigh{ animation: ib-lthigh 3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-rthigh{ animation: ib-rthigh 3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-larm  { animation: ib-arms  3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-rarm  { animation: ib-rarms 3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-arr   { animation: ib-arr   3.5s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="175" x2="230" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Feet fixed on floor */}
      <line x1="82" y1="175" x2="106" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="134" y1="175" x2="158" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Body arcs back */}
      <g className="ib-arc" style={{ transformOrigin: '120px 100px' }}>
        {/* Arrow on hips */}
        <g className="ib-arr"><ArrowUp x={120} y={70} /></g>

        {/* Head */}
        <ellipse cx="120" cy="24" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="120" y1="41" x2="120" y2="100" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="90" y1="60" x2="150" y2="60" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="90" cy="60" r="7" fill="#0D1B3E" />
        <circle cx="150" cy="60" r="7" fill="#0D1B3E" />

        {/* L arm */}
        <g style={{ transformOrigin: '90px 60px' }} className="ib-larm">
          <line x1="90" y1="60" x2="72" y2="86" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="72" cy="86" r="4" fill="#0D1B3E" />
          <line x1="72" y1="86" x2="62" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* R arm */}
        <g style={{ transformOrigin: '150px 60px' }} className="ib-rarm">
          <line x1="150" y1="60" x2="168" y2="86" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="168" cy="86" r="4" fill="#0D1B3E" />
          <line x1="168" y1="86" x2="178" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip bar */}
        <line x1="104" y1="100" x2="136" y2="100" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="108" cy="100" r="7" fill="#0D1B3E" />
        <circle cx="132" cy="100" r="7" fill="#0D1B3E" />

        {/* L thigh */}
        <g style={{ transformOrigin: '108px 100px' }} className="ib-lthigh">
          <line x1="108" y1="100" x2="96" y2="144" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="96" cy="144" r="5" fill="#0D1B3E" />
          <line x1="96" y1="144" x2="94" y2="175" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        </g>
        {/* R thigh */}
        <g style={{ transformOrigin: '132px 100px' }} className="ib-rthigh">
          <line x1="132" y1="100" x2="144" y2="144" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="144" cy="144" r="5" fill="#0D1B3E" />
          <line x1="144" y1="144" x2="146" y2="175" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

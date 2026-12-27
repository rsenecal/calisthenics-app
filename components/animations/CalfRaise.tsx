'use client';
// Calf Raise — rises onto tiptoes, lowers back down. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function CalfRaiseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1} aria-label="Calf raise animation">
      <style>{`
        @keyframes cr-rise {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(-18px); }
        }
        @keyframes cr-ankle {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(28deg); }
        }
        @keyframes cr-rankle {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-28deg); }
        }
        @keyframes cr-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .cr-rise   { animation: cr-rise   2.4s cubic-bezier(.45,0,.55,1) infinite; }
        .cr-lankle { animation: cr-ankle  2.4s cubic-bezier(.45,0,.55,1) infinite; }
        .cr-rankle { animation: cr-rankle 2.4s cubic-bezier(.45,0,.55,1) infinite; }
        .cr-arr    { animation: cr-arr    2.4s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="190" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow on body going up */}
      <g className="cr-arr"><ArrowUp x={100} y={8} /></g>

      {/* Upper body rises together */}
      <g className="cr-rise">
        {/* Head */}
        <ellipse cx="100" cy="22" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="100" y1="39" x2="100" y2="102" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="72" y1="58" x2="128" y2="58" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="72" cy="58" r="7" fill="#0D1B3E" />
        <circle cx="128" cy="58" r="7" fill="#0D1B3E" />
        {/* Arms relaxed at sides */}
        <line x1="72" y1="58" x2="60" y2="86" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="60" cy="86" r="4" fill="#0D1B3E" />
        <line x1="60" y1="86" x2="54" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        <line x1="128" y1="58" x2="140" y2="86" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="140" cy="86" r="4" fill="#0D1B3E" />
        <line x1="140" y1="86" x2="146" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        {/* Hip bar */}
        <line x1="84" y1="102" x2="116" y2="102" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="84" cy="102" r="7" fill="#0D1B3E" />
        <circle cx="116" cy="102" r="7" fill="#0D1B3E" />
        {/* L thigh + calf */}
        <line x1="88" y1="102" x2="84" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="84" cy="154" r="5" fill="#0D1B3E" />
        <line x1="84" y1="154" x2="82" y2="178" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        {/* R thigh + calf */}
        <line x1="112" y1="102" x2="116" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="116" cy="154" r="5" fill="#0D1B3E" />
        <line x1="116" y1="154" x2="118" y2="178" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Feet stay on floor — ankle rotates to show tip-toe */}
      <g style={{ transformOrigin: '82px 178px' }} className="cr-lankle">
        <line x1="82" y1="178" x2="68" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        <line x1="58" y1="193" x2="72" y2="197" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g style={{ transformOrigin: '118px 178px' }} className="cr-rankle">
        <line x1="118" y1="178" x2="132" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        <line x1="128" y1="193" x2="142" y2="197" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      </g>
    </svg>
  );
}

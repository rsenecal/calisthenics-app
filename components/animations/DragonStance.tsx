'use client';
// Dragon Stance — wide side lunge, shifts weight left ↔ right. Thick-stroke.

function ArrowLeft({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x + 20} y1={y} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x + 10},${y - 6} ${x},${y} ${x + 10},${y + 6}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

function ArrowRight({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x - 20} y1={y} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 10},${y - 6} ${x},${y} ${x - 10},${y + 6}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function DragonStanceAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 200" width={size} height={size * 0.71} aria-label="Dragon stance animation">
      <style>{`
        @keyframes ds-shift {
          0%,100%  { transform: translateX(-28px); }
          40%,60%  { transform: translateX(28px); }
        }
        @keyframes ds-lthigh {
          0%,100%  { transform: rotate(-10deg); }
          40%,60%  { transform: rotate(10deg); }
        }
        @keyframes ds-rthigh {
          0%,100%  { transform: rotate(10deg); }
          40%,60%  { transform: rotate(-10deg); }
        }
        @keyframes ds-arr-left {
          0%,100%  { opacity: 0.9; }
          30%,70%  { opacity: 0; }
        }
        @keyframes ds-arr-right {
          0%,100%  { opacity: 0; }
          40%,65%  { opacity: 0.9; }
        }
        .ds-shift  { animation: ds-shift  3s cubic-bezier(.45,0,.55,1) infinite; }
        .ds-lthigh { animation: ds-lthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .ds-rthigh { animation: ds-rthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .ds-arr-l  { animation: ds-arr-left  3s ease-in-out infinite; }
        .ds-arr-r  { animation: ds-arr-right 3s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="175" x2="270" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Fixed feet (wide apart) */}
      <line x1="30" y1="175" x2="58" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="222" y1="175" x2="250" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Alternating arrows */}
      <g className="ds-arr-l"><ArrowLeft x={80} y={45} /></g>
      <g className="ds-arr-r"><ArrowRight x={200} y={45} /></g>

      {/* Body shifts side to side */}
      <g className="ds-shift">
        {/* Head */}
        <ellipse cx="140" cy="30" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="140" y1="47" x2="140" y2="108" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="106" y1="68" x2="174" y2="68" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="106" cy="68" r="7" fill="#0D1B3E" />
        <circle cx="174" cy="68" r="7" fill="#0D1B3E" />

        {/* Left arm */}
        <line x1="106" y1="68" x2="72" y2="82" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="72" cy="82" r="4" fill="#0D1B3E" />
        <line x1="72" y1="82" x2="52" y2="92" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Right arm */}
        <line x1="174" y1="68" x2="208" y2="82" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="208" cy="82" r="4" fill="#0D1B3E" />
        <line x1="208" y1="82" x2="228" y2="92" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Hip bar */}
        <line x1="110" y1="108" x2="170" y2="108" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="110" cy="108" r="7" fill="#0D1B3E" />
        <circle cx="170" cy="108" r="7" fill="#0D1B3E" />

        {/* L thigh — wide out, low */}
        <g style={{ transformOrigin: '110px 108px' }} className="ds-lthigh">
          <line x1="110" y1="108" x2="58" y2="152" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="58" cy="152" r="5" fill="#0D1B3E" />
          <line x1="58" y1="152" x2="44" y2="175" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        </g>

        {/* R thigh */}
        <g style={{ transformOrigin: '170px 108px' }} className="ds-rthigh">
          <line x1="170" y1="108" x2="222" y2="152" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="222" cy="152" r="5" fill="#0D1B3E" />
          <line x1="222" y1="152" x2="236" y2="175" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

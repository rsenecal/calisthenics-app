'use client';
// Pike Push-up — inverted V position, head lowers toward floor. Thick-stroke.

function ArrowDown({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y - 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y - 10} ${x},${y} ${x + 6},${y - 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function PikePushUpAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 200" width={size} height={size * 0.77} aria-label="Pike push-up animation">
      <style>{`
        @keyframes pp-hips {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(28px); }
        }
        @keyframes pp-arms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(14deg); }
        }
        @keyframes pp-rarms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-14deg); }
        }
        @keyframes pp-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .pp-hips { animation: pp-hips 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .pp-larm { animation: pp-arms 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .pp-rarm { animation: pp-rarms 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .pp-arr  { animation: pp-arr  2.6s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="175" x2="250" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Hands (fixed on floor) */}
      <line x1="52" y1="165" x2="78" y2="175" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="62" y1="175" x2="88" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="172" y1="165" x2="198" y2="175" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
      <line x1="182" y1="175" x2="208" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Feet (fixed on floor) */}
      <line x1="98" y1="168" x2="118" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
      <line x1="142" y1="168" x2="162" y2="175" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Hips at apex — float down */}
      <g className="pp-hips" style={{ transformOrigin: '130px 68px' }}>
        {/* Arrow on head going down */}
        <g className="pp-arr"><ArrowDown x={130} y={165} /></g>

        {/* Head */}
        <ellipse cx="130" cy="142" rx="13" ry="14" fill="#0D1B3E" />

        {/* L arm from shoulder */}
        <g style={{ transformOrigin: '96px 100px' }} className="pp-larm">
          <line x1="96" y1="100" x2="76" y2="136" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="76" cy="136" r="5" fill="#0D1B3E" />
          <line x1="76" y1="136" x2="68" y2="165" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* R arm from shoulder */}
        <g style={{ transformOrigin: '164px 100px' }} className="pp-rarm">
          <line x1="164" y1="100" x2="184" y2="136" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="184" cy="136" r="5" fill="#0D1B3E" />
          <line x1="184" y1="136" x2="192" y2="165" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Spine: hip apex → shoulders */}
        <line x1="130" y1="60" x2="96" y2="100" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        <line x1="130" y1="60" x2="164" y2="100" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />

        {/* Shoulder joints */}
        <circle cx="96" cy="100" r="7" fill="#0D1B3E" />
        <circle cx="164" cy="100" r="7" fill="#0D1B3E" />

        {/* Hip apex */}
        <circle cx="130" cy="60" r="7" fill="#3B5BDB" />

        {/* Legs: hip→knee→foot */}
        <line x1="130" y1="60" x2="116" y2="118" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="116" cy="118" r="5" fill="#0D1B3E" />
        <line x1="116" y1="118" x2="108" y2="168" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        <line x1="130" y1="60" x2="144" y2="118" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="144" cy="118" r="5" fill="#0D1B3E" />
        <line x1="144" y1="118" x2="152" y2="168" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      </g>
    </svg>
  );
}

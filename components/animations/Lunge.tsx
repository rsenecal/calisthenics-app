'use client';
// Lunge — side view. Thick-stroke athletic silhouette.

function ArrowDown({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y - 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y - 10} ${x},${y} ${x + 6},${y - 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function LungeAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 210" width={size} height={size * 0.81} aria-label="Lunge animation">
      <style>{`
        @keyframes ln-body {
          0%,100%  { transform: translate(0px, 0px); }
          40%,60%  { transform: translate(28px, 32px); }
        }
        @keyframes ln-fthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(28deg); }
        }
        @keyframes ln-fcalf {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-38deg); }
        }
        @keyframes ln-bthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(55deg); }
        }
        @keyframes ln-bcalf {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-40deg); }
        }
        @keyframes ln-arm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-18deg); }
        }
        @keyframes ln-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .ln-body  { animation: ln-body   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-fthigh{ animation: ln-fthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-fcalf { animation: ln-fcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-bthigh{ animation: ln-bthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-bcalf { animation: ln-bcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-arm   { animation: ln-arm    2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-arr   { animation: ln-arr    2.8s ease-in-out infinite; }
      `}</style>

      <line x1="10" y1="185" x2="250" y2="185" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow on front knee */}
      <g className="ln-arr"><ArrowDown x={148} y={185} /></g>

      {/* Body group */}
      <g className="ln-body" style={{ transformOrigin: '110px 100px' }}>
        {/* Head */}
        <ellipse cx="110" cy="28" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="110" y1="45" x2="110" y2="106" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="84" y1="62" x2="136" y2="62" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="84" cy="62" r="7" fill="#0D1B3E" />
        <circle cx="136" cy="62" r="7" fill="#0D1B3E" />

        {/* Front arm */}
        <g style={{ transformOrigin: '136px 62px' }} className="ln-arm">
          <line x1="136" y1="62" x2="152" y2="88" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="152" cy="88" r="4" fill="#0D1B3E" />
          <line x1="152" y1="88" x2="162" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* Back arm */}
        <line x1="84" y1="62" x2="68" y2="88" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="68" cy="88" r="4" fill="#0D1B3E" />
        <line x1="68" y1="88" x2="60" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Hip bar */}
        <line x1="96" y1="106" x2="124" y2="106" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="96" cy="106" r="7" fill="#0D1B3E" />
        <circle cx="124" cy="106" r="7" fill="#0D1B3E" />

        {/* Front thigh */}
        <g style={{ transformOrigin: '124px 106px' }} className="ln-fthigh">
          <line x1="124" y1="106" x2="140" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="140" cy="154" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '140px 154px' }} className="ln-fcalf">
            <line x1="140" y1="154" x2="148" y2="185" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="140" y1="185" x2="162" y2="185" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>

        {/* Back thigh */}
        <g style={{ transformOrigin: '96px 106px' }} className="ln-bthigh">
          <line x1="96" y1="106" x2="80" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="80" cy="154" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '80px 154px' }} className="ln-bcalf">
            <line x1="80" y1="154" x2="72" y2="185" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="62" y1="185" x2="82" y2="185" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

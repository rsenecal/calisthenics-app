'use client';
// Jumping Jack — arms arc overhead, legs jump wide. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function JumpingJackAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1} aria-label="Jumping jack animation">
      <style>{`
        @keyframes jj-larm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-115deg); }
        }
        @keyframes jj-rarm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(115deg); }
        }
        @keyframes jj-lleg {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-28deg); }
        }
        @keyframes jj-rleg {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(28deg); }
        }
        @keyframes jj-bounce {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(-8px); }
        }
        @keyframes jj-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .jj-larm  { animation: jj-larm   1.4s ease-in-out infinite; }
        .jj-rarm  { animation: jj-rarm   1.4s ease-in-out infinite; }
        .jj-lleg  { animation: jj-lleg   1.4s ease-in-out infinite; }
        .jj-rleg  { animation: jj-rleg   1.4s ease-in-out infinite; }
        .jj-bounce{ animation: jj-bounce 1.4s ease-in-out infinite; }
        .jj-arr   { animation: jj-arr    1.4s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="190" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow on arms going up */}
      <g className="jj-arr"><ArrowUp x={100} y={8} /></g>

      <g className="jj-bounce">
        {/* Head */}
        <ellipse cx="100" cy="22" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="100" y1="39" x2="100" y2="106" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="72" y1="58" x2="128" y2="58" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="72" cy="58" r="7" fill="#0D1B3E" />
        <circle cx="128" cy="58" r="7" fill="#0D1B3E" />
        {/* Hip bar */}
        <line x1="84" y1="106" x2="116" y2="106" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="84" cy="106" r="7" fill="#0D1B3E" />
        <circle cx="116" cy="106" r="7" fill="#0D1B3E" />

        {/* L arm */}
        <g style={{ transformOrigin: '72px 58px' }} className="jj-larm">
          <line x1="72" y1="58" x2="52" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="52" cy="84" r="4" fill="#0D1B3E" />
          <line x1="52" y1="84" x2="40" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* R arm */}
        <g style={{ transformOrigin: '128px 58px' }} className="jj-rarm">
          <line x1="128" y1="58" x2="148" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="148" cy="84" r="4" fill="#0D1B3E" />
          <line x1="148" y1="84" x2="160" y2="106" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* L leg */}
        <g style={{ transformOrigin: '84px 106px' }} className="jj-lleg">
          <line x1="84" y1="106" x2="80" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="80" cy="154" r="5" fill="#0D1B3E" />
          <line x1="80" y1="154" x2="76" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          <line x1="64" y1="195" x2="84" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* R leg */}
        <g style={{ transformOrigin: '116px 106px' }} className="jj-rleg">
          <line x1="116" y1="106" x2="120" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="120" cy="154" r="5" fill="#0D1B3E" />
          <line x1="120" y1="154" x2="124" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
          <line x1="116" y1="195" x2="136" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

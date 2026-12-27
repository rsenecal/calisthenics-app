'use client';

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
        .jj-larm  { animation: jj-larm   1.4s ease-in-out infinite; }
        .jj-rarm  { animation: jj-rarm   1.4s ease-in-out infinite; }
        .jj-lleg  { animation: jj-lleg   1.4s ease-in-out infinite; }
        .jj-rleg  { animation: jj-rleg   1.4s ease-in-out infinite; }
        .jj-bounce{ animation: jj-bounce 1.4s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="190" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      <g className="jj-bounce">
        {/* Head */}
        <circle cx="100" cy="22" r="15" fill="#1A1A1A"/>
        {/* Spine */}
        <line x1="100" y1="37" x2="100" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="72" y1="56" x2="128" y2="56" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Hip bar */}
        <line x1="84" y1="102" x2="116" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L arm — rotates at L shoulder (72,56) */}
        <g style={{ transformOrigin: '72px 56px' }} className="jj-larm">
          <line x1="72" y1="56" x2="52" y2="82" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="52" y1="82" x2="40" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* R arm — rotates at R shoulder (128,56) */}
        <g style={{ transformOrigin: '128px 56px' }} className="jj-rarm">
          <line x1="128" y1="56" x2="148" y2="82" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="148" y1="82" x2="160" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* L leg — rotates at L hip (84,102) */}
        <g style={{ transformOrigin: '84px 102px' }} className="jj-lleg">
          <line x1="84" y1="102" x2="80" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="80" y1="150" x2="76" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="64" y1="195" x2="82" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* R leg */}
        <g style={{ transformOrigin: '116px 102px' }} className="jj-rleg">
          <line x1="116" y1="102" x2="120" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="120" y1="150" x2="124" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="118" y1="195" x2="136" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}

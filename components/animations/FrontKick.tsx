'use client';
// Front Kick — side view. Leg chambers then snaps out. Thick-stroke.

function ArrowRight({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x - 20} y1={y} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 10},${y - 6} ${x},${y} ${x - 10},${y + 6}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function FrontKickAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 220" width={size} height={size * 0.92} aria-label="Front kick animation">
      <style>{`
        @keyframes fk-kthigh {
          0%,20%   { transform: rotate(0deg); }
          35%      { transform: rotate(-55deg); }
          55%,65%  { transform: rotate(28deg); }
          80%,100% { transform: rotate(0deg); }
        }
        @keyframes fk-kcalf {
          0%,20%   { transform: rotate(0deg); }
          35%      { transform: rotate(60deg); }
          55%,65%  { transform: rotate(-10deg); }
          80%,100% { transform: rotate(0deg); }
        }
        @keyframes fk-body {
          0%,20%   { transform: rotate(0deg); }
          35%      { transform: rotate(-6deg); }
          55%,65%  { transform: rotate(8deg); }
          80%,100% { transform: rotate(0deg); }
        }
        @keyframes fk-barm {
          0%,100%  { transform: rotate(0deg); }
          35%      { transform: rotate(-30deg); }
          55%,65%  { transform: rotate(28deg); }
        }
        @keyframes fk-arr {
          0%,45%   { opacity: 0; }
          55%,65%  { opacity: 0.9; }
          80%,100% { opacity: 0; }
        }
        .fk-kthigh { animation: fk-kthigh 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-kcalf  { animation: fk-kcalf  2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-body   { animation: fk-body   2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-barm   { animation: fk-barm   2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-arr    { animation: fk-arr    2.6s ease-in-out infinite; }
      `}</style>

      <line x1="10" y1="195" x2="230" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow on kicking foot */}
      <g className="fk-arr"><ArrowRight x={180} y={190} /></g>

      {/* Support leg — planted, slight bend */}
      <line x1="118" y1="112" x2="114" y2="158" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
      <circle cx="114" cy="158" r="5" fill="#0D1B3E" />
      <line x1="114" y1="158" x2="112" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
      <line x1="102" y1="195" x2="122" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

      {/* Body rotates at hip */}
      <g style={{ transformOrigin: '118px 112px' }} className="fk-body">
        {/* Head */}
        <ellipse cx="118" cy="28" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="118" y1="45" x2="118" y2="112" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="90" y1="64" x2="146" y2="64" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="90" cy="64" r="7" fill="#0D1B3E" />
        <circle cx="146" cy="64" r="7" fill="#0D1B3E" />

        {/* Back arm */}
        <line x1="90" y1="64" x2="72" y2="90" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="72" cy="90" r="4" fill="#0D1B3E" />
        <line x1="72" y1="90" x2="66" y2="108" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />

        {/* Front arm swings */}
        <g style={{ transformOrigin: '146px 64px' }} className="fk-barm">
          <line x1="146" y1="64" x2="164" y2="88" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="164" cy="88" r="4" fill="#0D1B3E" />
          <line x1="164" y1="88" x2="170" y2="108" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip joint */}
        <circle cx="118" cy="112" r="7" fill="#0D1B3E" />

        {/* Kicking thigh */}
        <g style={{ transformOrigin: '110px 112px' }} className="fk-kthigh">
          <line x1="110" y1="112" x2="96" y2="158" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="96" cy="158" r="5" fill="#0D1B3E" />
          {/* Kicking calf */}
          <g style={{ transformOrigin: '96px 158px' }} className="fk-kcalf">
            <line x1="96" y1="158" x2="92" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="82" y1="193" x2="104" y2="197" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

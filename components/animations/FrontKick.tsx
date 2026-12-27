'use client';
// Front Kick — side view. Leg chambers then snaps out to full extension.

export default function FrontKickAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 220" width={size} height={size * 0.92} aria-label="Front kick animation">
      <style>{`
        @keyframes fk-kthigh {
          0%,20%   { transform: rotate(0deg); }     /* standing */
          35%      { transform: rotate(-55deg); }   /* chamber */
          55%,65%  { transform: rotate(28deg); }    /* kick */
          80%,100% { transform: rotate(0deg); }     /* return */
        }
        @keyframes fk-kcalf {
          0%,20%   { transform: rotate(0deg); }
          35%      { transform: rotate(60deg); }    /* chamber fold */
          55%,65%  { transform: rotate(-10deg); }  /* snap straight */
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
        .fk-kthigh { animation: fk-kthigh 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-kcalf  { animation: fk-kcalf  2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-body   { animation: fk-body   2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .fk-barm   { animation: fk-barm   2.6s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      <line x1="10" y1="195" x2="230" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Support leg — planted, slight bend */}
      <line x1="118" y1="108" x2="114" y2="155" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="114" y1="155" x2="112" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="102" y1="195" x2="122" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body rotates at hip */}
      <g style={{ transformOrigin: '118px 108px' }} className="fk-body">
        <circle cx="118" cy="28" r="15" fill="#1A1A1A"/>
        <line x1="118" y1="43" x2="118" y2="108" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="90" y1="62" x2="146" y2="62" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Back arm (guard) */}
        <line x1="90" y1="62" x2="72" y2="88" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="72" y1="88" x2="66" y2="106" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

        {/* Front arm — swings opposite to kick */}
        <g style={{ transformOrigin: '146px 62px' }} className="fk-barm">
          <line x1="146" y1="62" x2="164" y2="86" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="164" y1="86" x2="170" y2="106" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* Kicking thigh — rotates from hip */}
        <g style={{ transformOrigin: '110px 108px' }} className="fk-kthigh">
          <line x1="110" y1="108" x2="96" y2="155" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Kicking calf */}
          <g style={{ transformOrigin: '96px 155px' }} className="fk-kcalf">
            <line x1="96" y1="155" x2="92" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="82" y1="193" x2="100" y2="197" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

'use client';
// Crane Stance — balance on one leg, arms wide, slight sway.

export default function CraneStanceAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 220" width={size} height={size * 0.92} aria-label="Crane stance animation">
      <style>{`
        @keyframes cr-sway {
          0%,100%  { transform: rotate(0deg); }
          25%      { transform: rotate(2deg); }
          75%      { transform: rotate(-2deg); }
        }
        @keyframes cr-arms {
          0%,100%  { transform: rotate(0deg); }
          25%      { transform: rotate(5deg); }
          75%      { transform: rotate(-5deg); }
        }
        @keyframes cr-rarms {
          0%,100%  { transform: rotate(0deg); }
          25%      { transform: rotate(-5deg); }
          75%      { transform: rotate(5deg); }
        }
        @keyframes cr-raised {
          0%,100%  { transform: rotate(0deg); }
          25%      { transform: rotate(4deg); }
          75%      { transform: rotate(-4deg); }
        }
        .cr-sway  { animation: cr-sway  3.5s ease-in-out infinite; transform-origin: 120px 180px; }
        .cr-larm  { animation: cr-arms  3.5s ease-in-out infinite; }
        .cr-rarm  { animation: cr-rarms 3.5s ease-in-out infinite; }
        .cr-raised{ animation: cr-raised 3.5s ease-in-out infinite; }
      `}</style>

      <line x1="10" y1="195" x2="230" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      <g className="cr-sway">
        {/* Head */}
        <circle cx="120" cy="24" r="15" fill="#1A1A1A"/>
        {/* Spine */}
        <line x1="120" y1="39" x2="120" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="80" y1="58" x2="160" y2="58" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L arm wide out — crane wing */}
        <g style={{ transformOrigin: '80px 58px' }} className="cr-larm">
          <line x1="80" y1="58" x2="42" y2="82" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="42" y1="82" x2="18" y2="96" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* R arm wide out */}
        <g style={{ transformOrigin: '160px 58px' }} className="cr-rarm">
          <line x1="160" y1="58" x2="198" y2="82" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="198" y1="82" x2="222" y2="96" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* Hip */}
        <line x1="110" y1="102" x2="130" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Standing leg */}
        <line x1="120" y1="102" x2="118" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="118" y1="150" x2="116" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="104" y1="195" x2="128" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Raised leg — bent at knee, tucked */}
        <g style={{ transformOrigin: '120px 102px' }} className="cr-raised">
          <line x1="120" y1="102" x2="94" y2="136" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Calf tucked back */}
          <line x1="94" y1="136" x2="106" y2="168" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}

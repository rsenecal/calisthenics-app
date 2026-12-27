'use client';
// Crane Stance — balance on one leg, arms wide, slight sway. Thick-stroke.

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

      <line x1="10" y1="195" x2="230" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      <g className="cr-sway">
        {/* Head */}
        <ellipse cx="120" cy="24" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="120" y1="41" x2="120" y2="106" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="80" y1="60" x2="160" y2="60" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="80" cy="60" r="7" fill="#0D1B3E" />
        <circle cx="160" cy="60" r="7" fill="#0D1B3E" />

        {/* L arm wide out — crane wing */}
        <g style={{ transformOrigin: '80px 60px' }} className="cr-larm">
          <line x1="80" y1="60" x2="42" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="42" cy="84" r="4" fill="#0D1B3E" />
          <line x1="42" y1="84" x2="18" y2="98" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* R arm wide out */}
        <g style={{ transformOrigin: '160px 60px' }} className="cr-rarm">
          <line x1="160" y1="60" x2="198" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="198" cy="84" r="4" fill="#0D1B3E" />
          <line x1="198" y1="84" x2="222" y2="98" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip */}
        <line x1="110" y1="106" x2="130" y2="106" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="120" cy="106" r="7" fill="#0D1B3E" />

        {/* Standing leg */}
        <line x1="120" y1="106" x2="118" y2="154" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
        <circle cx="118" cy="154" r="5" fill="#0D1B3E" />
        <line x1="118" y1="154" x2="116" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        <line x1="104" y1="195" x2="128" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />

        {/* Raised leg — bent at knee, tucked */}
        <g style={{ transformOrigin: '120px 106px' }} className="cr-raised">
          <line x1="120" y1="106" x2="94" y2="140" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="94" cy="140" r="5" fill="#0D1B3E" />
          <line x1="94" y1="140" x2="106" y2="172" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

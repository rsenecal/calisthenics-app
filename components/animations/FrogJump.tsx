'use client';
// Frog Jump — deep squat crouch → explosive jump upward. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function FrogJumpAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} aria-label="Frog jump animation">
      <style>{`
        @keyframes fj-all {
          0%,20%   { transform: translateY(48px); }
          35%,55%  { transform: translateY(-36px); }
          70%,100% { transform: translateY(48px); }
        }
        @keyframes fj-lthigh {
          0%,20%   { transform: rotate(55deg); }
          35%,55%  { transform: rotate(-8deg); }
          70%,100% { transform: rotate(55deg); }
        }
        @keyframes fj-rthigh {
          0%,20%   { transform: rotate(-55deg); }
          35%,55%  { transform: rotate(8deg); }
          70%,100% { transform: rotate(-55deg); }
        }
        @keyframes fj-lcalf {
          0%,20%   { transform: rotate(-80deg); }
          35%,55%  { transform: rotate(-10deg); }
          70%,100% { transform: rotate(-80deg); }
        }
        @keyframes fj-rcalf {
          0%,20%   { transform: rotate(80deg); }
          35%,55%  { transform: rotate(10deg); }
          70%,100% { transform: rotate(80deg); }
        }
        @keyframes fj-arms {
          0%,20%   { transform: rotate(60deg); }
          35%,55%  { transform: rotate(-55deg); }
          70%,100% { transform: rotate(60deg); }
        }
        @keyframes fj-rarms {
          0%,20%   { transform: rotate(-60deg); }
          35%,55%  { transform: rotate(55deg); }
          70%,100% { transform: rotate(-60deg); }
        }
        @keyframes fj-arr {
          0%,25%   { opacity: 0; }
          35%,55%  { opacity: 0.9; }
          65%,100% { opacity: 0; }
        }
        .fj-all   { animation: fj-all   3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-lthigh{ animation: fj-lthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-rthigh{ animation: fj-rthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-lcalf { animation: fj-lcalf  3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-rcalf { animation: fj-rcalf  3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-larm  { animation: fj-arms   3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-rarm  { animation: fj-rarms  3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-arr   { animation: fj-arr    3s ease-in-out infinite; }
      `}</style>

      <line x1="10" y1="210" x2="190" y2="210" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow for jump phase */}
      <g className="fj-arr"><ArrowUp x={100} y={8} /></g>

      <g className="fj-all" style={{ transformOrigin: '100px 162px' }}>
        {/* Head */}
        <ellipse cx="100" cy="30" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="100" y1="47" x2="100" y2="106" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="70" y1="65" x2="130" y2="65" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="70" cy="65" r="7" fill="#0D1B3E" />
        <circle cx="130" cy="65" r="7" fill="#0D1B3E" />

        {/* Left arm */}
        <g style={{ transformOrigin: '70px 65px' }} className="fj-larm">
          <line x1="70" y1="65" x2="50" y2="92" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="50" cy="92" r="4" fill="#0D1B3E" />
          <line x1="50" y1="92" x2="40" y2="112" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* Right arm */}
        <g style={{ transformOrigin: '130px 65px' }} className="fj-rarm">
          <line x1="130" y1="65" x2="150" y2="92" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="150" cy="92" r="4" fill="#0D1B3E" />
          <line x1="150" y1="92" x2="160" y2="112" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip bar */}
        <line x1="78" y1="106" x2="122" y2="106" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="78" cy="106" r="7" fill="#0D1B3E" />
        <circle cx="122" cy="106" r="7" fill="#0D1B3E" />

        {/* Left thigh */}
        <g style={{ transformOrigin: '78px 106px' }} className="fj-lthigh">
          <line x1="78" y1="106" x2="58" y2="156" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="58" cy="156" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '58px 156px' }} className="fj-lcalf">
            <line x1="58" y1="156" x2="62" y2="210" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="50" y1="210" x2="70" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
        {/* Right thigh */}
        <g style={{ transformOrigin: '122px 106px' }} className="fj-rthigh">
          <line x1="122" y1="106" x2="142" y2="156" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="142" cy="156" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '142px 156px' }} className="fj-rcalf">
            <line x1="142" y1="156" x2="138" y2="210" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="128" y1="210" x2="148" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

'use client';
// Jump Squat — squat then body lifts off with arms rising. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function JumpSquatAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} aria-label="Jump squat animation">
      <style>{`
        @keyframes js-all {
          0%     { transform: translateY(0px); }
          30%,50%{ transform: translateY(44px); }
          70%    { transform: translateY(-28px); }
          85%    { transform: translateY(-28px); }
          100%   { transform: translateY(0px); }
        }
        @keyframes js-lthigh {
          0%,100%  { transform: rotate(0deg); }
          30%,50%  { transform: rotate(38deg); }
          70%,85%  { transform: rotate(-10deg); }
        }
        @keyframes js-rthigh {
          0%,100%  { transform: rotate(0deg); }
          30%,50%  { transform: rotate(-38deg); }
          70%,85%  { transform: rotate(10deg); }
        }
        @keyframes js-lcalf {
          0%,100%  { transform: rotate(0deg); }
          30%,50%  { transform: rotate(-55deg); }
          70%,85%  { transform: rotate(-10deg); }
        }
        @keyframes js-rcalf {
          0%,100%  { transform: rotate(0deg); }
          30%,50%  { transform: rotate(55deg); }
          70%,85%  { transform: rotate(10deg); }
        }
        @keyframes js-arms {
          0%,100%  { transform: rotate(0deg); }
          30%,50%  { transform: rotate(20deg); }
          70%,85%  { transform: rotate(-45deg); }
        }
        @keyframes js-rarms {
          0%,100%  { transform: rotate(0deg); }
          30%,50%  { transform: rotate(-20deg); }
          70%,85%  { transform: rotate(45deg); }
        }
        @keyframes js-arr {
          0%,55%   { opacity: 0; }
          65%,85%  { opacity: 0.9; }
          95%,100% { opacity: 0; }
        }
        .js-all   { animation: js-all    3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-lthigh{ animation: js-lthigh 3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-rthigh{ animation: js-rthigh 3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-lcalf { animation: js-lcalf  3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-rcalf { animation: js-rcalf  3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-larm  { animation: js-arms   3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-rarm  { animation: js-rarms  3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-arr   { animation: js-arr    3.2s ease-in-out infinite; }
      `}</style>

      <line x1="10" y1="210" x2="190" y2="210" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow appears at jump phase */}
      <g className="js-arr"><ArrowUp x={100} y={8} /></g>

      <g className="js-all" style={{ transformOrigin: '100px 155px' }}>
        {/* Head */}
        <ellipse cx="100" cy="30" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="100" y1="47" x2="100" y2="112" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="68" y1="65" x2="132" y2="65" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="68" cy="65" r="7" fill="#0D1B3E" />
        <circle cx="132" cy="65" r="7" fill="#0D1B3E" />

        {/* Left arm */}
        <g style={{ transformOrigin: '68px 65px' }} className="js-larm">
          <line x1="68" y1="65" x2="50" y2="92" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="50" cy="92" r="4" fill="#0D1B3E" />
          <line x1="50" y1="92" x2="38" y2="110" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* Right arm */}
        <g style={{ transformOrigin: '132px 65px' }} className="js-rarm">
          <line x1="132" y1="65" x2="150" y2="92" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="150" cy="92" r="4" fill="#0D1B3E" />
          <line x1="150" y1="92" x2="162" y2="110" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip bar */}
        <line x1="80" y1="112" x2="120" y2="112" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="80" cy="112" r="7" fill="#0D1B3E" />
        <circle cx="120" cy="112" r="7" fill="#0D1B3E" />

        {/* Left thigh */}
        <g style={{ transformOrigin: '80px 112px' }} className="js-lthigh">
          <line x1="80" y1="112" x2="72" y2="162" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="72" cy="162" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '72px 162px' }} className="js-lcalf">
            <line x1="72" y1="162" x2="68" y2="210" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="58" y1="210" x2="78" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
        {/* Right thigh */}
        <g style={{ transformOrigin: '120px 112px' }} className="js-rthigh">
          <line x1="120" y1="112" x2="128" y2="162" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="128" cy="162" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '128px 162px' }} className="js-rcalf">
            <line x1="128" y1="162" x2="132" y2="210" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="122" y1="210" x2="142" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

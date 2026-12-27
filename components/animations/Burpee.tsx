'use client';
// Burpee — 3-phase: crouch → plank → jump. Thick-stroke.

function ArrowUp({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y + 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y + 10} ${x},${y} ${x + 6},${y + 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function BurpeeAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 220" width={size} height={size * 0.85} aria-label="Burpee animation">
      <style>{`
        @keyframes bu-all {
          0%,8%    { transform: translate(0px, 36px); }
          30%,55%  { transform: translate(0px, 0px); }
          65%,78%  { transform: translate(0px, -38px); }
          92%,100% { transform: translate(0px, 36px); }
        }
        @keyframes bu-lthigh {
          0%,8%    { transform: rotate(45deg); }
          30%,55%  { transform: rotate(12deg); }
          65%,78%  { transform: rotate(-12deg); }
          92%,100% { transform: rotate(45deg); }
        }
        @keyframes bu-rthigh {
          0%,8%    { transform: rotate(-45deg); }
          30%,55%  { transform: rotate(-12deg); }
          65%,78%  { transform: rotate(12deg); }
          92%,100% { transform: rotate(-45deg); }
        }
        @keyframes bu-lcalf {
          0%,8%    { transform: rotate(-75deg); }
          30%,55%  { transform: rotate(-18deg); }
          65%,78%  { transform: rotate(-8deg); }
          92%,100% { transform: rotate(-75deg); }
        }
        @keyframes bu-rcalf {
          0%,8%    { transform: rotate(75deg); }
          30%,55%  { transform: rotate(18deg); }
          65%,78%  { transform: rotate(8deg); }
          92%,100% { transform: rotate(75deg); }
        }
        @keyframes bu-arms {
          0%,8%    { transform: rotate(50deg); }
          30%,55%  { transform: rotate(14deg); }
          65%,78%  { transform: rotate(-55deg); }
          92%,100% { transform: rotate(50deg); }
        }
        @keyframes bu-rarms {
          0%,8%    { transform: rotate(-50deg); }
          30%,55%  { transform: rotate(-14deg); }
          65%,78%  { transform: rotate(55deg); }
          92%,100% { transform: rotate(-50deg); }
        }
        @keyframes bu-arr {
          0%,58%   { opacity: 0; }
          65%,78%  { opacity: 0.9; }
          88%,100% { opacity: 0; }
        }
        .bu-all   { animation: bu-all   3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-lthigh{ animation: bu-lthigh 3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-rthigh{ animation: bu-rthigh 3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-lcalf { animation: bu-lcalf  3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-rcalf { animation: bu-rcalf  3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-larm  { animation: bu-arms   3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-rarm  { animation: bu-rarms  3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-arr   { animation: bu-arr    3.6s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="250" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow for jump phase */}
      <g className="bu-arr"><ArrowUp x={130} y={8} /></g>

      <g className="bu-all" style={{ transformOrigin: '130px 155px' }}>
        {/* Head */}
        <ellipse cx="130" cy="30" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="130" y1="47" x2="130" y2="112" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="100" y1="68" x2="160" y2="68" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        <circle cx="100" cy="68" r="7" fill="#0D1B3E" />
        <circle cx="160" cy="68" r="7" fill="#0D1B3E" />

        {/* L arm */}
        <g style={{ transformOrigin: '100px 68px' }} className="bu-larm">
          <line x1="100" y1="68" x2="80" y2="94" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="80" cy="94" r="4" fill="#0D1B3E" />
          <line x1="80" y1="94" x2="68" y2="114" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* R arm */}
        <g style={{ transformOrigin: '160px 68px' }} className="bu-rarm">
          <line x1="160" y1="68" x2="180" y2="94" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="180" cy="94" r="4" fill="#0D1B3E" />
          <line x1="180" y1="94" x2="192" y2="114" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip bar */}
        <line x1="112" y1="112" x2="148" y2="112" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        <circle cx="116" cy="112" r="7" fill="#0D1B3E" />
        <circle cx="144" cy="112" r="7" fill="#0D1B3E" />

        {/* L thigh */}
        <g style={{ transformOrigin: '116px 112px' }} className="bu-lthigh">
          <line x1="116" y1="112" x2="100" y2="158" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="100" cy="158" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '100px 158px' }} className="bu-lcalf">
            <line x1="100" y1="158" x2="96" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="84" y1="195" x2="104" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>

        {/* R thigh */}
        <g style={{ transformOrigin: '144px 112px' }} className="bu-rthigh">
          <line x1="144" y1="112" x2="160" y2="158" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="160" cy="158" r="5" fill="#0D1B3E" />
          <g style={{ transformOrigin: '160px 158px' }} className="bu-rcalf">
            <line x1="160" y1="158" x2="164" y2="195" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="154" y1="195" x2="174" y2="195" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

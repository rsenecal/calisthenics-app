'use client';
// Burpee — 3-phase: crouch → plank → jump. Full body.

export default function BurpeeAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 220" width={size} height={size * 0.85} aria-label="Burpee animation">
      <style>{`
        /* Phase timing: 0–30% crouch, 35–60% plank, 65–80% jump, 85–100% land */
        @keyframes bu-all {
          0%,8%    { transform: translate(0px, 36px); }   /* crouch */
          30%,55%  { transform: translate(0px, 0px); }    /* plank: no shift */
          65%,78%  { transform: translate(0px, -38px); }  /* jump */
          92%,100% { transform: translate(0px, 36px); }   /* land */
        }
        @keyframes bu-lthigh {
          0%,8%    { transform: rotate(45deg); }   /* crouch bent */
          30%,55%  { transform: rotate(12deg); }   /* plank angle */
          65%,78%  { transform: rotate(-12deg); }  /* jump extend */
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
          0%,8%    { transform: rotate(50deg); }   /* arms down crouch */
          30%,55%  { transform: rotate(14deg); }   /* arms extended plank */
          65%,78%  { transform: rotate(-55deg); }  /* arms up jump */
          92%,100% { transform: rotate(50deg); }
        }
        @keyframes bu-rarms {
          0%,8%    { transform: rotate(-50deg); }
          30%,55%  { transform: rotate(-14deg); }
          65%,78%  { transform: rotate(55deg); }
          92%,100% { transform: rotate(-50deg); }
        }
        .bu-all   { animation: bu-all   3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-lthigh{ animation: bu-lthigh 3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-rthigh{ animation: bu-rthigh 3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-lcalf { animation: bu-lcalf  3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-rcalf { animation: bu-rcalf  3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-larm  { animation: bu-arms   3.6s cubic-bezier(.45,0,.55,1) infinite; }
        .bu-rarm  { animation: bu-rarms  3.6s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="250" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      <g className="bu-all" style={{ transformOrigin: '130px 155px' }}>
        {/* Head */}
        <circle cx="130" cy="30" r="15" fill="#1A1A1A"/>
        {/* Spine */}
        <line x1="130" y1="45" x2="130" y2="108" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="100" y1="66" x2="160" y2="66" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L arm */}
        <g style={{ transformOrigin: '100px 66px' }} className="bu-larm">
          <line x1="100" y1="66" x2="80" y2="92" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="80" y1="92" x2="68" y2="112" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* R arm */}
        <g style={{ transformOrigin: '160px 66px' }} className="bu-rarm">
          <line x1="160" y1="66" x2="180" y2="92" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="180" y1="92" x2="192" y2="112" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* Hip */}
        <line x1="112" y1="108" x2="148" y2="108" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L thigh */}
        <g style={{ transformOrigin: '116px 108px' }} className="bu-lthigh">
          <line x1="116" y1="108" x2="100" y2="155" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <g style={{ transformOrigin: '100px 155px' }} className="bu-lcalf">
            <line x1="100" y1="155" x2="96" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="84" y1="195" x2="102" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>

        {/* R thigh */}
        <g style={{ transformOrigin: '144px 108px' }} className="bu-rthigh">
          <line x1="144" y1="108" x2="160" y2="155" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <g style={{ transformOrigin: '160px 155px' }} className="bu-rcalf">
            <line x1="160" y1="155" x2="164" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="154" y1="195" x2="172" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

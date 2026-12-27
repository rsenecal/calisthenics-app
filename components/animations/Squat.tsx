'use client';
// Squat — front view. Thick-stroke athletic silhouette.

function ArrowDown({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.9">
      <line x1={x} y1={y - 20} x2={x} y2={y} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polyline points={`${x - 6},${y - 10} ${x},${y} ${x + 6},${y - 10}`} stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export default function SquatAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 220 240" width={size} height={size * (240 / 220)} aria-label="Squat animation">
      <style>{`
        @keyframes sq-hips {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(44px); }
        }
        @keyframes sq-lthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(38deg); }
        }
        @keyframes sq-rthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-38deg); }
        }
        @keyframes sq-lcalf {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-55deg); }
        }
        @keyframes sq-rcalf {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(55deg); }
        }
        @keyframes sq-larm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-28deg); }
        }
        @keyframes sq-rarm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(28deg); }
        }
        @keyframes sq-arr {
          0%,30%   { opacity: 0; }
          40%,65%  { opacity: 0.9; }
          75%,100% { opacity: 0; }
        }
        .sq-hips  { animation: sq-hips  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-lthigh{ animation: sq-lthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-rthigh{ animation: sq-rthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-lcalf { animation: sq-lcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-rcalf { animation: sq-rcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-larm  { animation: sq-larm   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-rarm  { animation: sq-rarm   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-arr   { animation: sq-arr    2.8s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="215" x2="210" y2="215" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow — appears when descending */}
      <g className="sq-arr"><ArrowDown x={110} y={20} /></g>

      {/* Head + upper body descend with hips */}
      <g className="sq-hips" style={{ transformOrigin: '110px 110px' }}>
        {/* Head */}
        <ellipse cx="110" cy="22" rx="16" ry="17" fill="#0D1B3E" />
        {/* Spine */}
        <line x1="110" y1="39" x2="110" y2="102" stroke="#0D1B3E" strokeWidth="24" strokeLinecap="round" />
        {/* Shoulder bar */}
        <line x1="72" y1="58" x2="148" y2="58" stroke="#0D1B3E" strokeWidth="20" strokeLinecap="round" />
        {/* Shoulder joint circles */}
        <circle cx="72" cy="58" r="7" fill="#0D1B3E" />
        <circle cx="148" cy="58" r="7" fill="#0D1B3E" />

        {/* Left arm */}
        <g style={{ transformOrigin: '72px 58px' }} className="sq-larm">
          <line x1="72" y1="58" x2="52" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="52" cy="84" r="4" fill="#0D1B3E" />
          <line x1="52" y1="84" x2="38" y2="102" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* Right arm */}
        <g style={{ transformOrigin: '148px 58px' }} className="sq-rarm">
          <line x1="148" y1="58" x2="168" y2="84" stroke="#0D1B3E" strokeWidth="14" strokeLinecap="round" />
          <circle cx="168" cy="84" r="4" fill="#0D1B3E" />
          <line x1="168" y1="84" x2="182" y2="102" stroke="#0D1B3E" strokeWidth="11" strokeLinecap="round" />
        </g>

        {/* Hip bar */}
        <line x1="84" y1="102" x2="136" y2="102" stroke="#0D1B3E" strokeWidth="18" strokeLinecap="round" />
        {/* Hip joint circles */}
        <circle cx="84" cy="102" r="7" fill="#0D1B3E" />
        <circle cx="136" cy="102" r="7" fill="#0D1B3E" />

        {/* Left thigh */}
        <g style={{ transformOrigin: '84px 102px' }} className="sq-lthigh">
          <line x1="84" y1="102" x2="76" y2="156" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="76" cy="156" r="5" fill="#0D1B3E" />
          {/* Left calf */}
          <g style={{ transformOrigin: '76px 156px' }} className="sq-lcalf">
            <line x1="76" y1="156" x2="72" y2="210" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="62" y1="210" x2="82" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>

        {/* Right thigh */}
        <g style={{ transformOrigin: '136px 102px' }} className="sq-rthigh">
          <line x1="136" y1="102" x2="144" y2="156" stroke="#0D1B3E" strokeWidth="16" strokeLinecap="round" />
          <circle cx="144" cy="156" r="5" fill="#0D1B3E" />
          {/* Right calf */}
          <g style={{ transformOrigin: '144px 156px' }} className="sq-rcalf">
            <line x1="144" y1="156" x2="148" y2="210" stroke="#0D1B3E" strokeWidth="13" strokeLinecap="round" />
            <line x1="138" y1="210" x2="158" y2="210" stroke="#0D1B3E" strokeWidth="10" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

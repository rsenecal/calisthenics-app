'use client';
// Squat — front view.
// Hips descend; thighs rotate outward; calves fold; arms extend forward.

export default function SquatAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1} aria-label="Squat animation">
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
        .sq-hips  { animation: sq-hips  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-lthigh{ animation: sq-lthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-rthigh{ animation: sq-rthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-lcalf { animation: sq-lcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-rcalf { animation: sq-rcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-larm  { animation: sq-larm   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .sq-rarm  { animation: sq-rarm   2.8s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="190" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Head + upper body (descend with hips) */}
      <g className="sq-hips" style={{ transformOrigin: '100px 100px' }}>
        <circle cx="100" cy="22" r="15" fill="#1A1A1A"/>
        {/* Spine */}
        <line x1="100" y1="37" x2="100" y2="98" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="68" y1="55" x2="132" y2="55" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Left arm — rotates at L shoulder (68,55) */}
        <g style={{ transformOrigin: '68px 55px' }} className="sq-larm">
          <line x1="68" y1="55" x2="48" y2="82" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="48" y1="82" x2="34" y2="100" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* Right arm */}
        <g style={{ transformOrigin: '132px 55px' }} className="sq-rarm">
          <line x1="132" y1="55" x2="152" y2="82" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="152" y1="82" x2="166" y2="100" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* Hip bar */}
        <line x1="80" y1="98" x2="120" y2="98" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Left thigh — rotates at L hip (80,98) */}
        <g style={{ transformOrigin: '80px 98px' }} className="sq-lthigh">
          <line x1="80" y1="98" x2="72" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Left calf — rotates at L knee (72,148) */}
          <g style={{ transformOrigin: '72px 148px' }} className="sq-lcalf">
            <line x1="72" y1="148" x2="68" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="62" y1="195" x2="78" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>

        {/* Right thigh */}
        <g style={{ transformOrigin: '120px 98px' }} className="sq-rthigh">
          <line x1="120" y1="98" x2="128" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Right calf */}
          <g style={{ transformOrigin: '128px 148px' }} className="sq-rcalf">
            <line x1="128" y1="148" x2="132" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="122" y1="195" x2="138" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

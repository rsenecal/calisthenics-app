'use client';
// Push-up — side view, person facing right.
// The shoulder translates down/up; the forearm joint bends to compensate.

export default function PushUpAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 180" width={size} height={size * 0.75} aria-label="Push-up animation">
      <style>{`
        @keyframes pu-body {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(36px); }
        }
        @keyframes pu-elbow {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-55deg); }
        }
        @keyframes pu-forearm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(90deg); }
        }
        .pu-body    { animation: pu-body    2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .pu-elbow   { animation: pu-elbow   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .pu-forearm { animation: pu-forearm 2.8s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="162" x2="230" y2="162" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Everything except hands/feet moves with the body */}
      <g className="pu-body" style={{ transformOrigin: '70px 162px' }}>
        {/* Head */}
        <circle cx="34" cy="66" r="14" fill="#1A1A1A"/>
        {/* Neck + horizontal spine */}
        <line x1="48" y1="72" x2="158" y2="72" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Shoulder → elbow (upper arm) — rotates at shoulder (70, 72) */}
        <g style={{ transformOrigin: '70px 72px' }} className="pu-elbow">
          <line x1="70" y1="72" x2="70" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Forearm — rotates at elbow (70, 118) */}
          <g style={{ transformOrigin: '70px 118px' }} className="pu-forearm">
            <line x1="70" y1="118" x2="70" y2="162" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>

      {/* Feet & rear leg — anchored at floor, hip follows body */}
      {/* Hip point: body base y=72, hip at x=148 */}
      <g className="pu-body" style={{ transformOrigin: '70px 162px' }}>
        {/* Upper leg from hip */}
        <line x1="148" y1="72" x2="164" y2="130" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Lower leg */}
        <line x1="164" y1="130" x2="172" y2="162" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>
      {/* Foot (fixed) */}
      <line x1="166" y1="162" x2="194" y2="162" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
    </svg>
  );
}

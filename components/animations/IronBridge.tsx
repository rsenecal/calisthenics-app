'use client';
// Iron Bridge — Shaolin back arch. Hips cycle from standing to full arch bridge.

export default function IronBridgeAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={size * 0.83} aria-label="Iron bridge animation">
      <style>{`
        @keyframes ib-arc {
          0%,20%   { transform: translateY(0px) rotate(0deg); }
          50%,70%  { transform: translateY(60px) rotate(28deg); }
          100%     { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes ib-lthigh {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(-45deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-rthigh {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(-45deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-arms {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(55deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes ib-rarms {
          0%,20%   { transform: rotate(0deg); }
          50%,70%  { transform: rotate(-55deg); }
          100%     { transform: rotate(0deg); }
        }
        .ib-arc   { animation: ib-arc   3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-lthigh{ animation: ib-lthigh 3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-rthigh{ animation: ib-rthigh 3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-larm  { animation: ib-arms  3.5s cubic-bezier(.45,0,.55,1) infinite; }
        .ib-rarm  { animation: ib-rarms 3.5s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="175" x2="230" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Feet fixed on floor */}
      <line x1="82" y1="175" x2="106" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="134" y1="175" x2="158" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body arcs back */}
      <g className="ib-arc" style={{ transformOrigin: '120px 100px' }}>
        <circle cx="120" cy="24" r="15" fill="#1A1A1A"/>
        <line x1="120" y1="39" x2="120" y2="96" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="90" y1="58" x2="150" y2="58" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L arm */}
        <g style={{ transformOrigin: '90px 58px' }} className="ib-larm">
          <line x1="90" y1="58" x2="72" y2="84" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="72" y1="84" x2="62" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* R arm */}
        <g style={{ transformOrigin: '150px 58px' }} className="ib-rarm">
          <line x1="150" y1="58" x2="168" y2="84" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="168" y1="84" x2="178" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* Hip */}
        <line x1="104" y1="96" x2="136" y2="96" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L thigh */}
        <g style={{ transformOrigin: '108px 96px' }} className="ib-lthigh">
          <line x1="108" y1="96" x2="96" y2="140" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="96" y1="140" x2="94" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
        {/* R thigh */}
        <g style={{ transformOrigin: '132px 96px' }} className="ib-rthigh">
          <line x1="132" y1="96" x2="144" y2="140" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="144" y1="140" x2="146" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}

'use client';
// Jump Squat — squat then body lifts off with arms rising.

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
        .js-all   { animation: js-all    3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-lthigh{ animation: js-lthigh 3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-rthigh{ animation: js-rthigh 3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-lcalf { animation: js-lcalf  3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-rcalf { animation: js-rcalf  3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-larm  { animation: js-arms   3.2s cubic-bezier(.45,0,.55,1) infinite; }
        .js-rarm  { animation: js-rarms  3.2s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      <line x1="10" y1="210" x2="190" y2="210" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      <g className="js-all" style={{ transformOrigin: '100px 155px' }}>
        <circle cx="100" cy="30" r="15" fill="#1A1A1A"/>
        <line x1="100" y1="45" x2="100" y2="108" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="68" y1="62" x2="132" y2="62" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        <g style={{ transformOrigin: '68px 62px' }} className="js-larm">
          <line x1="68" y1="62" x2="48" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="48" y1="90" x2="36" y2="108" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g style={{ transformOrigin: '132px 62px' }} className="js-rarm">
          <line x1="132" y1="62" x2="152" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="152" y1="90" x2="164" y2="108" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        <line x1="80" y1="108" x2="120" y2="108" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        <g style={{ transformOrigin: '80px 108px' }} className="js-lthigh">
          <line x1="80" y1="108" x2="72" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <g style={{ transformOrigin: '72px 158px' }} className="js-lcalf">
            <line x1="72" y1="158" x2="68" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="58" y1="210" x2="74" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
        <g style={{ transformOrigin: '120px 108px' }} className="js-rthigh">
          <line x1="120" y1="108" x2="128" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <g style={{ transformOrigin: '128px 158px' }} className="js-rcalf">
            <line x1="128" y1="158" x2="132" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="122" y1="210" x2="138" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

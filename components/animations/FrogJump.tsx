'use client';
// Frog Jump — deep squat crouch → explosive jump upward.

export default function FrogJumpAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} aria-label="Frog jump animation">
      <style>{`
        @keyframes fj-all {
          0%,20%   { transform: translateY(48px); }   /* crouched */
          35%,55%  { transform: translateY(-36px); }  /* airborne */
          70%,100% { transform: translateY(48px); }   /* land→crouch */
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
          0%,20%   { transform: rotate(60deg); }  /* hands on floor */
          35%,55%  { transform: rotate(-55deg); } /* arms up */
          70%,100% { transform: rotate(60deg); }
        }
        @keyframes fj-rarms {
          0%,20%   { transform: rotate(-60deg); }
          35%,55%  { transform: rotate(55deg); }
          70%,100% { transform: rotate(-60deg); }
        }
        .fj-all   { animation: fj-all   3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-lthigh{ animation: fj-lthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-rthigh{ animation: fj-rthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-lcalf { animation: fj-lcalf  3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-rcalf { animation: fj-rcalf  3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-larm  { animation: fj-arms   3s cubic-bezier(.45,0,.55,1) infinite; }
        .fj-rarm  { animation: fj-rarms  3s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      <line x1="10" y1="210" x2="190" y2="210" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      <g className="fj-all" style={{ transformOrigin: '100px 162px' }}>
        <circle cx="100" cy="30" r="15" fill="#1A1A1A"/>
        <line x1="100" y1="45" x2="100" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="70" y1="62" x2="130" y2="62" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        <g style={{ transformOrigin: '70px 62px' }} className="fj-larm">
          <line x1="70" y1="62" x2="50" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="50" y1="90" x2="40" y2="110" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g style={{ transformOrigin: '130px 62px' }} className="fj-rarm">
          <line x1="130" y1="62" x2="150" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="150" y1="90" x2="160" y2="110" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        <line x1="78" y1="102" x2="122" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        <g style={{ transformOrigin: '78px 102px' }} className="fj-lthigh">
          <line x1="78" y1="102" x2="58" y2="152" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <g style={{ transformOrigin: '58px 152px' }} className="fj-lcalf">
            <line x1="58" y1="152" x2="62" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="50" y1="210" x2="70" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
        <g style={{ transformOrigin: '122px 102px' }} className="fj-rthigh">
          <line x1="122" y1="102" x2="142" y2="152" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <g style={{ transformOrigin: '142px 152px' }} className="fj-rcalf">
            <line x1="142" y1="152" x2="138" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="128" y1="210" x2="148" y2="210" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

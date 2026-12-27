'use client';
// Bicycle Crunch — alternating elbow-to-knee, lying on back.

export default function BicycleCrunchAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 180" width={size} height={size * 0.64} aria-label="Bicycle crunch animation">
      <style>{`
        @keyframes bc-torso {
          0%,100%  { transform: rotate(-18deg); }
          50%      { transform: rotate(18deg); }
        }
        @keyframes bc-lknee {
          0%,100%  { transform: rotate(-55deg); }  /* L knee in */
          50%      { transform: rotate(10deg); }   /* L leg extends */
        }
        @keyframes bc-rknee {
          0%,100%  { transform: rotate(10deg); }   /* R leg extends */
          50%      { transform: rotate(-55deg); }  /* R knee in */
        }
        @keyframes bc-lcalf {
          0%,100%  { transform: rotate(55deg); }
          50%      { transform: rotate(-10deg); }
        }
        @keyframes bc-rcalf {
          0%,100%  { transform: rotate(-10deg); }
          50%      { transform: rotate(55deg); }
        }
        .bc-torso { animation: bc-torso 1.8s ease-in-out infinite; }
        .bc-lknee { animation: bc-lknee 1.8s ease-in-out infinite; }
        .bc-rknee { animation: bc-rknee 1.8s ease-in-out infinite; }
        .bc-lcalf { animation: bc-lcalf 1.8s ease-in-out infinite; }
        .bc-rcalf { animation: bc-rcalf 1.8s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="158" x2="270" y2="158" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Head + torso rotate at hip */}
      <g style={{ transformOrigin: '130px 130px' }} className="bc-torso">
        <circle cx="80" cy="96" r="14" fill="#1A1A1A"/>
        {/* Torso diagonal */}
        <line x1="90" y1="104" x2="130" y2="130" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Shoulder bar */}
        <line x1="72" y1="112" x2="108" y2="112" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        {/* L arm — elbow behind head */}
        <line x1="72" y1="112" x2="62" y2="96" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="62" y1="96" x2="68" y2="82" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        {/* R arm — elbow reaches toward knee */}
        <line x1="108" y1="112" x2="128" y2="122" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="128" y1="122" x2="148" y2="118" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
      </g>

      {/* Hips (fixed center) */}
      <line x1="118" y1="130" x2="142" y2="130" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* L thigh — rotates from L hip */}
      <g style={{ transformOrigin: '122px 130px' }} className="bc-lknee">
        <line x1="122" y1="130" x2="102" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <g style={{ transformOrigin: '102px 158px' }} className="bc-lcalf">
          <line x1="102" y1="158" x2="82" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>

      {/* R thigh */}
      <g style={{ transformOrigin: '138px 130px' }} className="bc-rknee">
        <line x1="138" y1="130" x2="158" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <g style={{ transformOrigin: '158px 158px' }} className="bc-rcalf">
          <line x1="158" y1="158" x2="178" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}

'use client';
// Mountain Climber — plank, alternating knees drive to chest.

export default function MountainClimberAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 160" width={size} height={size * 0.57} aria-label="Mountain climber animation">
      <style>{`
        @keyframes mc-lknee {
          0%,100%  { transform: rotate(0deg); }
          25%,45%  { transform: rotate(-55deg); }
        }
        @keyframes mc-rknee {
          0%,50%   { transform: rotate(0deg); }
          75%,95%  { transform: rotate(-55deg); }
          100%     { transform: rotate(0deg); }
        }
        @keyframes mc-lcalf {
          0%,100%  { transform: rotate(0deg); }
          25%,45%  { transform: rotate(60deg); }
        }
        @keyframes mc-rcalf {
          0%,50%   { transform: rotate(0deg); }
          75%,95%  { transform: rotate(60deg); }
          100%     { transform: rotate(0deg); }
        }
        .mc-lknee { animation: mc-lknee 1.6s ease-in-out infinite; }
        .mc-rknee { animation: mc-rknee 1.6s ease-in-out infinite; }
        .mc-lcalf { animation: mc-lcalf 1.6s ease-in-out infinite; }
        .mc-rcalf { animation: mc-rcalf 1.6s ease-in-out infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="142" x2="270" y2="142" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Fixed: hands on floor, head */}
      <circle cx="28" cy="58" r="13" fill="#1A1A1A"/>
      {/* Body (plank, horizontal) */}
      <line x1="40" y1="64" x2="176" y2="64" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Support arm */}
      <line x1="60" y1="64" x2="52" y2="104" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="52" y1="104" x2="46" y2="142" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="36" y1="142" x2="58" y2="142" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Hip at (170,64) */}
      {/* L thigh */}
      <g style={{ transformOrigin: '168px 64px' }} className="mc-lknee">
        <line x1="168" y1="64" x2="192" y2="104" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <g style={{ transformOrigin: '192px 104px' }} className="mc-lcalf">
          <line x1="192" y1="104" x2="208" y2="142" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="200" y1="142" x2="220" y2="142" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>

      {/* R thigh (behind, same hip) */}
      <g style={{ transformOrigin: '176px 64px' }} className="mc-rknee">
        <line x1="176" y1="64" x2="204" y2="102" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
        <g style={{ transformOrigin: '204px 102px' }} className="mc-rcalf">
          <line x1="204" y1="102" x2="224" y2="138" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
          <line x1="216" y1="138" x2="234" y2="142" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
        </g>
      </g>
    </svg>
  );
}

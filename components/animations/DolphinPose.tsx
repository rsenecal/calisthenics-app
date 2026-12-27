'use client';
// Dolphin Pose — forearms on floor, hips cycle between low plank and high inverted-V.

export default function DolphinPoseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 200" width={size} height={size * 0.77} aria-label="Dolphin pose animation">
      <style>{`
        @keyframes dp-hips {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(-58px); }
        }
        @keyframes dp-spine {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-38deg); }
        }
        @keyframes dp-lthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-25deg); }
        }
        @keyframes dp-rthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-25deg); }
        }
        .dp-hips  { animation: dp-hips  3s cubic-bezier(.45,0,.55,1) infinite; }
        .dp-spine { animation: dp-spine 3s cubic-bezier(.45,0,.55,1) infinite; }
        .dp-lthigh{ animation: dp-lthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .dp-rthigh{ animation: dp-rthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      <line x1="10" y1="175" x2="250" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Forearms fixed on floor */}
      {/* L forearm: elbow(55,142) → wrist(38,175) */}
      <line x1="55" y1="142" x2="38" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="30" y1="175" x2="48" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Head rests near floor */}
      <g className="dp-hips" style={{ transformOrigin: '110px 115px' }}>
        {/* Head (between forearms in dolphin) */}
        <circle cx="52" cy="128" r="13" fill="#1A1A1A"/>

        {/* Spine from shoulders → hips, rotates at shoulder pivot */}
        <g style={{ transformOrigin: '70px 128px' }} className="dp-spine">
          {/* Shoulder bar */}
          <line x1="55" y1="128" x2="90" y2="128" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Upper arm (elbow) */}
          <line x1="70" y1="128" x2="55" y2="142" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

          {/* Spine → hips */}
          <line x1="80" y1="128" x2="160" y2="115" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Hip */}
          <line x1="152" y1="112" x2="168" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

          {/* L thigh from hip */}
          <g style={{ transformOrigin: '155px 115px' }} className="dp-lthigh">
            <line x1="155" y1="115" x2="168" y2="158" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="168" y1="158" x2="174" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="166" y1="175" x2="184" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
          {/* R thigh (behind, offset) */}
          <g style={{ transformOrigin: '162px 118px' }} className="dp-rthigh">
            <line x1="162" y1="118" x2="178" y2="160" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
            <line x1="178" y1="160" x2="184" y2="175" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

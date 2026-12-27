'use client';
// Leg Raise — lying on back, legs cycle from flat to 90°.

export default function LegRaiseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 160" width={size} height={size * 0.57} aria-label="Leg raise animation">
      <style>{`
        @keyframes lr-legs {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-82deg); }
        }
        @keyframes lr-lfeet {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(8deg); }
        }
        .lr-legs  { animation: lr-legs  3s cubic-bezier(.45,0,.55,1) infinite; }
        .lr-lfeet { animation: lr-lfeet 3s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="138" x2="270" y2="138" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Upper body lying flat (fixed) */}
      {/* Head */}
      <circle cx="30" cy="112" r="14" fill="#1A1A1A"/>
      {/* Torso */}
      <line x1="44" y1="118" x2="162" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Arms beside body */}
      <line x1="80" y1="118" x2="80" y2="138" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
      <line x1="128" y1="118" x2="128" y2="138" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

      {/* Legs — both legs rotate up from hip (162,118) */}
      <g style={{ transformOrigin: '162px 118px' }} className="lr-legs">
        {/* L thigh */}
        <line x1="162" y1="118" x2="208" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* L calf */}
        <g style={{ transformOrigin: '208px 118px' }} className="lr-lfeet">
          <line x1="208" y1="118" x2="250" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Foot */}
          <line x1="248" y1="114" x2="254" y2="122" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>

        {/* R leg (behind, slightly offset) */}
        <line x1="162" y1="118" x2="208" y2="124" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
        <line x1="208" y1="124" x2="250" y2="124" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
      </g>
    </svg>
  );
}

'use client';
// Dragon Stance — wide side lunge, shifts weight left ↔ right.

export default function DragonStanceAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 280 200" width={size} height={size * 0.71} aria-label="Dragon stance animation">
      <style>{`
        @keyfunction ds-shift {
          0%,100%  { transform: translateX(-28px); }
          40%,60%  { transform: translateX(28px); }
        }
        @keyframes ds-shift {
          0%,100%  { transform: translateX(-28px); }
          40%,60%  { transform: translateX(28px); }
        }
        @keyframes ds-lthigh {
          0%,100%  { transform: rotate(-10deg); }
          40%,60%  { transform: rotate(10deg); }
        }
        @keyframes ds-rthigh {
          0%,100%  { transform: rotate(10deg); }
          40%,60%  { transform: rotate(-10deg); }
        }
        .ds-shift  { animation: ds-shift  3s cubic-bezier(.45,0,.55,1) infinite; }
        .ds-lthigh { animation: ds-lthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
        .ds-rthigh { animation: ds-rthigh 3s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="175" x2="270" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Fixed feet (wide apart) */}
      <line x1="30" y1="175" x2="58" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="222" y1="175" x2="250" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Body shifts side to side */}
      <g className="ds-shift">
        <circle cx="140" cy="30" r="15" fill="#1A1A1A"/>
        <line x1="140" y1="45" x2="140" y2="104" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="106" y1="66" x2="174" y2="66" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Arms extended side */}
        <line x1="106" y1="66" x2="72" y2="80" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="72" y1="80" x2="52" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="174" y1="66" x2="208" y2="80" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="208" y1="80" x2="228" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

        {/* Hip bar */}
        <line x1="110" y1="104" x2="170" y2="104" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* L thigh — wide out, low */}
        <g style={{ transformOrigin: '110px 104px' }} className="ds-lthigh">
          <line x1="110" y1="104" x2="58" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* L calf straight down */}
          <line x1="58" y1="148" x2="44" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* R thigh */}
        <g style={{ transformOrigin: '170px 104px' }} className="ds-rthigh">
          <line x1="170" y1="104" x2="222" y2="148" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="222" y1="148" x2="236" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}

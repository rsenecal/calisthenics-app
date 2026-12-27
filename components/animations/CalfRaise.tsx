'use client';
// Calf Raise — rises onto tiptoes, lowers back down.

export default function CalfRaiseAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1} aria-label="Calf raise animation">
      <style>{`
        @keyframes cr-rise {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(-18px); }
        }
        @keyframes cr-ankle {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(28deg); }
        }
        @keyframes cr-rankle {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-28deg); }
        }
        .cr-rise   { animation: cr-rise   2.4s cubic-bezier(.45,0,.55,1) infinite; }
        .cr-lankle { animation: cr-ankle  2.4s cubic-bezier(.45,0,.55,1) infinite; }
        .cr-rankle { animation: cr-rankle 2.4s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="195" x2="190" y2="195" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Upper body rises together */}
      <g className="cr-rise">
        <circle cx="100" cy="22" r="15" fill="#1A1A1A"/>
        <line x1="100" y1="37" x2="100" y2="98" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="72" y1="56" x2="128" y2="56" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Arms relaxed at sides */}
        <line x1="72" y1="56" x2="60" y2="84" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="60" y1="84" x2="54" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="128" y1="56" x2="140" y2="84" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="140" y1="84" x2="146" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        {/* Hip */}
        <line x1="84" y1="98" x2="116" y2="98" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* L thigh + calf (straight) */}
        <line x1="88" y1="98" x2="84" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="84" y1="150" x2="82" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        {/* R thigh + calf */}
        <line x1="112" y1="98" x2="116" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="116" y1="150" x2="118" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>

      {/* Feet stay on floor — ankle rotates to show tip-toe */}
      <g style={{ transformOrigin: '82px 175px' }} className="cr-lankle">
        <line x1="82" y1="175" x2="68" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="58" y1="193" x2="72" y2="197" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>
      <g style={{ transformOrigin: '118px 175px' }} className="cr-rankle">
        <line x1="118" y1="175" x2="132" y2="195" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="128" y1="193" x2="142" y2="197" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

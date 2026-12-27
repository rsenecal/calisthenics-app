'use client';
// Lunge — side view. Body steps forward, front knee bends to 90°.

export default function LungeAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 210" width={size} height={size * 0.81} aria-label="Lunge animation">
      <style>{`
        @keyframes ln-body {
          0%,100%  { transform: translate(0px, 0px); }
          40%,60%  { transform: translate(28px, 32px); }
        }
        @keyframes ln-fthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(28deg); }
        }
        @keyframes ln-fcalf {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-38deg); }
        }
        @keyframes ln-bthigh {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(55deg); }
        }
        @keyframes ln-bcalf {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-40deg); }
        }
        @keyframes ln-arm {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-18deg); }
        }
        .ln-body  { animation: ln-body   2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-fthigh{ animation: ln-fthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-fcalf { animation: ln-fcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-bthigh{ animation: ln-bthigh 2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-bcalf { animation: ln-bcalf  2.8s cubic-bezier(.45,0,.55,1) infinite; }
        .ln-arm   { animation: ln-arm    2.8s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      <line x1="10" y1="185" x2="250" y2="185" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Body group — translates forward+down into lunge */}
      <g className="ln-body" style={{ transformOrigin: '110px 100px' }}>
        <circle cx="110" cy="28" r="15" fill="#1A1A1A"/>
        <line x1="110" y1="43" x2="110" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="84" y1="60" x2="136" y2="60" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Front arm (right, toward front of lunge) */}
        <g style={{ transformOrigin: '136px 60px' }} className="ln-arm">
          <line x1="136" y1="60" x2="152" y2="85" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="152" y1="85" x2="162" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        </g>
        {/* Back arm */}
        <line x1="84" y1="60" x2="68" y2="85" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
        <line x1="68" y1="85" x2="60" y2="104" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>

        {/* Hip */}
        <line x1="96" y1="102" x2="124" y2="102" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Front thigh (right) — rotates forward at hip (124,102) */}
        <g style={{ transformOrigin: '124px 102px' }} className="ln-fthigh">
          <line x1="124" y1="102" x2="140" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Front calf */}
          <g style={{ transformOrigin: '140px 150px' }} className="ln-fcalf">
            <line x1="140" y1="150" x2="148" y2="185" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="140" y1="185" x2="162" y2="185" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>

        {/* Back thigh (left) — rotates back at hip (96,102) */}
        <g style={{ transformOrigin: '96px 102px' }} className="ln-bthigh">
          <line x1="96" y1="102" x2="80" y2="150" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Back calf */}
          <g style={{ transformOrigin: '80px 150px' }} className="ln-bcalf">
            <line x1="80" y1="150" x2="72" y2="185" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="62" y1="185" x2="78" y2="185" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

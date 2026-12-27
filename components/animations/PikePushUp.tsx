'use client';
// Pike Push-up — inverted V position, head lowers toward floor.

export default function PikePushUpAnim({ size = 240 }: { size?: number }) {
  return (
    <svg viewBox="0 0 260 200" width={size} height={size * 0.77} aria-label="Pike push-up animation">
      <style>{`
        @keyframes pp-hips {
          0%,100%  { transform: translateY(0px); }
          40%,60%  { transform: translateY(28px); }
        }
        @keyframes pp-arms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(14deg); }
        }
        @keyframes pp-rarms {
          0%,100%  { transform: rotate(0deg); }
          40%,60%  { transform: rotate(-14deg); }
        }
        .pp-hips { animation: pp-hips 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .pp-larm { animation: pp-arms 2.6s cubic-bezier(.45,0,.55,1) infinite; }
        .pp-rarm { animation: pp-rarms 2.6s cubic-bezier(.45,0,.55,1) infinite; }
      `}</style>

      {/* Floor */}
      <line x1="10" y1="175" x2="250" y2="175" stroke="#C8BFB5" strokeWidth="2" strokeLinecap="round"/>

      {/* Hands (fixed on floor) */}
      <line x1="52" y1="165" x2="78" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="62" y1="175" x2="88" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="172" y1="165" x2="198" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="182" y1="175" x2="208" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Feet (fixed on floor) */}
      <line x1="98" y1="168" x2="118" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="142" y1="168" x2="162" y2="175" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Hips at apex — float down */}
      <g className="pp-hips" style={{ transformOrigin: '130px 68px' }}>
        {/* Head (top of head near floor in pike) */}
        <circle cx="130" cy="142" r="13" fill="#1A1A1A"/>

        {/* Arms: shoulder→elbow→hand */}
        {/* L arm from shoulder (96,100) */}
        <g style={{ transformOrigin: '96px 100px' }} className="pp-larm">
          <line x1="96" y1="100" x2="76" y2="136" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="76" y1="136" x2="68" y2="165" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
        {/* R arm from shoulder (164,100) */}
        <g style={{ transformOrigin: '164px 100px' }} className="pp-rarm">
          <line x1="164" y1="100" x2="184" y2="136" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="184" y1="136" x2="192" y2="165" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* Spine: hip(130,60) → shoulders (two ways) */}
        <line x1="130" y1="60" x2="96" y2="100" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="130" y1="60" x2="164" y2="100" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>

        {/* Hip apex */}
        <circle cx="130" cy="60" r="5" fill="#4A6CF7" opacity="0.7"/>

        {/* Legs: hip→knee→foot */}
        <line x1="130" y1="60" x2="116" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="116" y1="118" x2="108" y2="168" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="130" y1="60" x2="144" y2="118" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="144" y1="118" x2="152" y2="168" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

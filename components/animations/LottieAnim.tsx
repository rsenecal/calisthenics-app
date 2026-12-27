'use client';

import { useEffect, useState } from 'react';

interface LottieAnimProps {
  src: string;    // filename under /public/lottie/, e.g. "pushup.json"
  size?: number;
  loop?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type LottieType = React.ComponentType<any>;

export default function LottieAnim({ src, size = 240, loop = true }: LottieAnimProps) {
  const [LottieComponent, setLottieComponent] = useState<LottieType | null>(null);
  const [animData, setAnimData] = useState<unknown>(null);

  useEffect(() => {
    // Load lottie-react and animation JSON client-side only
    import('lottie-react').then((mod) => {
      setLottieComponent(() => mod.Lottie);
    });
    fetch(`/lottie/${src}`)
      .then((r) => r.json())
      .then(setAnimData)
      .catch(() => setAnimData(null));
  }, [src]);

  if (!LottieComponent || !animData) {
    return <div style={{ width: size, height: size }} />;
  }

  return (
    <LottieComponent
      animationData={animData}
      loop={loop}
      autoplay
      style={{ width: size, height: size }}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
    />
  );
}

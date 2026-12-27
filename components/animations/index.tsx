'use client';

import dynamic from 'next/dynamic';

// Load the Three.js canvas client-side only (no SSR)
const Mannequin3D = dynamic(() => import('./Mannequin3D'), {
  ssr: false,
  loading: () => <div style={{ background: 'transparent' }} />,
});

interface ExerciseAnimProps {
  animKey: string;
  size?: number;
}

export default function ExerciseAnim({ animKey, size = 200 }: ExerciseAnimProps) {
  return <Mannequin3D animKey={animKey} size={size} />;
}

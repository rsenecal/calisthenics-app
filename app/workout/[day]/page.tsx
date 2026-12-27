'use client';

import { use, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { getWorkoutForDay } from '@/lib/workouts';
import ExerciseAnim from '@/components/animations';

function WorkoutContent({ params }: { params: Promise<{ day: string }> }) {
  const { day } = use(params);
  const router = useRouter();
  const dayNum = parseInt(day, 10);
  const workout = getWorkoutForDay(dayNum);

  return (
    <div className="min-h-screen bg-[#F0EBE3] pb-32">
      {/* ── Top Bar ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-5">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-[#E5DDD4] flex items-center justify-center text-lg flex-shrink-0"
          aria-label="Back"
        >
          ←
        </button>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[#888] font-sans">Day {day}</p>
          <p className="text-lg font-bold leading-tight">{workout.theme}</p>
        </div>
      </div>

      {/* ── Exercise List ────────────────────────────────────────── */}
      <div className="px-5 flex flex-col gap-3">
        {workout.exercises.map((ex, i) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.35 }}
            className="bg-[#E5DDD4] rounded-2xl p-4 flex items-center gap-3"
          >
            {/* Number badge */}
            <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
              {i + 1}
            </div>

            {/* Animation */}
            <div className="flex-shrink-0">
              <ExerciseAnim animKey={ex.animationKey} size={56} />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-base leading-tight truncate">{ex.name}</p>
              <p className="text-sm text-[#888] font-sans mt-0.5">
                {ex.reps} {ex.unit}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Fixed Begin Button ───────────────────────────────────── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-5 pb-8 pt-4 bg-gradient-to-t from-[#F0EBE3] via-[#F0EBE3]/90 to-transparent">
        <button
          onClick={() => router.push(`/exercise?day=${day}&idx=0`)}
          className="w-full bg-[#4A6CF7] text-white rounded-2xl py-4 text-base font-bold tracking-wide"
        >
          Begin Workout →
        </button>
      </div>
    </div>
  );
}

export default function WorkoutOverviewPage({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F0EBE3] flex items-center justify-center">
          <p className="text-[#888] font-sans text-sm">Loading…</p>
        </div>
      }
    >
      <WorkoutContent params={params} />
    </Suspense>
  );
}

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
    <div className="min-h-screen bg-[#F5F0E6] pb-32">
      {/* ── Top Bar ─────────────────────────────────────────────── */}
      <div className="bg-[#0D1B3E] pt-14 pb-6 px-6">
        <div className="flex items-center gap-4 mb-3">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-[#1A2F5A] flex items-center justify-center text-white text-lg flex-shrink-0"
            aria-label="Back"
          >
            ←
          </button>
        </div>
        <p className="text-3xl font-black text-white font-display uppercase leading-none">
          DAY {day}
        </p>
        <p className="text-sm text-[#8A90A2] mt-1 font-sans">{workout.theme}</p>
      </div>

      {/* ── Exercise List ────────────────────────────────────────── */}
      <div className="px-6 mt-6 space-y-3">
        {workout.exercises.map((ex, i) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.35 }}
            className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3"
          >
            {/* Number badge */}
            <div className="w-9 h-9 rounded-full bg-[#0D1B3E] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
              {i + 1}
            </div>

            {/* Animation */}
            <div className="flex-shrink-0">
              <ExerciseAnim animKey={ex.animationKey} size={64} />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="font-bold text-lg text-[#0D1B3E] font-display leading-tight truncate">
                {ex.name}
              </p>
              <p className="text-sm text-[#8A90A2] font-sans mt-0.5 truncate">
                {ex.description.split('.')[0]}
              </p>
            </div>

            {/* Rep badge */}
            <div className="flex-shrink-0">
              <span className="bg-[#0D1B3E] text-white text-sm font-bold rounded-lg px-3 py-1">
                {ex.reps} {ex.unit}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Fixed Begin Button ───────────────────────────────────── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6 pb-8 pt-4 bg-white border-t border-[#E5E0D8]">
        <button
          onClick={() => router.push(`/exercise?day=${day}&idx=0`)}
          className="w-full bg-[#0D1B3E] text-white rounded-2xl py-4 text-base font-bold tracking-wide"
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
        <div className="min-h-screen bg-[#0D1B3E] flex items-center justify-center">
          <p className="text-[#8A90A2] font-sans text-sm">Loading…</p>
        </div>
      }
    >
      <WorkoutContent params={params} />
    </Suspense>
  );
}

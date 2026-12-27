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
    <div className="min-h-screen bg-[#ECEEF8] pb-32">
      {/* ── Top Bar ─────────────────────────────────────────────── */}
      <div className="px-6 pt-14 pb-5 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-white border border-[#DDE2F5] flex items-center justify-center text-[#1A2563] shadow-sm"
          aria-label="Back"
        >
          ←
        </button>
        <div className="text-center">
          <p className="text-xl font-black text-[#1A2563] leading-tight">Day {day}</p>
          <p className="text-xs font-bold text-[#F5B731] uppercase tracking-wide">{workout.theme}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-white border border-[#DDE2F5] flex items-center justify-center shadow-sm">
          <span className="text-sm font-black text-[#1A2563]">{workout.exercises.length}</span>
        </div>
      </div>

      {/* ── Exercise Cards ─────────────────────────────────────── */}
      <div className="px-6 flex flex-col gap-3">
        {workout.exercises.map((ex, i) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.09, duration: 0.3 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#DDE2F5]"
          >
            <div className="flex items-center gap-4 p-4">
              {/* Number + animation */}
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-[#E8EAF7] flex items-center justify-center overflow-hidden">
                  <ExerciseAnim animKey={ex.animationKey} size={72} />
                </div>
                <div className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full bg-[#1A2563] flex items-center justify-center">
                  <span className="text-[10px] font-black text-white">{i + 1}</span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-black text-[#1A2563] text-base leading-tight">{ex.name}</p>
                <p className="text-xs text-[#8891B8] mt-0.5 leading-snug">{ex.description.split('.')[0]}</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[#ECEEF8] rounded-full" />
                  <span className="bg-[#F5B731] text-[#1A2563] text-xs font-black px-3 py-1 rounded-full flex-shrink-0">
                    {ex.reps} {ex.unit}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Fixed Begin Button ───────────────────────────────────── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6 pb-8 pt-4 bg-[#ECEEF8]/90 backdrop-blur-sm">
        <button
          onClick={() => router.push(`/exercise?day=${day}&idx=0`)}
          className="w-full bg-[#F5B731] text-[#1A2563] font-black rounded-full py-4 text-base uppercase tracking-wide shadow-sm"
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
        <div className="min-h-screen bg-[#ECEEF8] flex items-center justify-center">
          <p className="text-[#8891B8] text-sm">Loading…</p>
        </div>
      }
    >
      <WorkoutContent params={params} />
    </Suspense>
  );
}

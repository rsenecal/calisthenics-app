'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { loadProgress, getCurrentWorkoutNumber } from '@/lib/progress';
import type { ProgressData } from '@/lib/progress';
import { getWorkoutForDay } from '@/lib/workouts';
import ExerciseAnim from '@/components/animations';
import ProgressBar from '@/components/ui/ProgressBar';

export default function HomePage() {
  const router = useRouter();
  const [progress, setProgress] = useState<ProgressData>({ completedDays: [], totalRepsLifetime: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setMounted(true);
  }, []);

  const workoutNumber = mounted ? getCurrentWorkoutNumber() : 1;
  const workout = getWorkoutForDay(workoutNumber);
  const totalCompleted = progress.completedDays.length;

  // Count consecutive streak ending today (most recent completions)
  const streakDays = (() => {
    if (progress.completedDays.length === 0) return 0;
    const sorted = [...progress.completedDays].sort((a, b) => b - a);
    let streak = 0;
    let expected = sorted[0];
    for (const day of sorted) {
      if (day === expected) {
        streak++;
        expected--;
      } else {
        break;
      }
    }
    return streak;
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="pb-10"
    >
      {/* ── Header Card ────────────────────────────────────────── */}
      <div className="bg-[#E5DDD4] rounded-b-3xl pt-14 pb-6 px-6">
        <h1 className="text-3xl font-black tracking-tight uppercase leading-tight mb-4">
          Calisthenics<br />Workout Challenge
        </h1>

        {/* Stats row */}
        <div className="flex items-stretch bg-[#D4CAC0] rounded-2xl overflow-hidden mb-5">
          <div className="flex-1 px-4 py-3">
            <p className="text-[10px] uppercase tracking-widest text-[#888] font-sans mb-0.5">Main goal</p>
            <p className="text-sm font-bold">Keep fit</p>
          </div>
          <div className="w-px bg-[#C4BAB0]" />
          <div className="flex-1 px-4 py-3">
            <p className="text-[10px] uppercase tracking-widest text-[#888] font-sans mb-0.5">Streak</p>
            <p className="text-sm font-bold">{streakDays} day{streakDays !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {/* Progress */}
        <p className="text-[11px] uppercase tracking-widest text-[#888] font-sans mb-1">Your progress</p>
        <p className="text-base font-bold mb-2">
          {totalCompleted} of 28 workouts
        </p>
        <ProgressBar value={totalCompleted} max={28} />
      </div>

      {/* ── Today's Workout Card ────────────────────────────────── */}
      <div className="mx-6 mt-5 bg-[#E5DDD4] rounded-3xl p-5">
        <p className="text-[10px] uppercase tracking-widest text-[#888] font-sans mb-1">
          Today — Day {workoutNumber}
        </p>
        <p className="text-xl font-bold mb-4">{workout.theme}</p>

        {/* 2×2 exercise grid */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {workout.exercises.map((ex) => (
            <div
              key={ex.id}
              className="bg-[#F0EBE3] rounded-2xl p-3 flex flex-col items-center gap-1"
            >
              <ExerciseAnim animKey={ex.animationKey} size={48} />
              <p className="text-xs font-semibold text-center leading-tight mt-1">{ex.name}</p>
              <p className="text-[10px] text-[#888] font-sans">
                {ex.reps} {ex.unit}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => router.push(`/workout/${workoutNumber}`)}
          className="w-full bg-[#4A6CF7] text-white rounded-2xl py-4 text-base font-bold tracking-wide"
        >
          Start Workout →
        </button>
      </div>

      {/* ── 28-Day Program Grid ─────────────────────────────────── */}
      <div className="mx-6 mt-6 mb-24">
        <p className="font-bold mb-3">28-Day Program</p>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }, (_, i) => {
            const dayNum = i + 1;
            const isCompleted = progress.completedDays.includes(dayNum);
            const isToday = dayNum === workoutNumber;

            let cellClass = 'rounded-xl py-2 text-center ';
            if (isCompleted) {
              cellClass += 'bg-[#1A1A1A] text-white';
            } else if (isToday) {
              cellClass += 'border-2 border-[#4A6CF7] bg-[#E5DDD4]';
            } else {
              cellClass += 'bg-[#E5DDD4] opacity-40';
            }

            return (
              <div key={dayNum} className={cellClass}>
                {isCompleted ? (
                  <>
                    <p className="text-[9px] font-sans leading-none mb-0.5">✓</p>
                    <p className="text-sm font-bold leading-none">{dayNum}</p>
                  </>
                ) : (
                  <>
                    <p className="text-[9px] font-sans leading-none mb-0.5">Day</p>
                    <p className="text-sm font-bold leading-none">{dayNum}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

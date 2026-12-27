'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { markDayComplete, loadProgress } from '@/lib/progress';
import { getWorkoutForDay } from '@/lib/workouts';
import ExerciseAnim from '@/components/animations';

// ── Stat box ─────────────────────────────────────────────────────────────────
function StatBox({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex-1 bg-[#E5DDD4] rounded-2xl px-3 py-4 flex flex-col items-center gap-1">
      <p className="text-[9px] uppercase tracking-widest text-[#888] font-sans text-center">{label}</p>
      <p className="text-lg font-black">{value}</p>
    </div>
  );
}

// Stagger helper — wraps a child with a delayed fade-up
function FadeUp({
  delay = 0,
  children,
  className,
}: {
  delay?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Main content ─────────────────────────────────────────────────────────────
function CompleteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const day = searchParams.get('day') ?? '1';
  const dayNum = parseInt(day, 10);

  const workout = getWorkoutForDay(dayNum);
  const nextWorkout = getWorkoutForDay(dayNum + 1);

  // Total reps from today's workout
  const totalReps = workout.exercises.reduce((sum, ex) => sum + ex.reps, 0);

  const [streakDays, setStreakDays] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (saved) return;
    markDayComplete(dayNum, totalReps);
    setSaved(true);

    const data = loadProgress();
    const sorted = [...data.completedDays].sort((a, b) => b - a);
    let streak = 0;
    let expected = sorted[0];
    for (const d of sorted) {
      if (d === expected) {
        streak++;
        expected--;
      } else {
        break;
      }
    }
    setStreakDays(streak);
  }, [dayNum, totalReps, saved]);

  const handleShare = async () => {
    const text = `I just completed Day ${day} of my 28-day calisthenics challenge! 💪`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Calisthenics Daily', text });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-[#F0EBE3] flex flex-col items-center px-6 pt-16 pb-10">
      <div className="w-full flex flex-col items-center gap-6">
        {/* Trophy */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-7xl select-none"
        >
          🏆
        </motion.div>

        {/* Title */}
        <FadeUp delay={0.2} className="text-center">
          <h1 className="text-4xl font-black uppercase tracking-tight leading-tight">
            Workout<br />Complete!
          </h1>
          <p className="text-[#888] font-sans text-sm mt-2">Day {day} done</p>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={0.32} className="flex gap-3 w-full">
          <StatBox label="Exercises" value={workout.exercises.length} />
          <StatBox label="Total Reps" value={totalReps} />
          <StatBox label="Streak" value={`${streakDays}d`} />
        </FadeUp>

        {/* Next workout preview */}
        {dayNum < 28 && (
          <FadeUp delay={0.44} className="w-full">
            <div className="bg-[#E5DDD4] rounded-3xl p-5">
              <p className="text-[10px] uppercase tracking-widest text-[#888] font-sans mb-1">Up next</p>
              <p className="font-bold mb-3">
                Day {dayNum + 1} — {nextWorkout.theme}
              </p>
              <div className="flex gap-3">
                {nextWorkout.exercises.map((ex) => (
                  <div
                    key={ex.id}
                    className="flex-1 flex flex-col items-center gap-1 bg-[#F0EBE3] rounded-2xl py-2 px-1"
                  >
                    <ExerciseAnim animKey={ex.animationKey} size={36} />
                    <p className="text-[9px] text-center font-sans text-[#555] leading-tight">{ex.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        )}

        {dayNum >= 28 && (
          <FadeUp delay={0.44} className="w-full">
            <div className="bg-[#E5DDD4] rounded-3xl p-5 text-center">
              <p className="text-2xl font-black mb-1">🎉</p>
              <p className="font-bold">28-Day Challenge Complete!</p>
              <p className="text-sm text-[#888] font-sans mt-1">You finished the full program.</p>
            </div>
          </FadeUp>
        )}

        {/* Buttons */}
        <FadeUp delay={0.56} className="w-full flex flex-col gap-3 mt-2">
          <button
            onClick={() => router.push('/')}
            className="w-full bg-[#1A1A1A] text-white rounded-2xl py-4 font-bold text-base tracking-wide"
          >
            Back to Home
          </button>
          <button
            onClick={handleShare}
            className="w-full border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-2xl py-4 font-bold text-base tracking-wide bg-transparent"
          >
            Share
          </button>
        </FadeUp>
      </div>
    </div>
  );
}

export default function CompletePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F0EBE3] flex items-center justify-center">
          <p className="text-[#888] font-sans text-sm">Loading…</p>
        </div>
      }
    >
      <CompleteContent />
    </Suspense>
  );
}

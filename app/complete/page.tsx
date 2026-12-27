'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { markDayComplete, loadProgress } from '@/lib/progress';
import { getWorkoutForDay } from '@/lib/workouts';

function FadeUp({ delay = 0, children, className }: { delay?: number; children: React.ReactNode; className?: string }) {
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

function CompleteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const day = searchParams.get('day') ?? '1';
  const dayNum = parseInt(day, 10);

  const workout = getWorkoutForDay(dayNum);
  const nextWorkout = getWorkoutForDay(dayNum + 1);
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
      if (d === expected) { streak++; expected--; } else { break; }
    }
    setStreakDays(streak);
  }, [dayNum, totalReps, saved]);

  const handleShare = async () => {
    const text = `I just completed Day ${day} of my 28-day calisthenics challenge!`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Calisthenics Daily', text }); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1B3E] flex flex-col items-center px-6 pt-16 pb-10">
      <div className="w-full flex flex-col items-center gap-6">
        {/* Checkmark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="w-28 h-28 rounded-full bg-[#3B5BDB] flex items-center justify-center"
        >
          <span className="text-6xl text-white select-none">✓</span>
        </motion.div>

        {/* Title */}
        <FadeUp delay={0.2} className="text-center">
          <h1 className="text-5xl font-black text-white font-display uppercase leading-none">
            WORKOUT
          </h1>
          <h1 className="text-5xl font-black text-[#3B5BDB] font-display uppercase leading-none">
            COMPLETE!
          </h1>
          <p className="text-sm text-white/50 mt-2 font-sans">Day {day} · {workout.theme}</p>
        </FadeUp>

        {/* Stats row */}
        <FadeUp delay={0.32} className="flex gap-3 w-full mt-2">
          <div className="flex-1 bg-[#1A2F5A] rounded-2xl p-5 flex flex-col items-center gap-1">
            <p className="text-2xl font-black text-white font-display">{workout.exercises.length}</p>
            <p className="text-[10px] uppercase tracking-widest text-[#8A90A2] font-sans">exercises</p>
          </div>
          <div className="flex-1 bg-[#1A2F5A] rounded-2xl p-5 flex flex-col items-center gap-1">
            <p className="text-2xl font-black text-white font-display">{totalReps}</p>
            <p className="text-[10px] uppercase tracking-widest text-[#8A90A2] font-sans">total reps</p>
          </div>
          <div className="flex-1 bg-[#1A2F5A] rounded-2xl p-5 flex flex-col items-center gap-1">
            <p className="text-2xl font-black text-white font-display">{day}</p>
            <p className="text-[10px] uppercase tracking-widest text-[#8A90A2] font-sans">completed</p>
          </div>
        </FadeUp>

        {/* Streak callout */}
        {streakDays > 1 && (
          <FadeUp delay={0.4} className="w-full">
            <div className="bg-[#1A2F5A] rounded-2xl p-4 text-center">
              <p className="text-xs text-[#8A90A2] uppercase tracking-widest font-sans mb-1">Current Streak</p>
              <p className="text-3xl font-black text-[#3B5BDB] font-display">{streakDays} days</p>
            </div>
          </FadeUp>
        )}

        {/* Next workout preview */}
        {dayNum < 28 && (
          <FadeUp delay={0.44} className="w-full">
            <div className="bg-[#1A2F5A] rounded-2xl p-5">
              <p className="text-xs uppercase tracking-widest text-[#8A90A2] font-sans mb-1">
                UP NEXT — DAY {dayNum + 1}
              </p>
              <p className="text-lg font-bold text-white font-display mb-3">{nextWorkout.theme}</p>
              <div className="flex flex-col gap-1">
                {nextWorkout.exercises.map((ex) => (
                  <p key={ex.id} className="text-sm text-white/70 font-sans">· {ex.name}</p>
                ))}
              </div>
            </div>
          </FadeUp>
        )}

        {dayNum >= 28 && (
          <FadeUp delay={0.44} className="w-full">
            <div className="bg-[#1A2F5A] rounded-2xl p-5 text-center">
              <p className="text-2xl font-black text-white font-display mb-1">28-DAY CHALLENGE</p>
              <p className="text-2xl font-black text-[#3B5BDB] font-display">COMPLETE!</p>
              <p className="text-sm text-white/50 font-sans mt-2">You finished the full program.</p>
            </div>
          </FadeUp>
        )}

        {/* Buttons */}
        <FadeUp delay={0.56} className="w-full flex flex-col gap-3 mt-2">
          <button
            onClick={() => router.push('/')}
            className="w-full bg-[#3B5BDB] text-white rounded-2xl py-4 font-bold text-base tracking-wide"
          >
            Back to Home
          </button>
          <button
            onClick={handleShare}
            className="w-full border border-white/30 text-white rounded-2xl py-4 font-bold text-base tracking-wide bg-transparent"
          >
            Share Progress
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
        <div className="min-h-screen bg-[#0D1B3E] flex items-center justify-center">
          <p className="text-[#8A90A2] font-sans text-sm">Loading…</p>
        </div>
      }
    >
      <CompleteContent />
    </Suspense>
  );
}

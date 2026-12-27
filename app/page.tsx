'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { loadProgress, getCurrentWorkoutNumber } from '@/lib/progress';
import type { ProgressData } from '@/lib/progress';
import { getWorkoutForDay } from '@/lib/workouts';
import ExerciseAnim from '@/components/animations';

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
  const cycleNum = Math.floor(totalCompleted / 28) + 1;

  const streakDays = (() => {
    if (progress.completedDays.length === 0) return 0;
    const sorted = [...progress.completedDays].sort((a, b) => b - a);
    let streak = 0;
    let expected = sorted[0];
    for (const day of sorted) {
      if (day === expected) { streak++; expected--; } else { break; }
    }
    return streak;
  })();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-[#ECEEF8] pb-10"
    >
      {/* ── Top Bar ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 pt-14 pb-4">
        <div className="flex flex-col gap-0.5">
          <p className="text-2xl font-black text-[#1A2563] leading-tight">HI, ATHLETE!</p>
          <p className="text-sm font-bold text-[#F5B731] uppercase tracking-wide">Choose Your Workout</p>
        </div>
        <div className="w-11 h-11 rounded-full bg-white border-2 border-[#DDE2F5] flex items-center justify-center shadow-sm">
          <span className="text-xl">🏃</span>
        </div>
      </div>

      {/* ── Stats Row ────────────────────────────────────────────── */}
      <div className="px-6 flex gap-3 mb-5">
        <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-[#DDE2F5]">
          <p className="text-[10px] uppercase tracking-widest text-[#8891B8] mb-1">Days Done</p>
          <p className="text-2xl font-black text-[#1A2563] leading-none">
            {totalCompleted}<span className="text-sm font-semibold text-[#8891B8]">/28</span>
          </p>
          <div className="mt-2 w-full h-2 bg-[#ECEEF8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F5B731] rounded-full transition-all duration-700"
              style={{ width: `${Math.min((totalCompleted / 28) * 100, 100)}%` }}
            />
          </div>
        </div>
        <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-[#DDE2F5]">
          <p className="text-[10px] uppercase tracking-widest text-[#8891B8] mb-1">Streak</p>
          <p className="text-2xl font-black text-[#1A2563] leading-none">{streakDays}</p>
          <p className="text-xs text-[#8891B8] mt-1">days in a row</p>
        </div>
        <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-[#DDE2F5]">
          <p className="text-[10px] uppercase tracking-widest text-[#8891B8] mb-1">Cycle</p>
          <p className="text-2xl font-black text-[#1A2563] leading-none">#{cycleNum}</p>
          {cycleNum > 1 ? (
            <p className="text-[10px] text-[#F5B731] font-bold mt-1">+{(cycleNum - 1) * 20}% reps</p>
          ) : (
            <p className="text-xs text-[#8891B8] mt-1">base level</p>
          )}
        </div>
      </div>

      {/* ── Today's Label ───────────────────────────────────────── */}
      <div className="px-6 mb-3 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8891B8]">
          Today · Day {workoutNumber}
        </p>
        <span className="bg-[#1A2563] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {workout.theme}
        </span>
      </div>

      {/* ── Exercise Cards ───────────────────────────────────────── */}
      <div className="px-6 flex flex-col gap-3">
        {workout.exercises.map((ex, i) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3 }}
            className="bg-white rounded-3xl p-4 shadow-sm border border-[#DDE2F5] flex items-center gap-4"
          >
            {/* Animation in lavender circle */}
            <div className="w-20 h-20 rounded-2xl bg-[#E8EAF7] flex items-center justify-center flex-shrink-0 overflow-hidden">
              <ExerciseAnim animKey={ex.animationKey} size={72} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="font-black text-[#1A2563] text-base leading-tight truncate">{ex.name}</p>
                <span className="text-xs text-[#8891B8] flex-shrink-0 ml-2">
                  ⏱ 15min
                </span>
              </div>
              <p className="text-xs text-[#8891B8] mb-2 truncate">{ex.description.split('.')[0]}</p>
              {/* Yellow progress bar + rep badge */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-[#ECEEF8] rounded-full overflow-hidden">
                  <div className="h-full bg-[#F5B731] rounded-full" style={{ width: '0%' }} />
                </div>
                <span className="text-xs font-bold text-[#1A2563] flex-shrink-0">
                  {ex.reps} {ex.unit}
                </span>
              </div>
            </div>

            {/* Play button */}
            <div className="w-9 h-9 rounded-full border-2 border-[#1A2563] flex items-center justify-center flex-shrink-0">
              <span className="text-sm text-[#1A2563] ml-0.5">▶</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Start Button ─────────────────────────────────────────── */}
      <div className="px-6 mt-5">
        <button
          onClick={() => router.push(`/workout/${workoutNumber}`)}
          className="w-full bg-[#F5B731] text-[#1A2563] font-black text-base rounded-full py-4 shadow-sm active:scale-98 transition-transform uppercase tracking-wide"
        >
          Start Workout →
        </button>
      </div>

      {/* ── 28-Day Progress Grid ─────────────────────────────────── */}
      <div className="mx-6 mt-7 bg-white rounded-3xl p-5 shadow-sm border border-[#DDE2F5]">
        <p className="text-sm font-black text-[#1A2563] mb-1 uppercase tracking-wide">Your Progress</p>
        <p className="text-xs text-[#8891B8] mb-4">28-Day Challenge</p>

        {/* Day-of-week headers */}
        <div className="grid grid-cols-7 gap-1.5 mb-1.5">
          {['S','M','T','W','T','F','S'].map((d, i) => (
            <p key={i} className="text-center text-[10px] font-bold text-[#8891B8]">{d}</p>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }, (_, i) => {
            const dayNum = i + 1;
            const isCompleted = progress.completedDays.includes(dayNum);
            const isToday = dayNum === workoutNumber;

            if (isCompleted) {
              return (
                <div key={dayNum} className="bg-[#F5B731] rounded-xl py-2 text-center">
                  <p className="text-xs font-black text-[#1A2563]">{dayNum}</p>
                </div>
              );
            } else if (isToday) {
              return (
                <div key={dayNum} className="border-2 border-[#1A2563] bg-white rounded-xl py-2 text-center">
                  <p className="text-xs font-black text-[#1A2563]">{dayNum}</p>
                </div>
              );
            } else {
              return (
                <div key={dayNum} className="bg-[#ECEEF8] rounded-xl py-2 text-center">
                  <p className="text-xs text-[#8891B8]">{dayNum}</p>
                </div>
              );
            }
          })}
        </div>
      </div>
    </motion.div>
  );
}

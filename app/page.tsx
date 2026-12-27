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
      transition={{ duration: 0.4 }}
      className="pb-10 bg-[#F5F0E6] min-h-screen"
    >
      {/* ── Hero Header ──────────────────────────────────────────── */}
      <div className="bg-[#0D1B3E] pt-14 pb-6 px-6 relative">
        {/* Cycle badge */}
        <div className="absolute top-14 right-6">
          <span className="bg-[#1A2F5A] text-white text-xs px-3 py-1 rounded-full font-sans tracking-wide">
            CYCLE {cycleNum}
          </span>
        </div>

        <h1 className="text-4xl font-black tracking-tight text-white font-display uppercase leading-none">
          CALISTHENICS
        </h1>
        <h1 className="text-4xl font-black tracking-tight text-white font-display uppercase leading-none mb-3">
          DAILY
        </h1>
        <div className="w-full h-px bg-[#1A2F5A] mb-3" />
        <p className="text-xs tracking-widest text-[#8A90A2] uppercase font-sans">
          15 MIN · NO EQUIPMENT
        </p>
      </div>

      {/* ── Stats Row ────────────────────────────────────────────── */}
      <div className="mx-6 mt-5 flex gap-3">
        {/* Progress */}
        <div className="bg-white rounded-2xl p-4 flex-1 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-[#8A90A2] font-sans mb-1">Progress</p>
          <p className="text-2xl font-black text-[#0D1B3E] font-display leading-none mb-2">
            {totalCompleted}<span className="text-sm font-bold text-[#8A90A2]">/28</span>
          </p>
          <ProgressBar value={totalCompleted} max={28} />
        </div>

        {/* Streak */}
        <div className="bg-white rounded-2xl p-4 flex-1 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-[#8A90A2] font-sans mb-1">Streak</p>
          <p className="text-2xl font-black text-[#0D1B3E] font-display leading-none mb-1">
            {streakDays}
          </p>
          <p className="text-[10px] text-[#8A90A2] font-sans">in a row</p>
        </div>

        {/* Cycle */}
        <div className="bg-white rounded-2xl p-4 flex-1 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-[#8A90A2] font-sans mb-1">Cycle</p>
          <p className="text-2xl font-black text-[#0D1B3E] font-display leading-none mb-1">
            #{cycleNum}
          </p>
          {cycleNum > 1 ? (
            <p className="text-[10px] text-[#3B5BDB] font-sans font-bold">+{(cycleNum - 1) * 20}% reps</p>
          ) : (
            <p className="text-[10px] text-[#8A90A2] font-sans">base level</p>
          )}
        </div>
      </div>

      {/* ── Today's Workout Card ─────────────────────────────────── */}
      <div className="mx-6 mt-4 bg-[#0D1B3E] rounded-3xl overflow-hidden">
        {/* Top section */}
        <div className="p-5 pb-0">
          <p className="text-xs text-[#8A90A2] uppercase tracking-widest font-sans mb-1">
            TODAY · DAY {workoutNumber}
          </p>
          <p className="text-2xl font-black text-white font-display uppercase">
            {workout.theme}
          </p>
        </div>

        {/* Exercise list */}
        <div className="mt-3">
          {workout.exercises.map((ex) => (
            <div
              key={ex.id}
              className="px-5 py-3 border-t border-[#1A2F5A] flex items-center gap-3"
            >
              <div className="flex-shrink-0">
                <ExerciseAnim animKey={ex.animationKey} size={52} />
              </div>
              <p className="flex-1 text-white text-sm font-semibold leading-tight">{ex.name}</p>
              <span className="bg-[#1A2F5A] text-white text-sm font-bold rounded-lg px-3 py-1 flex-shrink-0">
                {ex.reps} {ex.unit}
              </span>
            </div>
          ))}
        </div>

        {/* Start button */}
        <button
          onClick={() => router.push(`/workout/${workoutNumber}`)}
          className="w-full bg-[#3B5BDB] py-4 text-white font-bold text-base tracking-wide mt-0"
        >
          Start Workout →
        </button>
      </div>

      {/* ── 28-Day Program Grid ──────────────────────────────────── */}
      <div className="mx-6 mt-6 mb-28">
        <p className="text-xs uppercase tracking-widest text-[#8A90A2] mb-3 font-sans">
          28-DAY PROGRAM
        </p>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }, (_, i) => {
            const dayNum = i + 1;
            const isCompleted = progress.completedDays.includes(dayNum);
            const isToday = dayNum === workoutNumber;

            if (isCompleted) {
              return (
                <div key={dayNum} className="bg-[#0D1B3E] text-white rounded-xl py-2.5 text-center">
                  <p className="text-[9px] opacity-70 leading-none">✓</p>
                  <p className="text-xs font-bold leading-none mt-0.5">{dayNum}</p>
                </div>
              );
            } else if (isToday) {
              return (
                <div key={dayNum} className="border-2 border-[#3B5BDB] bg-white rounded-xl py-2.5 text-center">
                  <p className="text-[8px] text-[#3B5BDB] uppercase leading-none font-sans">today</p>
                  <p className="text-xs font-bold text-[#0D1B3E] leading-none mt-0.5">{dayNum}</p>
                </div>
              );
            } else {
              return (
                <div key={dayNum} className="bg-white opacity-40 rounded-xl py-2.5 text-center">
                  <p className="text-xs text-[#8A90A2] leading-none font-sans">Day</p>
                  <p className="text-xs font-bold text-[#8A90A2] leading-none mt-0.5">{dayNum}</p>
                </div>
              );
            }
          })}
        </div>
      </div>
    </motion.div>
  );
}

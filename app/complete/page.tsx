'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { markDayComplete, loadProgress } from '@/lib/progress';
import { getWorkoutForDay } from '@/lib/workouts';

function FadeUp({ delay = 0, children, className }: { delay?: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    if (saved) return;
    markDayComplete(dayNum, totalReps);
    setSaved(true);
    const data = loadProgress();
    setCompletedDays(data.completedDays);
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

  // Calorie estimate (~5 cal per rep, rough)
  const kcalEst = Math.round(totalReps * 5);
  const circumference = 2 * Math.PI * 44;
  const kcalMax = 500;
  const kcalPct = Math.min(kcalEst / kcalMax, 1);

  return (
    <div className="min-h-screen bg-[#ECEEF8] px-6 pt-14 pb-10 flex flex-col gap-4">
      {/* ── Header ──────────────────────────────────────────────── */}
      <FadeUp className="text-center py-2">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="w-20 h-20 rounded-full bg-[#F5B731] flex items-center justify-center mx-auto mb-4 shadow-lg"
        >
          <span className="text-4xl text-[#1A2563] select-none font-black">✓</span>
        </motion.div>
        <p className="text-3xl font-black text-[#1A2563] leading-tight uppercase">Great Work!</p>
        <p className="text-sm font-bold text-[#F5B731] uppercase tracking-wide mt-1">
          Day {day} Complete · {workout.theme}
        </p>
      </FadeUp>

      {/* ── Stats Row ───────────────────────────────────────────── */}
      <FadeUp delay={0.15} className="flex gap-3">
        <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-[#DDE2F5] text-center">
          <p className="text-2xl font-black text-[#1A2563]">{workout.exercises.length}</p>
          <p className="text-[10px] uppercase tracking-widest text-[#8891B8] mt-0.5">exercises</p>
        </div>
        <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-[#DDE2F5] text-center">
          <p className="text-2xl font-black text-[#1A2563]">{totalReps}</p>
          <p className="text-[10px] uppercase tracking-widest text-[#8891B8] mt-0.5">total reps</p>
        </div>
        {streakDays > 1 && (
          <div className="flex-1 bg-[#F5B731] rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-black text-[#1A2563]">{streakDays}</p>
            <p className="text-[10px] uppercase tracking-widest text-[#1A2563]/70 mt-0.5">day streak</p>
          </div>
        )}
      </FadeUp>

      {/* ── Progress calendar ───────────────────────────────────── */}
      <FadeUp delay={0.22} className="bg-white rounded-3xl p-5 shadow-sm border border-[#DDE2F5]">
        <p className="text-sm font-black text-[#1A2563] mb-3 uppercase tracking-wide">Your Progress</p>
        <div className="grid grid-cols-7 gap-1 mb-1">
          {['S','M','T','W','T','F','S'].map((d, i) => (
            <p key={i} className="text-center text-[10px] font-bold text-[#8891B8]">{d}</p>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }, (_, i) => {
            const n = i + 1;
            const done = completedDays.includes(n);
            const isToday = n === dayNum;
            return (
              <div
                key={n}
                className={`rounded-xl py-2 text-center transition-all ${
                  done ? 'bg-[#F5B731]' : isToday ? 'border-2 border-[#1A2563] bg-white' : 'bg-[#ECEEF8]'
                }`}
              >
                <p className={`text-xs font-bold ${done ? 'text-[#1A2563]' : isToday ? 'text-[#1A2563]' : 'text-[#8891B8]'}`}>
                  {n}
                </p>
              </div>
            );
          })}
        </div>
      </FadeUp>

      {/* ── Calories donut ──────────────────────────────────────── */}
      <FadeUp delay={0.28} className="bg-white rounded-3xl p-5 shadow-sm border border-[#DDE2F5] flex items-center justify-between">
        <div>
          <p className="text-sm font-black text-[#1A2563] uppercase tracking-wide mb-1">Calories Burned</p>
          <p className="text-xs text-[#8891B8]">Estimated for this session</p>
        </div>
        <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#ECEEF8" strokeWidth="8" />
            <circle
              cx="50" cy="50" r="44" fill="none"
              stroke="#F5B731" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - kcalPct)}
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <span className="text-sm font-black text-[#1A2563] relative z-10">{kcalEst}kcal</span>
        </div>
      </FadeUp>

      {/* ── Next workout ────────────────────────────────────────── */}
      {dayNum < 28 && (
        <FadeUp delay={0.34} className="bg-white rounded-3xl p-5 shadow-sm border border-[#DDE2F5]">
          <p className="text-[10px] uppercase tracking-widest text-[#8891B8] mb-1">Up Next — Day {dayNum + 1}</p>
          <p className="font-black text-[#1A2563] text-base mb-2">{nextWorkout.theme}</p>
          <div className="flex flex-col gap-1">
            {nextWorkout.exercises.map((ex) => (
              <p key={ex.id} className="text-xs text-[#8891B8]">· {ex.name}</p>
            ))}
          </div>
        </FadeUp>
      )}

      {dayNum >= 28 && (
        <FadeUp delay={0.34} className="bg-[#F5B731] rounded-3xl p-5 text-center shadow-sm">
          <p className="text-xl font-black text-[#1A2563] uppercase">28-Day Challenge</p>
          <p className="text-xl font-black text-[#1A2563] uppercase">Complete! 🏆</p>
          <p className="text-xs text-[#1A2563]/70 mt-1">You finished the full program.</p>
        </FadeUp>
      )}

      {/* ── Buttons ─────────────────────────────────────────────── */}
      <FadeUp delay={0.4} className="flex flex-col gap-3 mt-1">
        <button
          onClick={() => router.push('/')}
          className="w-full bg-[#F5B731] text-[#1A2563] font-black rounded-full py-4 uppercase tracking-wide shadow-sm"
        >
          Back to Home
        </button>
        <button
          onClick={handleShare}
          className="w-full border-2 border-[#1A2563] text-[#1A2563] font-black rounded-full py-4 uppercase tracking-wide bg-transparent"
        >
          Share Progress
        </button>
      </FadeUp>
    </div>
  );
}

export default function CompletePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#ECEEF8] flex items-center justify-center">
          <p className="text-[#8891B8] text-sm">Loading…</p>
        </div>
      }
    >
      <CompleteContent />
    </Suspense>
  );
}

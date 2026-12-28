'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { getWorkoutForDay } from '@/lib/workouts';
import ExerciseAnim from '@/components/animations';

// ── Rest Overlay ─────────────────────────────────────────────────────────────
function RestOverlay({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(10);

  useEffect(() => {
    if (count <= 0) { onDone(); return; }
    const t = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, onDone]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A2563]/95 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="text-6xl font-black text-white uppercase tracking-wide">REST</p>
        <p className="text-9xl font-black text-[#F5B731] leading-none">{count}</p>
        <p className="text-sm text-white/50">seconds</p>
        <button
          onClick={onDone}
          className="mt-4 px-8 py-3 rounded-full border border-white/30 text-white/70 text-sm"
        >
          Skip →
        </button>
      </motion.div>
    </motion.div>
  );
}

// ── Hold Timer ───────────────────────────────────────────────────────────────
function HoldTimer({ target, onComplete }: { target: number; onComplete: () => void }) {
  const [remaining, setRemaining] = useState(target);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) { setRunning(false); setFinished(true); return; }
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) { clearInterval(intervalRef.current!); setRunning(false); setFinished(true); return 0; }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current!);
  }, [running, remaining]);

  const pct = ((target - remaining) / target) * 100;
  const halfDone = target - remaining >= target * 0.5;
  const canComplete = finished || halfDone;
  const circumference = 2 * Math.PI * 44;

  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-xs uppercase tracking-widest text-[#8891B8]">Hold Timer</p>

      {/* Arc ring */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#ECEEF8" strokeWidth="6" />
          <circle
            cx="50" cy="50" r="44" fill="none"
            stroke="#F5B731" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - pct / 100)}
            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
          />
        </svg>
        <span className="text-7xl font-black text-[#1A2563] relative z-10">{remaining}</span>
      </div>

      <button
        onClick={() => setRunning((r) => !r)}
        className="w-full bg-[#1A2563] text-white rounded-full py-3 font-bold text-sm uppercase tracking-wide"
      >
        {!running && remaining === target ? 'Start' : running ? 'Pause' : 'Resume'}
      </button>

      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full rounded-full py-4 font-black text-base uppercase tracking-wide transition-opacity ${
          canComplete ? 'bg-[#F5B731] text-[#1A2563] opacity-100' : 'bg-[#F5B731] text-[#1A2563] opacity-30 cursor-not-allowed'
        }`}
      >
        Complete Set →
      </button>
    </div>
  );
}

// ── Rep Counter ──────────────────────────────────────────────────────────────
function RepCounter({ target, onComplete }: { target: number; onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const pipCount = Math.min(target, 20);
  const canComplete = count >= target;

  const increment = () => setCount((c) => Math.min(c + 1, target + 10));
  const decrement = () => setCount((c) => Math.max(c - 1, 0));

  const pct = Math.min((count / target) * 100, 100);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs uppercase tracking-widest text-[#8891B8]">REPS</p>

      {/* Big number */}
      <div className="flex items-center gap-6">
        <button
          onClick={decrement}
          className="w-14 h-14 rounded-full bg-white border border-[#DDE2F5] flex items-center justify-center text-2xl font-black text-[#1A2563] shadow-sm active:scale-95 transition-transform"
        >
          −
        </button>

        <button onClick={increment} className="flex items-baseline gap-1 active:scale-95 transition-transform">
          <span className="text-7xl font-black text-[#1A2563]">{count}</span>
          <span className="text-xl text-[#8891B8]">/{target}</span>
        </button>

        <button
          onClick={increment}
          className="w-14 h-14 rounded-full bg-[#1A2563] text-white flex items-center justify-center text-2xl font-black active:scale-95 transition-transform"
        >
          +
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2.5 bg-[#ECEEF8] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#F5B731] rounded-full transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Pips */}
      <div className="flex gap-1.5 flex-wrap justify-center px-2">
        {Array.from({ length: pipCount }, (_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
              i < count ? 'bg-[#F5B731]' : 'bg-[#DDE2F5]'
            }`}
          />
        ))}
      </div>

      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full rounded-full py-4 font-black text-base uppercase tracking-wide transition-opacity ${
          canComplete ? 'bg-[#F5B731] text-[#1A2563] opacity-100' : 'bg-[#F5B731] text-[#1A2563] opacity-30 cursor-not-allowed'
        }`}
      >
        Complete Set →
      </button>
    </div>
  );
}

// ── Main Exercise Page ───────────────────────────────────────────────────────
function ExerciseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const day = searchParams.get('day') ?? '1';
  const idx = parseInt(searchParams.get('idx') ?? '0', 10);

  const dayNum = parseInt(day, 10);
  const workout = getWorkoutForDay(dayNum);
  const exercise = workout.exercises[idx];
  const total = workout.exercises.length;

  const [showRest, setShowRest] = useState(false);

  const handleComplete = () => {
    if (idx < total - 1) {
      setShowRest(true);
    } else {
      router.push(`/complete?day=${day}`);
    }
  };

  const handleRestDone = () => {
    setShowRest(false);
    router.push(`/exercise?day=${day}&idx=${idx + 1}`);
  };

  if (!exercise) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#ECEEF8]">
        <p className="text-[#8891B8]">Exercise not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#ECEEF8]">
      {/* ── Top bar ─────────────────────────────────────────────── */}
      <div className="px-6 pt-14 pb-4 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-white border border-[#DDE2F5] flex items-center justify-center text-[#1A2563] shadow-sm"
          aria-label="Back"
        >
          ←
        </button>

        <p className="text-xs text-[#8891B8] uppercase tracking-widest font-bold">
          {idx + 1} / {total}
        </p>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5">
          {workout.exercises.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all duration-300 ${
                i === idx ? 'w-5 h-2 bg-[#1A2563]' : i < idx ? 'w-2 h-2 bg-[#F5B731]' : 'w-2 h-2 bg-[#DDE2F5]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Image card ──────────────────────────────────────────── */}
      <div className="px-6 mb-3">
        <motion.div
          key={exercise.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="bg-[#E8EAF7] rounded-3xl overflow-hidden shadow-sm border border-[#DDE2F5]"
        >
          <div className="flex items-center justify-center">
            <ExerciseAnim animKey={exercise.animationKey} size={280} />
          </div>
        </motion.div>
      </div>

      {/* ── Title card ──────────────────────────────────────────── */}
      <div className="px-6 mb-3">
        <motion.div
          key={`title-${exercise.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.3 }}
          className="bg-white rounded-3xl px-5 py-4 shadow-sm border border-[#DDE2F5]"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="font-black text-[#1A2563] text-xl leading-tight">{exercise.name}</p>
            <span className="bg-[#F5B731] text-[#1A2563] text-sm font-black px-4 py-1.5 rounded-full flex-shrink-0 ml-3">
              {exercise.reps} {exercise.unit}
            </span>
          </div>
          <p className="text-sm text-[#8891B8] leading-relaxed mb-3">{exercise.description}</p>
          {/* Progress bar */}
          <div className="flex items-center gap-2">
            <p className="text-[10px] uppercase tracking-widest text-[#8891B8] font-bold flex-shrink-0">Progress</p>
            <div className="flex-1 h-2 bg-[#ECEEF8] rounded-full overflow-hidden">
              <div className="h-full bg-[#F5B731] rounded-full transition-all" style={{ width: `${(idx / total) * 100}%` }} />
            </div>
            <p className="text-[10px] text-[#8891B8] font-bold flex-shrink-0">{idx}/{total}</p>
          </div>
        </motion.div>
      </div>

      {/* ── Controls card ───────────────────────────────────────── */}
      <div className="flex-1 px-6 pb-10">
        <motion.div
          key={`detail-${exercise.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="bg-white rounded-3xl p-5 border border-[#DDE2F5] shadow-sm"
        >
          <div className="bg-[#ECEEF8] rounded-2xl p-4 mb-5">
            <p className="text-xs font-bold text-[#F5B731] uppercase tracking-wide mb-1">Tip</p>
            <p className="text-sm text-[#1A2563]">{exercise.tip}</p>
          </div>

          {exercise.type === 'hold' ? (
            <HoldTimer target={exercise.reps} onComplete={handleComplete} />
          ) : (
            <RepCounter target={exercise.reps} onComplete={handleComplete} />
          )}
        </motion.div>
      </div>

      {/* ── Rest overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {showRest && <RestOverlay onDone={handleRestDone} />}
      </AnimatePresence>
    </div>
  );
}

export default function ExercisePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#ECEEF8] flex items-center justify-center">
          <p className="text-[#8891B8] text-sm">Loading…</p>
        </div>
      }
    >
      <ExerciseContent />
    </Suspense>
  );
}

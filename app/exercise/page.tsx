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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D1B3E]/95 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="text-6xl font-black text-white font-display">REST</p>
        <p className="text-8xl font-black text-[#3B5BDB] font-display leading-none">{count}</p>
        <p className="text-sm text-white/50 font-sans">seconds</p>
        <button
          onClick={onDone}
          className="mt-4 px-8 py-3 rounded-full text-white/60 text-sm font-sans tracking-wide"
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
      <p className="text-xs uppercase tracking-widest text-[#8A90A2] font-sans">Hold Timer</p>

      {/* Arc ring */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#E5E0D8" strokeWidth="6" />
          <circle
            cx="50" cy="50" r="44" fill="none"
            stroke="#3B5BDB" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - pct / 100)}
            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
          />
        </svg>
        <span className="text-7xl font-black text-[#0D1B3E] font-display relative z-10">{remaining}</span>
      </div>

      {/* Start/Pause */}
      <button
        onClick={() => setRunning((r) => !r)}
        className="w-full bg-[#0D1B3E] text-white rounded-2xl py-3 font-bold text-sm tracking-wide"
      >
        {!running && remaining === target ? 'Start' : running ? 'Pause' : 'Resume'}
      </button>

      {/* Complete */}
      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full rounded-2xl py-4 font-bold text-base tracking-wide transition-opacity ${
          canComplete ? 'bg-[#0D1B3E] text-white opacity-100' : 'bg-[#0D1B3E] text-white opacity-40 cursor-not-allowed'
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

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs uppercase tracking-widest text-[#8A90A2] font-sans">REPS</p>

      {/* Counter row */}
      <div className="flex items-center gap-6">
        <button
          onClick={decrement}
          className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-2xl font-bold text-[#0D1B3E] shadow-sm active:scale-95 transition-transform"
        >
          −
        </button>

        <button onClick={increment} className="flex items-baseline gap-1 active:scale-95 transition-transform">
          <span className="text-7xl font-black text-[#0D1B3E] font-display">{count}</span>
          <span className="text-xl text-[#8A90A2] font-sans">/{target}</span>
        </button>

        <button
          onClick={increment}
          className="w-14 h-14 rounded-full bg-[#0D1B3E] text-white flex items-center justify-center text-2xl font-bold active:scale-95 transition-transform"
        >
          +
        </button>
      </div>

      {/* Pips */}
      <div className="flex gap-1 flex-wrap justify-center px-4 mt-1">
        {Array.from({ length: pipCount }, (_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
              i < count ? 'bg-[#0D1B3E]' : 'bg-[#E5E0D8]'
            }`}
          />
        ))}
      </div>

      {/* Complete */}
      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full rounded-2xl py-4 font-bold text-base tracking-wide transition-opacity ${
          canComplete ? 'bg-[#0D1B3E] text-white opacity-100' : 'bg-[#0D1B3E] text-white opacity-40 cursor-not-allowed'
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
      <div className="flex items-center justify-center min-h-screen bg-[#0D1B3E]">
        <p className="text-[#8A90A2]">Exercise not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6]">
      {/* ── Dark top section (~55% height) ─────────────────────── */}
      <div className="bg-[#0D1B3E] relative flex flex-col" style={{ minHeight: '55vh' }}>
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute top-14 left-5 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white text-lg z-10"
          aria-label="Back"
        >
          ←
        </button>

        {/* Exercise counter top-center */}
        <p className="absolute top-14 left-1/2 -translate-x-1/2 text-xs text-white/60 uppercase tracking-widest font-sans whitespace-nowrap">
          EXERCISE {idx + 1} OF {total}
        </p>

        {/* Progress dots top-right */}
        <div className="absolute top-14 right-5 flex items-center gap-1.5">
          {workout.exercises.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all duration-300 ${
                i === idx
                  ? 'w-6 h-2 bg-white'
                  : i < idx
                  ? 'w-2 h-2 bg-white'
                  : 'w-2 h-2 bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Large animation centered */}
        <div className="flex-1 flex items-center justify-center pt-24 pb-8">
          <motion.div
            key={exercise.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="bg-[#F5F0E6] rounded-3xl p-6 shadow-lg"
          >
            <ExerciseAnim animKey={exercise.animationKey} size={240} />
          </motion.div>
        </div>

        {/* Exercise name overlaid at bottom of dark section */}
        <div className="px-6 pb-6">
          <motion.h2
            key={`title-${exercise.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="text-3xl font-black text-white font-display uppercase leading-tight"
          >
            {exercise.name}
          </motion.h2>
        </div>
      </div>

      {/* ── Light bottom card ────────────────────────────────────── */}
      <div className="bg-[#F5F0E6] rounded-t-3xl -mt-4 flex-1 px-6 pt-6 pb-10">
        <motion.div
          key={`detail-${exercise.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          {/* Description */}
          <p className="text-sm text-[#8A90A2] leading-relaxed mb-4 font-sans">
            {exercise.description}
          </p>

          {/* Tip box */}
          <div className="bg-white rounded-2xl p-4 mb-6">
            <p className="text-xs font-bold text-[#E63946] mb-1 font-sans">TIP</p>
            <p className="text-sm text-[#0D1B3E] font-sans">{exercise.tip}</p>
          </div>

          {/* Rep counter or Hold timer */}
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
        <div className="min-h-screen bg-[#0D1B3E] flex items-center justify-center">
          <p className="text-[#8A90A2] font-sans text-sm">Loading…</p>
        </div>
      }
    >
      <ExerciseContent />
    </Suspense>
  );
}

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
    if (count <= 0) {
      onDone();
      return;
    }
    const t = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, onDone]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A1A1A]/90"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="flex flex-col items-center gap-6"
      >
        <p className="text-[#888] text-sm uppercase tracking-widest font-sans">Rest</p>
        <p className="text-white text-8xl font-black">{count}</p>
        <p className="text-[#888] text-sm font-sans">seconds</p>
        <button
          onClick={onDone}
          className="mt-4 px-8 py-3 rounded-full border border-white/30 text-white text-sm font-sans tracking-wide"
        >
          Skip →
        </button>
      </motion.div>
    </motion.div>
  );
}

// ── Hold Timer ───────────────────────────────────────────────────────────────
function HoldTimer({
  target,
  onComplete,
}: {
  target: number;
  onComplete: () => void;
}) {
  const [remaining, setRemaining] = useState(target);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) {
      setRunning(false);
      setFinished(true);
      return;
    }
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(intervalRef.current!);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current!);
  }, [running, remaining]);

  const pct = ((target - remaining) / target) * 100;
  const halfDone = target - remaining >= target * 0.5;
  const canComplete = finished || halfDone;

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Timer display */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Background track */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke="#D4CAC0"
            strokeWidth="6"
          />
          <circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke="#4A6CF7"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 44}`}
            strokeDashoffset={`${2 * Math.PI * 44 * (1 - pct / 100)}`}
            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
          />
        </svg>
        <span className="text-6xl font-black relative z-10">{remaining}</span>
      </div>

      {/* Start / Pause */}
      <button
        onClick={() => setRunning((r) => !r)}
        className="w-full bg-[#1A1A1A] text-white rounded-2xl py-3 font-bold text-sm tracking-wide"
      >
        {!running && remaining === target ? 'Start' : running ? 'Pause' : 'Resume'}
      </button>

      {/* Complete button */}
      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full rounded-2xl py-4 font-bold text-base tracking-wide transition-opacity ${
          canComplete
            ? 'bg-[#4A6CF7] text-white opacity-100'
            : 'bg-[#4A6CF7] text-white opacity-40 cursor-not-allowed'
        }`}
      >
        Complete Set →
      </button>
    </div>
  );
}

// ── Rep Counter ──────────────────────────────────────────────────────────────
function RepCounter({
  target,
  onComplete,
}: {
  target: number;
  onComplete: () => void;
}) {
  const [count, setCount] = useState(0);
  const pipCount = Math.min(target, 20);
  const canComplete = count >= target;

  const increment = () => setCount((c) => Math.min(c + 1, target + 10));
  const decrement = () => setCount((c) => Math.max(c - 1, 0));

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Counter */}
      <div className="flex items-center gap-6">
        <button
          onClick={decrement}
          className="w-14 h-14 rounded-full bg-[#E5DDD4] flex items-center justify-center text-2xl font-bold active:scale-95 transition-transform"
        >
          −
        </button>

        <button onClick={increment} className="flex items-baseline gap-1 active:scale-95 transition-transform">
          <span className="text-6xl font-black">{count}</span>
          <span className="text-xl text-[#888] font-sans">/ {target}</span>
        </button>

        <button
          onClick={increment}
          className="w-14 h-14 rounded-full bg-[#4A6CF7] text-white flex items-center justify-center text-2xl font-bold active:scale-95 transition-transform"
        >
          +
        </button>
      </div>

      {/* Pips */}
      <div className="flex gap-1.5 flex-wrap justify-center px-4">
        {Array.from({ length: pipCount }, (_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
              i < count ? 'bg-[#4A6CF7]' : 'bg-[#D4CAC0]'
            }`}
          />
        ))}
      </div>

      {/* Complete */}
      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full rounded-2xl py-4 font-bold text-base tracking-wide transition-opacity ${
          canComplete
            ? 'bg-[#4A6CF7] text-white opacity-100'
            : 'bg-[#4A6CF7] text-white opacity-40 cursor-not-allowed'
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
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-[#888]">Exercise not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0EBE3] flex flex-col">
      {/* ── Progress dots + back ─────────────────────────────── */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-[#E5DDD4] flex items-center justify-center text-lg flex-shrink-0"
          aria-label="Back"
        >
          ←
        </button>

        <div className="flex items-center gap-2 flex-1 justify-center px-4">
          {workout.exercises.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all duration-300 ${
                i === idx
                  ? 'w-8 h-2.5 bg-[#4A6CF7]'
                  : i < idx
                  ? 'w-2.5 h-2.5 bg-[#1A1A1A]'
                  : 'w-2.5 h-2.5 bg-[#D4CAC0]'
              }`}
            />
          ))}
        </div>

        <p className="text-[11px] text-[#888] font-sans flex-shrink-0">
          {idx + 1} of {total}
        </p>
      </div>

      {/* ── Animation box ───────────────────────────────────── */}
      <motion.div
        key={exercise.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="mx-6 bg-[#E5DDD4] rounded-3xl flex items-center justify-center overflow-hidden"
        style={{ aspectRatio: '4/3' }}
      >
        <ExerciseAnim animKey={exercise.animationKey} size={220} />
      </motion.div>

      {/* ── Exercise name + description ──────────────────────── */}
      <motion.div
        key={`text-${exercise.id}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        <h2 className="text-3xl font-bold mt-5 mx-6">{exercise.name}</h2>
        <p className="text-sm text-[#888] mx-6 mt-2 leading-relaxed font-sans">
          {exercise.description}
        </p>

        {/* Tip box */}
        <div className="mx-6 mt-3 bg-[#E5DDD4] rounded-xl p-3 flex gap-2">
          <span>💡</span>
          <p className="text-sm italic text-[#555] leading-relaxed font-sans">{exercise.tip}</p>
        </div>
      </motion.div>

      {/* ── Rep counter or Hold timer ────────────────────────── */}
      <div className="mx-6 mt-6 mb-10">
        {exercise.type === 'hold' ? (
          <HoldTimer target={exercise.reps} onComplete={handleComplete} />
        ) : (
          <RepCounter target={exercise.reps} onComplete={handleComplete} />
        )}
      </div>

      {/* ── Rest overlay ────────────────────────────────────── */}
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
        <div className="min-h-screen bg-[#F0EBE3] flex items-center justify-center">
          <p className="text-[#888] font-sans text-sm">Loading…</p>
        </div>
      }
    >
      <ExerciseContent />
    </Suspense>
  );
}

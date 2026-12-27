const KEY = 'calisthenics_progress';

export interface ProgressData {
  completedDays: number[]; // workout numbers that are done
  totalRepsLifetime: number;
}

export function loadProgress(): ProgressData {
  if (typeof window === 'undefined') return { completedDays: [], totalRepsLifetime: 0 };
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { completedDays: [], totalRepsLifetime: 0 };
  } catch {
    return { completedDays: [], totalRepsLifetime: 0 };
  }
}

export function saveProgress(data: ProgressData) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function markDayComplete(workoutNumber: number, reps: number) {
  const data = loadProgress();
  if (!data.completedDays.includes(workoutNumber)) {
    data.completedDays.push(workoutNumber);
  }
  data.totalRepsLifetime += reps;
  saveProgress(data);
}

export function resetProgress() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}

export function getCurrentWorkoutNumber(): number {
  const data = loadProgress();
  if (data.completedDays.length === 0) return 1;
  return Math.max(...data.completedDays) + 1;
}

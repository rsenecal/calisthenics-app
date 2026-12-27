export type ExerciseType = 'reps' | 'hold';

export interface Exercise {
  id: string;
  name: string;
  baseReps: number;
  type: ExerciseType;
  unit: string; // 'reps' | 'sec'
  animationKey: string;
  description: string;
  tip: string;
}

export interface DayWorkout {
  dayInWeek: number; // 1–7
  theme: string;
  exercises: string[]; // exercise ids
}

/** All exercises in the program */
export const EXERCISES: Record<string, Exercise> = {
  // ── Bodyweight push ─────────────────────────────────────────────
  pushups: {
    id: 'pushups', name: 'Push-ups', baseReps: 15, type: 'reps', unit: 'reps',
    animationKey: 'pushup',
    description: 'Standard push-up — chest to floor, arms full extension.',
    tip: 'Keep your core tight and body in a straight line.',
  },
  wide_pushups: {
    id: 'wide_pushups', name: 'Wide Push-ups', baseReps: 15, type: 'reps', unit: 'reps',
    animationKey: 'pushup',
    description: 'Hands wider than shoulders — targets chest.',
    tip: 'Elbows flare outward at 45°.',
  },
  diamond_pushups: {
    id: 'diamond_pushups', name: 'Diamond Push-ups', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'pushup',
    description: 'Hands form a diamond under your chest.',
    tip: 'Keep elbows tucked close to your sides.',
  },
  pike_pushups: {
    id: 'pike_pushups', name: 'Pike Push-ups', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'pike_pushup',
    description: 'Hips high in an inverted V — targets shoulders.',
    tip: 'Lower forehead toward the floor between your hands.',
  },
  tiger_pushups: {
    id: 'tiger_pushups', name: 'Tiger Push-ups', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'pushup',
    description: 'Shaolin: descend with a forward scoop through the floor.',
    tip: 'Draw an arc with your chest on the way up.',
  },
  burpees: {
    id: 'burpees', name: 'Burpees', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'burpee',
    description: 'Squat → plank → push-up → jump.',
    tip: 'Explode upward and clap overhead at the top.',
  },

  // ── Bodyweight lower ─────────────────────────────────────────────
  squats: {
    id: 'squats', name: 'Squats', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'squat',
    description: 'Feet shoulder-width, thighs parallel to floor.',
    tip: 'Drive through your heels to stand.',
  },
  jump_squats: {
    id: 'jump_squats', name: 'Jump Squats', baseReps: 15, type: 'reps', unit: 'reps',
    animationKey: 'jump_squat',
    description: 'Squat then explode upward into a jump.',
    tip: 'Land softly, absorbing impact through your knees.',
  },
  lunges: {
    id: 'lunges', name: 'Lunges', baseReps: 16, type: 'reps', unit: 'reps',
    animationKey: 'lunge',
    description: 'Step forward — back knee just above the floor.',
    tip: 'Keep your front knee behind your toes.',
  },
  calf_raises: {
    id: 'calf_raises', name: 'Calf Raises', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'calf_raise',
    description: 'Rise fully onto toes, lower slowly.',
    tip: 'Pause at the top for maximum contraction.',
  },

  // ── Cardio / full body ───────────────────────────────────────────
  jumping_jacks: {
    id: 'jumping_jacks', name: 'Jumping Jacks', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'jumping_jack',
    description: 'Jump feet wide while arms arc overhead.',
    tip: 'Stay light on your feet — land on the balls of your feet.',
  },
  mountain_climbers: {
    id: 'mountain_climbers', name: 'Mountain Climbers', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'mountain_climber',
    description: 'Drive alternating knees to chest in plank.',
    tip: 'Keep hips level — don\'t pike up.',
  },
  high_knees: {
    id: 'high_knees', name: 'High Knees', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'high_knees',
    description: 'Run in place, driving knees above hip height.',
    tip: 'Pump arms in opposition to your legs.',
  },

  // ── Core ─────────────────────────────────────────────────────────
  leg_raises: {
    id: 'leg_raises', name: 'Leg Raises', baseReps: 15, type: 'reps', unit: 'reps',
    animationKey: 'leg_raise',
    description: 'Lie flat — raise legs to vertical, lower slowly.',
    tip: 'Press your lower back into the floor throughout.',
  },
  bicycle_crunches: {
    id: 'bicycle_crunches', name: 'Bicycle Crunches', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'bicycle',
    description: 'Opposite elbow meets opposite knee in a cycle.',
    tip: 'Fully extend the leg and rotate the torso each rep.',
  },

  // ── Shaolin ──────────────────────────────────────────────────────
  horse_stance: {
    id: 'horse_stance', name: 'Horse Stance (Ma Bu)', baseReps: 45, type: 'hold', unit: 'sec',
    animationKey: 'horse_stance',
    description: 'Wide squat, thighs parallel, hold steady.',
    tip: 'Breathe deeply — focus the mind.',
  },
  frog_jumps: {
    id: 'frog_jumps', name: 'Frog Jumps', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'frog_jump',
    description: 'Deep squat, hands to floor, explosive jump.',
    tip: 'Land in deep squat — control the descent.',
  },
  front_kicks: {
    id: 'front_kicks', name: 'Front Kicks', baseReps: 20, type: 'reps', unit: 'reps',
    animationKey: 'front_kick',
    description: '10 kicks each leg — chamber then snap out.',
    tip: 'Flex your foot and drive the heel forward.',
  },
  crane_stance: {
    id: 'crane_stance', name: 'Crane Stance', baseReps: 20, type: 'hold', unit: 'sec',
    animationKey: 'crane_stance',
    description: 'Balance on one leg, arms wide — 10 sec each side.',
    tip: 'Fix your gaze on a still point ahead.',
  },
  dragon_stance: {
    id: 'dragon_stance', name: 'Dragon Stance', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'dragon_stance',
    description: 'Deep side lunge — shift weight side to side.',
    tip: 'Keep the bent knee over the foot, hips low.',
  },
  iron_bridge: {
    id: 'iron_bridge', name: 'Iron Bridge', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'iron_bridge',
    description: 'Back arch bridge — Shaolin spine conditioning.',
    tip: 'Open chest fully and push hips toward sky.',
  },

  // ── Yoga ─────────────────────────────────────────────────────────
  plank: {
    id: 'plank', name: 'Plank', baseReps: 30, type: 'hold', unit: 'sec',
    animationKey: 'plank',
    description: 'High plank — body perfectly rigid.',
    tip: 'Squeeze glutes and quads. Don\'t sag or pike.',
  },
  side_plank: {
    id: 'side_plank', name: 'Side Plank', baseReps: 20, type: 'hold', unit: 'sec',
    animationKey: 'side_plank',
    description: 'Balance on one hand and foot — 10 sec each side.',
    tip: 'Stack feet and drive hip toward ceiling.',
  },
  dolphin_pose: {
    id: 'dolphin_pose', name: 'Dolphin Pose', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'dolphin',
    description: 'Forearm plank → push hips to inverted V.',
    tip: 'Lengthen spine and press forearms firmly.',
  },
  boat_pose: {
    id: 'boat_pose', name: 'Boat Pose', baseReps: 12, type: 'reps', unit: 'reps',
    animationKey: 'boat_pose',
    description: 'Seated V-shape — legs and torso at 45°.',
    tip: 'Extend arms forward for balance. Breathe.',
  },
  crow_pose: {
    id: 'crow_pose', name: 'Crow Pose (Bakasana)', baseReps: 10, type: 'hold', unit: 'sec',
    animationKey: 'crow_pose',
    description: 'Knees rest on triceps — balance on hands.',
    tip: 'Lean forward slowly until feet lift naturally.',
  },
  warrior_iii: {
    id: 'warrior_iii', name: 'Warrior III', baseReps: 20, type: 'hold', unit: 'sec',
    animationKey: 'warrior_iii',
    description: 'One-leg balance, body horizontal, arms forward — 10 sec each.',
    tip: 'Flex the lifted foot and engage the glute.',
  },
  pincha: {
    id: 'pincha', name: 'Pincha (Forearm Stand)', baseReps: 15, type: 'hold', unit: 'sec',
    animationKey: 'pincha',
    description: 'Wall-assisted forearm stand — full inversion.',
    tip: 'Press forearms actively, spread fingers wide.',
  },
  wheel_pose: {
    id: 'wheel_pose', name: 'Wheel Pose (Urdhva Dhanurasana)', baseReps: 10, type: 'reps', unit: 'reps',
    animationKey: 'wheel_pose',
    description: 'Full back-bend bridge — push up from the floor.',
    tip: 'Open shoulders and press the chest up.',
  },
};

/** 7-day rotating program */
export const WEEK_PLAN: DayWorkout[] = [
  {
    dayInWeek: 1,
    theme: 'Foundation',
    exercises: ['pushups', 'squats', 'mountain_climbers', 'jumping_jacks'],
  },
  {
    dayInWeek: 2,
    theme: 'Shaolin Strength',
    exercises: ['horse_stance', 'tiger_pushups', 'frog_jumps', 'front_kicks'],
  },
  {
    dayInWeek: 3,
    theme: 'Yoga Power',
    exercises: ['plank', 'dolphin_pose', 'boat_pose', 'crow_pose'],
  },
  {
    dayInWeek: 4,
    theme: 'Lower Body',
    exercises: ['jump_squats', 'lunges', 'calf_raises', 'warrior_iii'],
  },
  {
    dayInWeek: 5,
    theme: 'Core + Inversions',
    exercises: ['leg_raises', 'bicycle_crunches', 'side_plank', 'pincha'],
  },
  {
    dayInWeek: 6,
    theme: 'Push Focus',
    exercises: ['wide_pushups', 'diamond_pushups', 'pike_pushups', 'burpees'],
  },
  {
    dayInWeek: 7,
    theme: 'Mobility & Balance',
    exercises: ['crane_stance', 'wheel_pose', 'dragon_stance', 'iron_bridge'],
  },
];

/** Scale reps/hold time by cycle (every 4 weeks). */
export function scaledReps(exercise: Exercise, totalCompleted: number): number {
  const cycle = Math.floor(totalCompleted / 28); // 0-indexed
  const scale = 1 + cycle * 0.2; // +20% each cycle
  return Math.round(exercise.baseReps * scale);
}

/** Given a 1-indexed workout number (1–∞), return the DayWorkout + scaled exercises. */
export function getWorkoutForDay(workoutNumber: number) {
  const dayInWeek = ((workoutNumber - 1) % 7) + 1;
  const plan = WEEK_PLAN.find((d) => d.dayInWeek === dayInWeek)!;
  const totalCompleted = workoutNumber - 1;
  return {
    ...plan,
    workoutNumber,
    exercises: plan.exercises.map((id) => ({
      ...EXERCISES[id],
      reps: scaledReps(EXERCISES[id], totalCompleted),
    })),
  };
}

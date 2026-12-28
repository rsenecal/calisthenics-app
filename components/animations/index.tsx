'use client';

import { useState, useEffect } from 'react';

// Real human exercise demonstration images from free-exercise-db
// Each exercise has 2 frames (0.jpg + 1.jpg) alternated for motion effect
const BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

const EXERCISE_IMAGES: Record<string, [string, string]> = {
  pushup:           [`${BASE}/Pushups/0.jpg`,                                        `${BASE}/Pushups/1.jpg`],
  squat:            [`${BASE}/Bodyweight_Squat/0.jpg`,                               `${BASE}/Bodyweight_Squat/1.jpg`],
  jump_squat:       [`${BASE}/Freehand_Jump_Squat/0.jpg`,                            `${BASE}/Freehand_Jump_Squat/1.jpg`],
  lunge:            [`${BASE}/Bodyweight_Walking_Lunge/0.jpg`,                       `${BASE}/Bodyweight_Walking_Lunge/1.jpg`],
  plank:            [`${BASE}/Plank/0.jpg`,                                          `${BASE}/Plank/1.jpg`],
  side_plank:       [`${BASE}/Side_Bridge/0.jpg`,                                    `${BASE}/Side_Bridge/1.jpg`],
  dolphin:          [`${BASE}/Inchworm/0.jpg`,                                       `${BASE}/Inchworm/1.jpg`],
  horse_stance:     [`${BASE}/Sit_Squats/0.jpg`,                                     `${BASE}/Sit_Squats/1.jpg`],
  frog_jump:        [`${BASE}/Frog_Hops/0.jpg`,                                      `${BASE}/Frog_Hops/1.jpg`],
  front_kick:       [`${BASE}/Front_Leg_Raises/0.jpg`,                               `${BASE}/Front_Leg_Raises/1.jpg`],
  crane_stance:     [`${BASE}/Single_Leg_Butt_Kick/0.jpg`,                           `${BASE}/Single_Leg_Butt_Kick/1.jpg`],
  dragon_stance:    [`${BASE}/Groiners/0.jpg`,                                       `${BASE}/Groiners/1.jpg`],
  iron_bridge:      [`${BASE}/Butt_Lift_Bridge/0.jpg`,                               `${BASE}/Butt_Lift_Bridge/1.jpg`],
  boat_pose:        [`${BASE}/Jackknife_Sit-Up/0.jpg`,                               `${BASE}/Jackknife_Sit-Up/1.jpg`],
  crow_pose:        [`${BASE}/Plyo_Push-up/0.jpg`,                                   `${BASE}/Plyo_Push-up/1.jpg`],
  warrior_iii:      [`${BASE}/Single_Leg_Glute_Bridge/0.jpg`,                        `${BASE}/Single_Leg_Glute_Bridge/1.jpg`],
  leg_raise:        [`${BASE}/Flat_Bench_Lying_Leg_Raise/0.jpg`,                     `${BASE}/Flat_Bench_Lying_Leg_Raise/1.jpg`],
  bicycle:          [`${BASE}/Air_Bike/0.jpg`,                                       `${BASE}/Air_Bike/1.jpg`],
  pincha:           [`${BASE}/Handstand_Push-Ups/0.jpg`,                             `${BASE}/Handstand_Push-Ups/1.jpg`],
  wheel_pose:       [`${BASE}/Hyperextensions_With_No_Hyperextension_Bench/0.jpg`,   `${BASE}/Hyperextensions_With_No_Hyperextension_Bench/1.jpg`],
  mountain_climber: [`${BASE}/Mountain_Climbers/0.jpg`,                              `${BASE}/Mountain_Climbers/1.jpg`],
  jumping_jack:     [`${BASE}/Star_Jump/0.jpg`,                                      `${BASE}/Star_Jump/1.jpg`],
  calf_raise:       [`${BASE}/Standing_Soleus_And_Achilles_Stretch/0.jpg`,           `${BASE}/Standing_Soleus_And_Achilles_Stretch/1.jpg`],
  pike_pushup:      [`${BASE}/Decline_Push-Up/0.jpg`,                                `${BASE}/Decline_Push-Up/1.jpg`],
  burpee:           [`${BASE}/Rocket_Jump/0.jpg`,                                    `${BASE}/Rocket_Jump/1.jpg`],
};

interface ExerciseAnimProps {
  animKey: string;
  size?: number;
}

export default function ExerciseAnim({ animKey, size = 200 }: ExerciseAnimProps) {
  const [frame, setFrame] = useState(0);
  const frames = EXERCISE_IMAGES[animKey];

  useEffect(() => {
    if (!frames) return;
    const id = setInterval(() => setFrame(f => f === 0 ? 1 : 0), 600);
    return () => clearInterval(id);
  }, [frames]);

  if (!frames) return <div style={{ width: size, height: size }} />;

  return (
    <div style={{ width: size, height: size, position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
      {/* Preload both frames */}
      {frames.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: frame === i ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        />
      ))}
    </div>
  );
}

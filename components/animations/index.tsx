import PushUpAnim from './PushUp';
import SquatAnim from './Squat';
import JumpSquatAnim from './JumpSquat';
import LungeAnim from './Lunge';
import PlankAnim from './Plank';
import SidePlankAnim from './SidePlank';
import DolphinPoseAnim from './DolphinPose';
import HorseStanceAnim from './HorseStance';
import FrogJumpAnim from './FrogJump';
import FrontKickAnim from './FrontKick';
import CraneStanceAnim from './CraneStance';
import DragonStanceAnim from './DragonStance';
import IronBridgeAnim from './IronBridge';
import BoatPoseAnim from './BoatPose';
import CrowPoseAnim from './CrowPose';
import WarriorIIIAnim from './WarriorIII';
import LegRaiseAnim from './LegRaise';
import BicycleCrunchAnim from './BicycleCrunch';
import PinchaAnim from './Pincha';
import WheelPoseAnim from './WheelPose';
import MountainClimberAnim from './MountainClimber';
import JumpingJackAnim from './JumpingJack';
import CalfRaiseAnim from './CalfRaise';
import PikePushUpAnim from './PikePushUp';
import BurpeeAnim from './Burpee';
import LottieAnim from './LottieAnim';

export type AnimKey =
  | 'pushup' | 'squat' | 'jump_squat' | 'lunge' | 'plank' | 'side_plank'
  | 'dolphin' | 'horse_stance' | 'frog_jump' | 'front_kick' | 'crane_stance'
  | 'dragon_stance' | 'iron_bridge' | 'boat_pose' | 'crow_pose' | 'warrior_iii'
  | 'leg_raise' | 'bicycle' | 'pincha' | 'wheel_pose' | 'mountain_climber'
  | 'jumping_jack' | 'calf_raise' | 'pike_pushup' | 'burpee';

// Drop a Lottie JSON into /public/lottie/ and add the filename here.
// Any key with a lottie file will use the Lottie player; others fall back to SVG.
const LOTTIE_FILES: Partial<Record<AnimKey, string>> = {
  // Example — add entries as you download Lottie files:
  // pushup: 'pushup.json',
  // squat: 'squat.json',
};

const ANIM_MAP: Record<AnimKey, React.ComponentType<{ size?: number }>> = {
  pushup: PushUpAnim,
  squat: SquatAnim,
  jump_squat: JumpSquatAnim,
  lunge: LungeAnim,
  plank: PlankAnim,
  side_plank: SidePlankAnim,
  dolphin: DolphinPoseAnim,
  horse_stance: HorseStanceAnim,
  frog_jump: FrogJumpAnim,
  front_kick: FrontKickAnim,
  crane_stance: CraneStanceAnim,
  dragon_stance: DragonStanceAnim,
  iron_bridge: IronBridgeAnim,
  boat_pose: BoatPoseAnim,
  crow_pose: CrowPoseAnim,
  warrior_iii: WarriorIIIAnim,
  leg_raise: LegRaiseAnim,
  bicycle: BicycleCrunchAnim,
  pincha: PinchaAnim,
  wheel_pose: WheelPoseAnim,
  mountain_climber: MountainClimberAnim,
  jumping_jack: JumpingJackAnim,
  calf_raise: CalfRaiseAnim,
  pike_pushup: PikePushUpAnim,
  burpee: BurpeeAnim,
};

interface ExerciseAnimProps {
  animKey: string;
  size?: number;
}

export default function ExerciseAnim({ animKey, size = 200 }: ExerciseAnimProps) {
  const key = animKey as AnimKey;
  const lottieFile = LOTTIE_FILES[key];

  if (lottieFile) {
    return <LottieAnim src={lottieFile} size={size} />;
  }

  const Anim = ANIM_MAP[key];
  if (!Anim) return null;
  return <Anim size={size} />;
}

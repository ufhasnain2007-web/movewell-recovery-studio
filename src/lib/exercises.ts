export type Pt = { x: number; y: number };

export type Exercise = {
  id: string;
  name: string;
  description: string;
  targetReps: number;
  // landmark indices [a, b(vertex), c] for left and right side
  joints: { left: [number, number, number]; right: [number, number, number] };
  jointLabel: string;
  restAngle: number; // angle when relaxed
  targetAngle: number; // angle to reach for a good rep
  direction: "decrease" | "increase"; // how angle moves during the effort
  tips: { tooLittle: string; good: string };
};

export const EXERCISES: Exercise[] = [
  {
    id: "curl",
    name: "Bicep Curl",
    description: "Stand side-on, keep your elbow by your side and curl your hand to your shoulder.",
    targetReps: 10,
    joints: { left: [11, 13, 15], right: [12, 14, 16] },
    jointLabel: "Elbow",
    restAngle: 150,
    targetAngle: 50,
    direction: "decrease",
    tips: { tooLittle: "Curl higher — bring your hand closer to your shoulder.", good: "Great curl! Lower slowly." },
  },
  {
    id: "squat",
    name: "Bodyweight Squat",
    description: "Stand side-on to the camera, feet hip-width, and bend your knees as if sitting back.",
    targetReps: 10,
    joints: { left: [23, 25, 27], right: [24, 26, 28] },
    jointLabel: "Knee",
    restAngle: 160,
    targetAngle: 100,
    direction: "decrease",
    tips: { tooLittle: "Go a little deeper — aim for thighs near parallel.", good: "Nice depth! Push up through your heels." },
  },
  {
    id: "raise",
    name: "Shoulder Raise",
    description: "Face the camera and lift your straight arm out to the side up to shoulder height or above.",
    targetReps: 10,
    joints: { left: [23, 11, 13], right: [24, 12, 14] },
    jointLabel: "Shoulder",
    restAngle: 30,
    targetAngle: 85,
    direction: "increase",
    tips: { tooLittle: "Lift your arm higher, up to shoulder level.", good: "Perfect height! Lower with control." },
  },
];

export function angleAt(a: Pt, b: Pt, c: Pt): number {
  const r = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let deg = Math.abs((r * 180) / Math.PI);
  if (deg > 180) deg = 360 - deg;
  return deg;
}

/** Rep counter: a rep starts when the joint leaves rest and ends when it returns. */
export type RepState = {
  phase: "rest" | "moving";
  peak: number;
  reps: number;
  goodReps: number;
  best: number;
  lastFeedback: string;
};

export const initialRepState = (ex: Exercise): RepState => ({
  phase: "rest",
  peak: ex.restAngle,
  reps: 0,
  goodReps: 0,
  best: ex.restAngle,
  lastFeedback: "Get in position so your whole body is visible.",
});

export function stepRep(ex: Exercise, s: RepState, angle: number): RepState {
  const dec = ex.direction === "decrease";
  const span = Math.abs(ex.restAngle - ex.targetAngle);
  const startThresh = dec ? ex.restAngle - span * 0.3 : ex.restAngle + span * 0.3;
  const endThresh = dec ? ex.restAngle - span * 0.15 : ex.restAngle + span * 0.15;
  const better = (a: number, b: number) => (dec ? a < b : a > b);
  const n = { ...s };
  if (better(angle, n.best)) n.best = angle;
  if (n.phase === "rest") {
    if (better(angle, startThresh)) {
      n.phase = "moving";
      n.peak = angle;
      n.lastFeedback = "Keep going…";
    }
  } else {
    if (better(angle, n.peak)) n.peak = angle;
    const returned = dec ? angle > endThresh : angle < endThresh;
    if (returned) {
      n.reps += 1;
      const good = dec ? n.peak <= ex.targetAngle + 5 : n.peak >= ex.targetAngle - 5;
      if (good) n.goodReps += 1;
      n.lastFeedback = good ? ex.tips.good : ex.tips.tooLittle;
      n.phase = "rest";
      n.peak = ex.restAngle;
    }
  }
  return n;
}

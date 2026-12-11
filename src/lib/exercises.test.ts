import { describe, it, expect } from "vitest";
import { EXERCISES, angleAt, initialRepState, stepRep } from "./exercises";

describe("exercise scoring", () => {
  it("computes a right angle as 90 degrees", () => {
    expect(Math.round(angleAt({ x: 0, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 0 }))).toBe(90);
  });
  it("counts a full curl as a good rep and a shallow one as not good", () => {
    const ex = EXERCISES[0]!;
    let s = initialRepState(ex);
    for (const a of [160, 120, 60, 45, 90, 155]) s = stepRep(ex, s, a);
    for (const a of [160, 110, 100, 155]) s = stepRep(ex, s, a);
    expect(s.reps).toBe(2);
    expect(s.goodReps).toBe(1);
  });
});

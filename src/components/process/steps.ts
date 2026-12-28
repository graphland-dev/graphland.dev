const STEP_ART = ["discover", "define", "design", "build", "launch", "care"];
/** The drawing for a step, by its place in the six-step sequence. */
export const stepArt = (index: number) => STEP_ART[index % STEP_ART.length]!;

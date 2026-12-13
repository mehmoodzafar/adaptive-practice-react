export const en = {
  title: "Grade 1: Let's add",
  level: (n: number) => `Level ${n}`,
  right: "Well done! That's right.",
  wrong: "No problem. Count the apples and try again.",
  up: "Great! Now a harder one.",
  down: "Let's use the pictures.",
  score: (r: number, n: number) => `${r} of ${n} right first time`,
  teacher: "For the teacher: why this question?",
};
export type Strings = typeof en;

// Adaptive practice engine. Pure functions, no React, so it is easy to test
// and easy to move to the backend later (same rules, same numbers).

export type Level = 1 | 2 | 3 | 4;

export interface LevelRule {
  min: number; // smallest allowed sum
  max: number; // largest allowed sum
  pictures: boolean; // show apples as a hint
}

export const LEVELS: Record<Level, LevelRule> = {
  1: { min: 2, max: 5, pictures: true },
  2: { min: 2, max: 10, pictures: true },
  3: { min: 2, max: 10, pictures: false },
  4: { min: 11, max: 20, pictures: false },
};

export interface Question {
  a: number;
  b: number;
  answer: number;
  options: number[]; // 3 choices, one is right
}

export interface State {
  level: Level;
  streak: number; // right first time, in a row
  misses: number; // wrong first time, in a row
  asked: number;
  rightFirstTime: number;
  showPictures: boolean;
  current: Question;
  firstTry: boolean;
}

export type Rng = () => number; // returns 0 <= x < 1

const int = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));

export function makeQuestion(level: Level, rng: Rng, previous?: Question): Question {
  const rule = LEVELS[level];
  for (let tries = 0; tries < 200; tries++) {
    const a = int(rng, 1, rule.max - 1);
    const b = int(rng, 1, rule.max - 1);
    const sum = a + b;
    if (sum < rule.min || sum > rule.max) continue;
    if (previous && previous.a === a && previous.b === b) continue;
    const options = new Set([sum]);
    while (options.size < 3) {
      const d = sum + [-2, -1, 1, 2][int(rng, 0, 3)];
      if (d >= 0) options.add(d);
    }
    return { a, b, answer: sum, options: [...options].sort((x, y) => x - y) };
  }
  throw new Error(`no question fits level ${level}`);
}

export function start(rng: Rng): State {
  return {
    level: 1, streak: 0, misses: 0, asked: 1, rightFirstTime: 0,
    showPictures: LEVELS[1].pictures, current: makeQuestion(1, rng), firstTry: true,
  };
}

export type Event = "right" | "wrong" | "level-up" | "level-down";

/** Apply one answer. Returns the new state and what happened, for the UI and the teacher log. */
export function answer(s: State, choice: number, rng: Rng): { state: State; events: Event[] } {
  if (choice !== s.current.answer) {
    // Wrong: same question again, pictures come back as a hint.
    const first = s.firstTry;
    return {
      state: { ...s, firstTry: false, showPictures: true, streak: first ? 0 : s.streak, misses: first ? s.misses + 1 : s.misses },
      events: ["wrong"],
    };
  }
  const events: Event[] = ["right"];
  let { level, streak, misses } = s;
  if (s.firstTry) { streak += 1; misses = 0; }
  if (streak >= 2 && level < 4) { level = (level + 1) as Level; streak = 0; events.push("level-up"); }
  else if (misses >= 2 && level > 1) { level = (level - 1) as Level; misses = 0; events.push("level-down"); }
  return {
    state: {
      level, streak, misses,
      asked: s.asked + 1,
      rightFirstTime: s.rightFirstTime + (s.firstTry ? 1 : 0),
      showPictures: LEVELS[level].pictures,
      current: makeQuestion(level, rng, s.current),
      firstTry: true,
    },
    events,
  };
}

/** Small seeded random, so tests and the demo are repeatable. */
export function seeded(seed: number): Rng {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 4294967296;
  };
}

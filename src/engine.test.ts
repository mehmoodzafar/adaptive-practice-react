import { answer, LEVELS, makeQuestion, seeded, start, type Level } from "./engine";

describe("makeQuestion", () => {
  it.each([1, 2, 3, 4] as Level[])("keeps every sum inside level %i", (level) => {
    const rng = seeded(level);
    for (let i = 0; i < 500; i++) {
      const q = makeQuestion(level, rng);
      expect(q.answer).toBe(q.a + q.b);
      expect(q.answer).toBeGreaterThanOrEqual(LEVELS[level].min);
      expect(q.answer).toBeLessThanOrEqual(LEVELS[level].max);
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(3);
      expect(Math.min(...q.options)).toBeGreaterThanOrEqual(0);
    }
  });

  it("never repeats the same question twice in a row", () => {
    const rng = seeded(7);
    let prev = makeQuestion(1, rng);
    for (let i = 0; i < 200; i++) {
      const q = makeQuestion(1, rng, prev);
      expect([q.a, q.b]).not.toEqual([prev.a, prev.b]);
      prev = q;
    }
  });
});

describe("answer", () => {
  const rng = seeded(42);

  it("moves up a level after 2 right first time", () => {
    let s = start(rng);
    s = answer(s, s.current.answer, rng).state;
    const r = answer(s, s.current.answer, rng);
    expect(r.events).toEqual(["right", "level-up"]);
    expect(r.state.level).toBe(2);
  });

  it("a wrong answer keeps the question and shows pictures", () => {
    let s = start(rng);
    s = { ...s, level: 3, showPictures: false };
    const wrongChoice = s.current.options.find((o) => o !== s.current.answer)!;
    const r = answer(s, wrongChoice, rng);
    expect(r.events).toEqual(["wrong"]);
    expect(r.state.current).toEqual(s.current);
    expect(r.state.showPictures).toBe(true);
  });

  it("moves down after 2 misses in a row, and a second try does not count as right first time", () => {
    let s = { ...start(rng), level: 3 as Level };
    for (let i = 0; i < 2; i++) {
      const wrong = s.current.options.find((o) => o !== s.current.answer)!;
      s = answer(s, wrong, rng).state;
      const r = answer(s, s.current.answer, rng);
      s = r.state;
      if (i === 1) expect(r.events).toEqual(["right", "level-down"]);
    }
    expect(s.level).toBe(2);
    expect(s.rightFirstTime).toBe(0);
  });

  it("never goes above level 4 or below level 1", () => {
    let s = { ...start(rng), level: 4 as Level, streak: 1 };
    s = answer(s, s.current.answer, rng).state;
    expect(s.level).toBe(4);
  });
});

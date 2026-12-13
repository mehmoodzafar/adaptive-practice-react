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

export const ur: Strings = {
  title: "پہلی جماعت: جمع کریں",
  level: (n) => `درجہ ${n}`,
  right: "شاباش! بالکل ٹھیک۔",
  wrong: "کوئی بات نہیں۔ سیب گن کر دوبارہ کوشش کریں۔",
  up: "بہت خوب! اب تھوڑا مشکل سوال۔",
  down: "آؤ تصویر کی مدد سے کرتے ہیں۔",
  score: (r, n) => `${n} میں سے ${r} پہلی بار درست`,
  teacher: "استاد کے لیے: یہ سوال کیوں؟",
};

export const strings = { en, ur };
export type Lang = keyof typeof strings;

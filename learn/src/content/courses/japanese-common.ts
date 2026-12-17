import type { Module } from "../types";

/** Rotates each question's options so the right answer lands in varied positions (questions are written with the answer first). */
export function varyAnswers(modules: Module[]): Module[] {
  let qCount = 0;
  return modules.map((m) => ({
    ...m,
    lessons: m.lessons.map((l) =>
      l.quiz
        ? {
            ...l,
            quiz: {
              ...l.quiz,
              questions: l.quiz.questions.map((x) => {
                const n = x.options.length;
                const shift = (qCount++ * 3 + 2) % n;
                return { ...x, options: x.options.map((_, i) => x.options[(i - shift + n) % n]!), answer: (x.answer + shift) % n };
              }),
            },
          }
        : l,
    ),
  }));
}

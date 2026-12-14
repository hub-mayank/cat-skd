import { describe, expect, it } from "vitest";
import type { Question } from "../src/domain/questions";
import { scoreExam } from "../src/domain/scoring";

function scored(id: string, subtest: "TWK" | "TIU", answerIndex = 0): Question {
  return {
    id,
    subtest,
    topic: "Uji",
    difficulty: "easy",
    question: `Soal ${id}`,
    options: ["A", "B", "C", "D", "E"],
    answerIndex,
    explanation: "Pembahasan.",
  };
}

function tkp(id: string): Question {
  return {
    id,
    subtest: "TKP",
    topic: "Uji",
    difficulty: "easy",
    question: `Soal ${id}`,
    options: ["A", "B", "C", "D", "E"],
    weights: [5, 4, 3, 2, 1],
    explanation: "Pembahasan.",
  };
}

describe("scoreExam", () => {
  it("menilai TWK/TIU benar 5, salah dan kosong 0", () => {
    const questions = [scored("twk-1", "TWK"), scored("twk-2", "TWK"), scored("tiu-1", "TIU")];
    const result = scoreExam(questions, { "twk-1": 0, "twk-2": 1 });

    expect(result.subtests.TWK).toMatchObject({ score: 5, correct: 1, wrong: 1, blank: 0 });
    expect(result.subtests.TIU).toMatchObject({ score: 0, correct: 0, wrong: 0, blank: 1 });
    expect(result.total).toBe(5);
    expect(result.maxScore).toBe(15);
  });

  it("menilai TKP mengikuti bobot pilihan", () => {
    const result = scoreExam([tkp("tkp-1"), tkp("tkp-2"), tkp("tkp-3")], {
      "tkp-1": 0,
      "tkp-2": 2,
    });

    expect(result.subtests.TKP).toMatchObject({ score: 8, correct: 1, wrong: 1, blank: 1 });
  });

  it("memakai passing grade bawaan dan dapat diubah", () => {
    const questions = [
      ...Array.from({ length: 13 }, (_, index) => scored(`twk-${index}`, "TWK")),
      ...Array.from({ length: 16 }, (_, index) => scored(`tiu-${index}`, "TIU")),
      ...Array.from({ length: 34 }, (_, index) => tkp(`tkp-${index}`)),
    ];
    const answers = Object.fromEntries(questions.map((question) => [question.id, 0]));

    const result = scoreExam(questions, answers);
    expect(result.subtests.TWK.score).toBe(65);
    expect(result.subtests.TIU.score).toBe(80);
    expect(result.subtests.TKP.score).toBe(170);
    expect(result.passedAll).toBe(true);

    const stricter = scoreExam(questions, answers, { TWK: 70, TIU: 80, TKP: 166 });
    expect(stricter.passedAll).toBe(false);
    expect(stricter.subtests.TWK.passed).toBe(false);
  });

  it("mengabaikan jawaban di luar rentang sebagai kosong", () => {
    const result = scoreExam([scored("twk-1", "TWK")], { "twk-1": 99 });
    expect(result.subtests.TWK).toMatchObject({ score: 0, blank: 1 });
  });
});

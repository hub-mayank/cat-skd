import type { Question } from "./questions.js";
import { SKD_RULES, SUBTESTS, type Subtest } from "./rules.js";

/** Jawaban peserta: ID soal -> indeks pilihan 0-4, atau null bila kosong. */
export type AnswerMap = Readonly<Record<string, number | null | undefined>>;

export interface SubtestScore {
  subtest: Subtest;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
  correct: number;
  wrong: number;
  blank: number;
}

export interface ExamScore {
  total: number;
  maxScore: number;
  passedAll: boolean;
  subtests: Record<Subtest, SubtestScore>;
}

export interface PassingGrades {
  TWK: number;
  TIU: number;
  TKP: number;
}

export const DEFAULT_PASSING_GRADES: PassingGrades = {
  TWK: SKD_RULES.subtests.TWK.passingGrade,
  TIU: SKD_RULES.subtests.TIU.passingGrade,
  TKP: SKD_RULES.subtests.TKP.passingGrade,
};

function isValidChoice(value: number | null | undefined): value is number {
  return Number.isInteger(value) && (value as number) >= 0 && (value as number) <= 4;
}

/**
 * Menilai satu sesi ujian.
 *
 * TWK/TIU: benar bernilai 5, salah atau kosong bernilai 0.
 * TKP: nilai mengikuti bobot pilihan yang dipilih (1-5), kosong bernilai 0.
 * Untuk TKP, `correct` berarti peserta memilih pilihan berbobot 5.
 */
export function scoreExam(
  questions: readonly Question[],
  answers: AnswerMap,
  passingGrades: PassingGrades = DEFAULT_PASSING_GRADES,
): ExamScore {
  const subtests = Object.fromEntries(
    SUBTESTS.map((subtest) => [
      subtest,
      {
        subtest,
        score: 0,
        maxScore: 0,
        passingGrade: passingGrades[subtest],
        passed: false,
        correct: 0,
        wrong: 0,
        blank: 0,
      } satisfies SubtestScore,
    ]),
  ) as Record<Subtest, SubtestScore>;

  for (const question of questions) {
    const result = subtests[question.subtest];
    result.maxScore += 5;

    const choice = answers[question.id];
    if (!isValidChoice(choice)) {
      result.blank += 1;
      continue;
    }

    if (question.subtest === "TKP") {
      const weight = question.weights[choice] ?? 0;
      result.score += weight;
      if (weight === 5) result.correct += 1;
      else result.wrong += 1;
    } else if (choice === question.answerIndex) {
      result.score += 5;
      result.correct += 1;
    } else {
      result.wrong += 1;
    }
  }

  let total = 0;
  let maxScore = 0;
  for (const subtest of SUBTESTS) {
    const result = subtests[subtest];
    result.passed = result.score >= result.passingGrade;
    total += result.score;
    maxScore += result.maxScore;
  }

  return {
    total,
    maxScore,
    passedAll: SUBTESTS.every((subtest) => subtests[subtest].passed),
    subtests,
  };
}

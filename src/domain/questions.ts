import { isSubtest, type Subtest } from "./rules.js";

export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

interface BaseQuestion {
  id: string;
  subtest: Subtest;
  topic: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string, string];
  explanation: string;
  image?: string;
}

export interface ScoredQuestion extends BaseQuestion {
  subtest: "TWK" | "TIU";
  answerIndex: number;
}

export interface TkpQuestion extends BaseQuestion {
  subtest: "TKP";
  weights: [number, number, number, number, number];
}

export type Question = ScoredQuestion | TkpQuestion;

export interface ValidationIssue {
  path: string;
  message: string;
}

export type ValidationResult<T> =
  { ok: true; value: T; issues: [] } | { ok: false; value?: undefined; issues: ValidationIssue[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isDifficulty(value: unknown): value is Difficulty {
  return typeof value === "string" && (DIFFICULTIES as readonly string[]).includes(value);
}

function validateOptions(
  value: unknown,
  path: string,
  issues: ValidationIssue[],
): [string, string, string, string, string] | undefined {
  if (!Array.isArray(value) || value.length !== 5) {
    issues.push({ path: `${path}.options`, message: "Pilihan jawaban harus tepat lima." });
    return undefined;
  }

  const options: string[] = [];
  value.forEach((option, index) => {
    if (!isNonEmptyString(option)) {
      issues.push({
        path: `${path}.options[${index}]`,
        message: "Pilihan jawaban tidak boleh kosong.",
      });
    } else {
      options.push(option.trim());
    }
  });

  if (options.length !== 5) return undefined;
  if (new Set(options).size !== options.length) {
    issues.push({ path: `${path}.options`, message: "Pilihan jawaban tidak boleh duplikat." });
    return undefined;
  }
  return options as [string, string, string, string, string];
}

/**
 * Memvalidasi satu soal dari data tak tepercaya, misalnya hasil impor JSON.
 * Semua masalah dikumpulkan sekaligus agar pengelola dapat memperbaikinya
 * dalam satu putaran, bukan satu per satu.
 */
export function validateQuestion(input: unknown, path = "question"): ValidationResult<Question> {
  const issues: ValidationIssue[] = [];

  if (!isRecord(input)) {
    return { ok: false, issues: [{ path, message: "Soal harus berupa objek." }] };
  }

  if (!isNonEmptyString(input.id)) {
    issues.push({ path: `${path}.id`, message: "ID soal wajib diisi." });
  }
  if (!isSubtest(input.subtest)) {
    issues.push({ path: `${path}.subtest`, message: "Subtes harus TWK, TIU, atau TKP." });
  }
  if (!isNonEmptyString(input.topic)) {
    issues.push({ path: `${path}.topic`, message: "Topik wajib diisi." });
  }
  if (!isDifficulty(input.difficulty)) {
    issues.push({
      path: `${path}.difficulty`,
      message: "Tingkat kesulitan harus easy, medium, atau hard.",
    });
  }
  if (!isNonEmptyString(input.question)) {
    issues.push({ path: `${path}.question`, message: "Pertanyaan wajib diisi." });
  }
  if (!isNonEmptyString(input.explanation)) {
    issues.push({ path: `${path}.explanation`, message: "Pembahasan wajib diisi." });
  }
  if (input.image !== undefined && !isNonEmptyString(input.image)) {
    issues.push({ path: `${path}.image`, message: "Rujukan gambar harus berupa teks." });
  }

  const options = validateOptions(input.options, path, issues);

  if (input.subtest === "TKP") {
    const weights = input.weights;
    const validWeights =
      Array.isArray(weights) &&
      weights.length === 5 &&
      weights.every((weight) => Number.isInteger(weight)) &&
      [...weights].sort((a, b) => a - b).join(",") === "1,2,3,4,5";
    if (!validWeights) {
      issues.push({
        path: `${path}.weights`,
        message: "Bobot TKP harus berisi angka 1, 2, 3, 4, dan 5 masing-masing sekali.",
      });
    }
    if (input.answerIndex !== undefined) {
      issues.push({
        path: `${path}.answerIndex`,
        message: "Soal TKP memakai weights, bukan answerIndex.",
      });
    }
  } else if (input.subtest === "TWK" || input.subtest === "TIU") {
    if (
      !Number.isInteger(input.answerIndex) ||
      (input.answerIndex as number) < 0 ||
      (input.answerIndex as number) > 4
    ) {
      issues.push({
        path: `${path}.answerIndex`,
        message: "Kunci jawaban harus bilangan bulat dari 0 sampai 4.",
      });
    }
    if (input.weights !== undefined) {
      issues.push({
        path: `${path}.weights`,
        message: "Soal TWK/TIU memakai answerIndex, bukan weights.",
      });
    }
  }

  if (issues.length > 0 || !options) return { ok: false, issues };

  const base = {
    id: (input.id as string).trim(),
    topic: (input.topic as string).trim(),
    difficulty: input.difficulty as Difficulty,
    question: (input.question as string).trim(),
    options,
    explanation: (input.explanation as string).trim(),
    ...(input.image !== undefined ? { image: (input.image as string).trim() } : {}),
  };

  if (input.subtest === "TKP") {
    return {
      ok: true,
      issues: [],
      value: {
        ...base,
        subtest: "TKP",
        weights: input.weights as [number, number, number, number, number],
      },
    };
  }

  return {
    ok: true,
    issues: [],
    value: {
      ...base,
      subtest: input.subtest as "TWK" | "TIU",
      answerIndex: input.answerIndex as number,
    },
  };
}

export function validateQuestionPack(input: unknown): ValidationResult<Question[]> {
  if (!Array.isArray(input)) {
    return {
      ok: false,
      issues: [{ path: "questions", message: "Paket soal harus berupa array." }],
    };
  }

  const issues: ValidationIssue[] = [];
  const questions: Question[] = [];
  const seenIds = new Set<string>();

  input.forEach((item, index) => {
    const result = validateQuestion(item, `questions[${index}]`);
    if (!result.ok) {
      issues.push(...result.issues);
      return;
    }
    if (seenIds.has(result.value.id)) {
      issues.push({
        path: `questions[${index}].id`,
        message: `ID soal "${result.value.id}" duplikat.`,
      });
      return;
    }
    seenIds.add(result.value.id);
    questions.push(result.value);
  });

  return issues.length > 0 ? { ok: false, issues } : { ok: true, value: questions, issues: [] };
}

export function countBySubtest(questions: readonly Question[]): Record<Subtest, number> {
  const counts: Record<Subtest, number> = { TWK: 0, TIU: 0, TKP: 0 };
  for (const question of questions) counts[question.subtest] += 1;
  return counts;
}

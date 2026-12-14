export const SUBTESTS = ["TWK", "TIU", "TKP"] as const;

export type Subtest = (typeof SUBTESTS)[number];

export interface SubtestRule {
  questionCount: number;
  maxScore: number;
  passingGrade: number;
}

export const SKD_RULES = {
  durationMinutes: 100,
  totalQuestions: 110,
  maxScore: 550,
  subtests: {
    TWK: { questionCount: 30, maxScore: 150, passingGrade: 65 },
    TIU: { questionCount: 35, maxScore: 175, passingGrade: 80 },
    TKP: { questionCount: 45, maxScore: 225, passingGrade: 166 },
  } satisfies Record<Subtest, SubtestRule>,
} as const;

export function isSubtest(value: unknown): value is Subtest {
  return typeof value === "string" && (SUBTESTS as readonly string[]).includes(value);
}

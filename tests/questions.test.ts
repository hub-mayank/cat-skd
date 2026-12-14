import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { countBySubtest, validateQuestion, validateQuestionPack } from "../src/domain/questions";

const validTiu = {
  id: "tiu-001",
  subtest: "TIU",
  topic: "Numerik",
  difficulty: "easy",
  question: "2 + 2 = ?",
  options: ["1", "2", "3", "4", "5"],
  answerIndex: 3,
  explanation: "2 + 2 = 4.",
};

describe("validateQuestion", () => {
  it("menerima soal TWK/TIU yang valid", () => {
    const result = validateQuestion(validTiu);
    expect(result.ok).toBe(true);
  });

  it("menerima soal TKP dengan bobot permutasi 1-5", () => {
    const result = validateQuestion({
      id: "tkp-001",
      subtest: "TKP",
      topic: "Pelayanan Publik",
      difficulty: "medium",
      question: "Apa tindakan Anda?",
      options: ["A", "B", "C", "D", "E"],
      weights: [5, 1, 2, 3, 4],
      explanation: "Pilihan pertama paling tepat.",
    });
    expect(result.ok).toBe(true);
  });

  it("mengumpulkan semua masalah sekaligus", () => {
    const result = validateQuestion({
      id: "",
      subtest: "XXX",
      topic: "",
      difficulty: "sulit",
      question: "",
      options: ["A", "A"],
      explanation: "",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.issues.length).toBeGreaterThanOrEqual(6);
  });

  it("menolak bobot TKP yang bukan permutasi 1-5", () => {
    const result = validateQuestion({
      id: "tkp-002",
      subtest: "TKP",
      topic: "Integritas",
      difficulty: "easy",
      question: "Apa tindakan Anda?",
      options: ["A", "B", "C", "D", "E"],
      weights: [5, 5, 3, 2, 1],
      explanation: "Pembahasan.",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.some((issue) => issue.path.endsWith(".weights"))).toBe(true);
    }
  });

  it("menolak kunci di luar rentang dan pilihan duplikat", () => {
    const result = validateQuestion({
      ...validTiu,
      options: ["4", "4", "3", "2", "1"],
      answerIndex: 9,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.issues).toHaveLength(2);
  });
});

describe("validateQuestionPack", () => {
  it("menolak ID duplikat", () => {
    const result = validateQuestionPack([validTiu, validTiu]);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.some((issue) => issue.message.includes("duplikat"))).toBe(true);
    }
  });

  it("memvalidasi paket contoh yang disertakan repo", () => {
    const raw = readFileSync(new URL("../examples/question-pack.example.json", import.meta.url), {
      encoding: "utf8",
    });
    const result = validateQuestionPack(JSON.parse(raw));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(countBySubtest(result.value)).toEqual({ TWK: 1, TIU: 1, TKP: 1 });
    }
  });

  it("memvalidasi paket contoh 30 soal orisinal", () => {
    const raw = readFileSync(new URL("../examples/question-pack.sample.json", import.meta.url), {
      encoding: "utf8",
    });
    const result = validateQuestionPack(JSON.parse(raw));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toHaveLength(30);
      expect(countBySubtest(result.value)).toEqual({ TWK: 10, TIU: 10, TKP: 10 });
    }
  });
});

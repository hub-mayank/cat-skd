import { describe, expect, it } from "vitest";
import { app } from "../src/server/app";

describe("API fondasi", () => {
  it("menjawab health check", async () => {
    const response = await app.request("/api/health");
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ ok: true, service: "cat-skd" });
  });

  it("menyediakan aturan SKD bawaan", async () => {
    const response = await app.request("/api/rules");
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      totalQuestions: number;
      durationMinutes: number;
      subtests: Record<string, { questionCount: number; passingGrade: number }>;
    };
    expect(body.totalQuestions).toBe(110);
    expect(body.durationMinutes).toBe(100);
    expect(body.subtests.TWK).toMatchObject({ questionCount: 30, passingGrade: 65 });
    expect(body.subtests.TIU).toMatchObject({ questionCount: 35, passingGrade: 80 });
    expect(body.subtests.TKP).toMatchObject({ questionCount: 45, passingGrade: 166 });
  });
});

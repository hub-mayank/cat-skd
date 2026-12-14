import { Hono } from "hono";
import { SKD_RULES } from "../domain/rules.js";

export const app = new Hono();

app.get("/api/health", (context) =>
  context.json({ ok: true, service: "cat-skd", version: "0.1.0" }),
);

app.get("/api/rules", (context) =>
  context.json({
    durationMinutes: SKD_RULES.durationMinutes,
    totalQuestions: SKD_RULES.totalQuestions,
    maxScore: SKD_RULES.maxScore,
    subtests: SKD_RULES.subtests,
    disclaimer:
      "Aplikasi latihan mandiri. Tidak berafiliasi dengan BKN. Periksa ketentuan resmi terbaru untuk passing grade yang berlaku.",
  }),
);

app.notFound((context) => context.json({ error: "NOT_FOUND" }, 404));

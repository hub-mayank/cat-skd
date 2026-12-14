import { SKD_RULES, SUBTESTS } from "../domain/rules";

export function App() {
  return (
    <main className="page">
      <p className="eyebrow">Open source · Self-hosted</p>
      <h1>CAT SKD</h1>
      <p className="lead">
        Mesin tryout Seleksi Kompetensi Dasar CPNS yang dapat dipasang sendiri, dengan bank soal
        milik pengelola dan aturan simulasi yang menyerupai CAT asli.
      </p>

      <section aria-label="Aturan simulasi" className="cards">
        {SUBTESTS.map((subtest) => {
          const rule = SKD_RULES.subtests[subtest];
          return (
            <article className="card" key={subtest}>
              <h2>{subtest}</h2>
              <p>{rule.questionCount} soal</p>
              <p>
                Skor maksimum {rule.maxScore} · Passing grade {rule.passingGrade}
              </p>
            </article>
          );
        })}
      </section>

      <p className="summary">
        {SKD_RULES.totalQuestions} soal · {SKD_RULES.durationMinutes} menit · Skor maksimum{" "}
        {SKD_RULES.maxScore}
      </p>
      <p className="disclaimer">
        Fondasi versi 0.1 sedang dibangun. Aplikasi latihan mandiri ini tidak berafiliasi dengan
        BKN; periksa ketentuan resmi terbaru untuk passing grade yang berlaku.
      </p>
    </main>
  );
}

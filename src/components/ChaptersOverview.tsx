import {
  ArrowRight,
  BookOpen,
  Moon,
  Printer,
  Sun,
} from 'lucide-react';
import { type ChapterMeta, type StudyQuestion } from '../data';

interface ChaptersOverviewProps {
  chapters: ChapterMeta[];
  questions: StudyQuestion[];
  quizCount: number;
  masteredIds: string[];
  bookmarkedIds: string[];
  quizBestScores: Record<string, { score: number; total: number }>;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenChapterBank: (chapterId: number) => void;
  onOpenChapterQuiz: (chapterId: number) => void;
  onOpenPdfPage: (pdfPage: number) => void;
  onOpenAllBank: () => void;
}

export function ChaptersOverview({
  chapters,
  questions,
  quizCount,
  masteredIds,
  bookmarkedIds,
  quizBestScores,
  darkMode,
  onToggleDarkMode,
  onOpenChapterBank,
  onOpenChapterQuiz,
  onOpenPdfPage,
  onOpenAllBank,
}: ChaptersOverviewProps) {
  const totalQuestions = questions.length;
  const totalMastered = questions.filter((q) => masteredIds.includes(q.id)).length;
  const totalPercent =
    totalQuestions > 0 ? Math.round((totalMastered / totalQuestions) * 100) : 0;

  return (
    <div className="space-y-12">
      {/* Editorial Hero */}
      <section className="border-b border-paper-border pt-6 pb-10 dark:border-[#2b312d]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest dark:text-[#86efac]">
          UGC Core Module Syllabus · Units 1–6
        </p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-ink sm:text-5xl sm:leading-[1.1] dark:text-[#f0eee9]">
          Important Questions &amp; Model Answers
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg dark:text-[#a8a29e]">
          A structured exam preparation companion grounded directly in Erach Bharucha’s{' '}
          <span className="text-ink dark:text-[#f0eee9]">
            Textbook for Environmental Studies
          </span>
          —organized by short-answer, essay, and Indian case-study formats with page citations to the textbook PDF.
        </p>

        {/* Unboxed Inline Stats Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tabular-nums text-ink-muted sm:text-sm dark:text-[#a8a29e]">
          <span>{chapters.length} Units</span>
          <span aria-hidden="true">·</span>
          <span>{totalQuestions} Q&amp;As</span>
          <span aria-hidden="true">·</span>
          <span>{quizCount} Quiz Items</span>
          <span aria-hidden="true">·</span>
          <span>362-Page Textbook</span>
        </div>

        <p className="mt-2 font-mono text-xs tabular-nums text-ink-muted dark:text-[#8f8983]">
          Exam Pattern: Part A Short Answer 25 Marks · Part B Essay (Inbuilt Choice) 50 Marks · Part C Field Work 25 Marks
        </p>

        {/* Inline Utility Bar (Secondary controls live here, not in TopNav) */}
        <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper-border pt-5 dark:border-[#2b312d]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-3">
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-paper-border dark:bg-[#2b312d]">
                <div
                  className="h-full bg-forest transition-all duration-300 dark:bg-[#4ade80]"
                  style={{ width: `${totalPercent}%` }}
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-ink dark:text-[#f0eee9]">
                {totalMastered}/{totalQuestions} mastered ({totalPercent}%)
              </span>
            </div>
            {bookmarkedIds.length > 0 && (
              <span className="font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]">
                · {bookmarkedIds.length} bookmarked
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenAllBank}
              className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
            >
              Browse All Q&amp;As
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPdfPage(chapters[0]?.pdfStartPage ?? 30)}
              className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open PDF Book
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Notes
            </button>
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </section>

      {/* Chapter Index Grid */}
      <section aria-labelledby="chapters-heading">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="chapters-heading"
            className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-[#f0eee9]"
          >
            Six Core Chapters
          </h2>
          <p className="font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]">
            39 Classroom Lectures Covered
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter) => {
            const chapterQuestions = questions.filter((q) => q.chapterId === chapter.id);
            const shortCount = chapterQuestions.filter((q) => q.type === 'short').length;
            const essayCount = chapterQuestions.filter((q) => q.type === 'essay').length;
            const caseCount = chapterQuestions.filter((q) => q.type === 'case-study').length;
            const masteredCount = chapterQuestions.filter((q) =>
              masteredIds.includes(q.id),
            ).length;
            const pct =
              chapterQuestions.length > 0
                ? Math.round((masteredCount / chapterQuestions.length) * 100)
                : 0;
            const quizScore = quizBestScores[`unit-${chapter.id}`];

            return (
              <article
                key={chapter.id}
                className="flex flex-col rounded-md border border-paper-border bg-paper-surface/45 p-5 transition-colors hover:border-forest/40 dark:border-[#2b312d] dark:bg-[#191c1a] dark:hover:border-[#4ade80]/40"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]">
                  <span className="font-medium uppercase tracking-wider text-forest dark:text-[#86efac]">
                    {chapter.unitLabel}
                  </span>
                  <span>
                    {chapter.bookPages} · {chapter.lectures} lec
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl leading-snug font-semibold text-balance text-ink dark:text-[#f0eee9]">
                  {chapter.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted dark:text-[#a8a29e]">
                  {chapter.overview}
                </p>

                {/* Unboxed Question Breakdown Line */}
                <p className="mt-4 font-mono text-[11px] tabular-nums text-ink-muted dark:text-[#8f8983]">
                  {chapterQuestions.length} Q&amp;As ({shortCount} Short · {essayCount} Essay
                  {caseCount > 0 ? ` · ${caseCount} Case Study` : ''})
                </p>

                {/* Mastery Progress */}
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                    <span className="text-ink-muted dark:text-[#a8a29e]">
                      Mastered {masteredCount}/{chapterQuestions.length}
                    </span>
                    <span className="text-ink dark:text-[#f0eee9]">
                      {quizScore
                        ? `Best quiz ${quizScore.score}/${quizScore.total}`
                        : `${pct}%`}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-paper-border dark:bg-[#2b312d]">
                    <div
                      className="h-full bg-forest transition-all duration-300 dark:bg-[#4ade80]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="no-print mt-5 flex items-center gap-2 border-t border-paper-border pt-4 dark:border-[#2b312d]">
                  <button
                    type="button"
                    onClick={() => onOpenChapterBank(chapter.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-forest px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-forest-hover dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
                  >
                    Study Q&amp;As
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChapterQuiz(chapter.id)}
                    className="rounded-md border border-paper-border bg-paper px-3 py-2 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
                  >
                    Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPdfPage(chapter.pdfStartPage)}
                    title={`Open Unit ${chapter.id} in PDF (p. ${chapter.pdfStartPage})`}
                    className="rounded-md border border-paper-border bg-paper px-2.5 py-2 text-xs font-medium text-ink-muted transition-colors hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]"
                  >
                    PDF
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { useCallback, useState } from 'react';
import { ChaptersOverview } from './components/ChaptersOverview';
import { PdfReaderView } from './components/PdfReaderView';
import { QuizView } from './components/QuizView';
import { type BankFilter, StudyBankView } from './components/StudyBankView';
import { type AppView, TopNav } from './components/TopNav';
import { ALL_QUESTIONS, CHAPTERS, QUIZ_QUESTIONS } from './data';
import { useStudyProgress } from './hooks/useStudyProgress';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('chapters');
  const [selectedChapterId, setSelectedChapterId] = useState<number | 'all'>('all');
  const [bankFilter, setBankFilter] = useState<BankFilter>('all');
  const [quizScope, setQuizScope] = useState<number | 'all'>('all');
  const [activePdfPage, setActivePdfPage] = useState<number>(CHAPTERS[0]?.pdfStartPage ?? 30);

  const {
    bookmarkedIds,
    masteredIds,
    quizBestScores,
    darkMode,
    toggleBookmark,
    toggleMastered,
    recordQuizScore,
    toggleDarkMode,
  } = useStudyProgress();

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (view: AppView) => {
      setActiveView(view);
      scrollToTop();
    },
    [scrollToTop],
  );

  const handleStartRevision = useCallback(() => {
    setSelectedChapterId('all');
    setBankFilter('essential');
    setActiveView('bank');
    scrollToTop();
  }, [scrollToTop]);

  const handleOpenChapterBank = useCallback(
    (chapterId: number) => {
      setSelectedChapterId(chapterId);
      setBankFilter('all');
      setActiveView('bank');
      scrollToTop();
    },
    [scrollToTop],
  );

  const handleOpenAllBank = useCallback(() => {
    setSelectedChapterId('all');
    setBankFilter('all');
    setActiveView('bank');
    scrollToTop();
  }, [scrollToTop]);

  const handleOpenChapterQuiz = useCallback(
    (chapterId: number) => {
      setQuizScope(chapterId);
      setActiveView('quiz');
      scrollToTop();
    },
    [scrollToTop],
  );

  const handleReviewChapterFromQuiz = useCallback(
    (chapterId: number | 'all') => {
      setSelectedChapterId(chapterId);
      setBankFilter('all');
      setActiveView('bank');
      scrollToTop();
    },
    [scrollToTop],
  );

  const handleOpenPdfPage = useCallback(
    (pdfPage: number) => {
      setActivePdfPage(pdfPage);
      setActiveView('pdf');
      scrollToTop();
    },
    [scrollToTop],
  );

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink transition-colors dark:bg-[#111312] dark:text-[#f0eee9]">
      <TopNav
        activeView={activeView}
        onNavigate={handleNavigate}
        onStartRevision={handleStartRevision}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {activeView === 'chapters' && (
          <ChaptersOverview
            chapters={CHAPTERS}
            questions={ALL_QUESTIONS}
            quizCount={QUIZ_QUESTIONS.length}
            masteredIds={masteredIds}
            bookmarkedIds={bookmarkedIds}
            quizBestScores={quizBestScores}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
            onOpenChapterBank={handleOpenChapterBank}
            onOpenChapterQuiz={handleOpenChapterQuiz}
            onOpenPdfPage={handleOpenPdfPage}
            onOpenAllBank={handleOpenAllBank}
          />
        )}

        {activeView === 'bank' && (
          <StudyBankView
            chapters={CHAPTERS}
            questions={ALL_QUESTIONS}
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
            activeFilter={bankFilter}
            onSelectFilter={setBankFilter}
            bookmarkedIds={bookmarkedIds}
            masteredIds={masteredIds}
            onToggleBookmark={toggleBookmark}
            onToggleMastered={toggleMastered}
            onOpenPdfPage={handleOpenPdfPage}
          />
        )}

        {activeView === 'quiz' && (
          <QuizView
            chapters={CHAPTERS}
            quizQuestions={QUIZ_QUESTIONS}
            selectedScope={quizScope}
            onSelectScope={setQuizScope}
            quizBestScores={quizBestScores}
            onRecordScore={recordQuizScore}
            onReviewChapter={handleReviewChapterFromQuiz}
          />
        )}

        {activeView === 'pdf' && (
          <PdfReaderView
            chapters={CHAPTERS}
            pdfPage={activePdfPage}
            onChangePdfPage={setActivePdfPage}
          />
        )}
      </main>

      <footer className="no-print border-t border-paper-border bg-paper-surface/40 dark:border-[#2b312d] dark:bg-[#141716]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-ink dark:text-[#f0eee9]">
              EnvStudies Guide
            </p>
            <p className="text-xs text-ink-muted dark:text-[#a8a29e]">
              Source: <span className="italic">Textbook for Environmental Studies for Undergraduate Courses</span> by Erach Bharucha (University Grants Commission, 2004).
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted dark:text-[#a8a29e]">
            <button
              type="button"
              onClick={() => handleNavigate('chapters')}
              className="hover:text-forest dark:hover:text-[#86efac]"
            >
              Chapters
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('bank')}
              className="hover:text-forest dark:hover:text-[#86efac]"
            >
              Study Bank
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('quiz')}
              className="hover:text-forest dark:hover:text-[#86efac]"
            >
              Quick Quiz
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('pdf')}
              className="hover:text-forest dark:hover:text-[#86efac]"
            >
              PDF Book
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}

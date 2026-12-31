import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { type ChapterMeta, type QuizQuestion } from '../data';

interface QuizViewProps {
  chapters: ChapterMeta[];
  quizQuestions: QuizQuestion[];
  selectedScope: number | 'all';
  onSelectScope: (scope: number | 'all') => void;
  quizBestScores: Record<string, { score: number; total: number }>;
  onRecordScore: (scopeKey: string, score: number, total: number) => void;
  onReviewChapter: (chapterId: number | 'all') => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({
  chapters,
  quizQuestions,
  selectedScope,
  onSelectScope,
  quizBestScores,
  onRecordScore,
  onReviewChapter,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const scopeKey = selectedScope === 'all' ? 'all' : `unit-${selectedScope}`;

  const activeQuestions = useMemo(() => {
    if (selectedScope === 'all') return quizQuestions;
    return quizQuestions.filter((q) => q.chapterId === selectedScope);
  }, [quizQuestions, selectedScope]);

  const currentQuestion = activeQuestions[currentIndex];
  const score = useMemo(() => {
    return activeQuestions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [activeQuestions, answers]);

  const handleChangeScope = (scope: number | 'all') => {
    onSelectScope(scope);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setSelectedOption(null);
    } else {
      const finalScore = activeQuestions.reduce((acc, q) => {
        const chosen = answers[q.id];
        return acc + (chosen === q.correctIndex ? 1 : 0);
      }, 0);
      onRecordScore(scopeKey, finalScore, activeQuestions.length);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  const currentBest = quizBestScores[scopeKey];
  const activeChapter =
    selectedScope === 'all'
      ? null
      : chapters.find((ch) => ch.id === selectedScope) ?? null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-paper-border pb-5 dark:border-[#2b312d]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest dark:text-[#86efac]">
          Self-Assessment · Multiple Choice
        </p>
        <h1 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-4xl dark:text-[#f0eee9]">
          Quick Revision Quiz
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted dark:text-[#a8a29e]">
          Test recall of textbook definitions, Acts, dates, biogeographic zones, and Indian case studies. Scores are saved locally in your browser.
        </p>
      </div>

      {/* Scope Selector */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleChangeScope('all')}
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedScope === 'all'
                ? 'border-forest bg-forest text-white dark:border-[#2f855a] dark:bg-[#1f6f3f]'
                : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#161918] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
            }`}
          >
            All Units ({quizQuestions.length})
          </button>
          {chapters.map((ch) => {
            const count = quizQuestions.filter((q) => q.chapterId === ch.id).length;
            const best = quizBestScores[`unit-${ch.id}`];
            const isSelected = selectedScope === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleChangeScope(ch.id)}
                className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                  isSelected
                    ? 'border-forest bg-forest text-white dark:border-[#2f855a] dark:bg-[#1f6f3f]'
                    : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#161918] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
                }`}
              >
                {ch.unitLabel}: {ch.shortTitle} ({count}
                {best ? ` · ${best.score}/${best.total}` : ''})
              </button>
            );
          })}
        </div>

        {currentBest && (
          <p className="font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]">
            Best recorded score for{' '}
            {activeChapter ? `${activeChapter.unitLabel}` : 'All Units'}:{' '}
            <span className="text-ink dark:text-[#f0eee9]">
              {currentBest.score}/{currentBest.total} (
              {Math.round((currentBest.score / currentBest.total) * 100)}%)
            </span>
          </p>
        )}
      </div>

      {/* Quiz Runner or Summary */}
      {finished ? (
        <div className="mx-auto max-w-3xl space-y-6 rounded-md border border-paper-border bg-paper-surface/40 p-6 sm:p-8 dark:border-[#2b312d] dark:bg-[#161918]">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest dark:text-[#86efac]">
              Quiz Complete · {activeChapter ? activeChapter.unitLabel : 'All Units'}
            </p>
            <p className="font-display mt-2 text-4xl font-semibold tabular-nums text-ink sm:text-5xl dark:text-[#f0eee9]">
              {score} / {activeQuestions.length}
            </p>
            <p className="mt-2 text-sm text-ink-muted dark:text-[#a8a29e]">
              {Math.round((score / activeQuestions.length) * 100)}% accuracy recorded as your latest attempt.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 rounded-md bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest-hover dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
              >
                <RotateCcw className="h-4 w-4" />
                Retry Quiz
              </button>
              <button
                type="button"
                onClick={() => onReviewChapter(selectedScope)}
                className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
              >
                Review Chapter Q&amp;As
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3 border-t border-paper-border pt-6 dark:border-[#2b312d]">
            <h2 className="font-display text-lg font-semibold text-ink dark:text-[#f0eee9]">
              Answer Breakdown
            </h2>
            {activeQuestions.map((q, idx) => {
              const userPick = answers[q.id];
              const isCorrect = userPick === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-md border border-paper-border bg-paper p-4 dark:border-[#2b312d] dark:bg-[#111312]"
                >
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-[#4ade80]" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#991b1b] dark:text-[#f87171]" />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-mono text-[11px] tabular-nums text-ink-muted dark:text-[#a8a29e]">
                        Q{idx + 1} · Unit {q.chapterId} · {q.pageRef} ·{' '}
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </p>
                      <p className="text-sm font-medium text-ink dark:text-[#f0eee9]">
                        {q.question}
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-[#991b1b] dark:text-[#fca5a5]">
                          Your answer: {userPick !== undefined ? q.options[userPick] : 'Skipped'}
                        </p>
                      )}
                      <p className="text-xs font-medium text-forest dark:text-[#86efac]">
                        Correct answer: {q.options[q.correctIndex]}
                      </p>
                      <p className="text-xs leading-relaxed text-ink-muted dark:text-[#a8a29e]">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : currentQuestion ? (
        <div className="mx-auto max-w-3xl space-y-5">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]">
              <span>
                Question {currentIndex + 1} of {activeQuestions.length}
              </span>
              <span>
                Unit {currentQuestion.chapterId} · {currentQuestion.pageRef}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper-border dark:bg-[#2b312d]">
              <div
                className="h-full bg-forest transition-all duration-300 dark:bg-[#4ade80]"
                style={{
                  width: `${((currentIndex + 1) / activeQuestions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="rounded-md border border-paper-border bg-paper p-6 sm:p-8 dark:border-[#2b312d] dark:bg-[#161918]">
            <h2 className="font-display text-xl leading-snug font-semibold text-ink sm:text-2xl dark:text-[#f0eee9]">
              {currentQuestion.question}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option, optIdx) => {
                const answered = selectedOption !== null;
                const isSelected = selectedOption === optIdx;
                const isCorrectOption = optIdx === currentQuestion.correctIndex;

                let stateClasses =
                  'border-paper-border bg-paper text-ink hover:border-forest/50 hover:bg-paper-surface/60 dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#f0eee9] dark:hover:border-[#4ade80]/50 dark:hover:bg-[#1e2220]';

                if (answered) {
                  if (isCorrectOption) {
                    stateClasses =
                      'border-forest bg-forest-tint text-ink dark:border-[#4ade80] dark:bg-[#172b1e] dark:text-[#f0eee9]';
                  } else if (isSelected && !isCorrectOption) {
                    stateClasses =
                      'border-[#991b1b] bg-[#fef2f2] text-ink dark:border-[#f87171] dark:bg-[#2c1515] dark:text-[#f0eee9]';
                  } else {
                    stateClasses =
                      'border-paper-border/70 bg-paper text-ink-muted opacity-70 dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#8f8983]';
                  }
                }

                return (
                  <button
                    key={`${currentQuestion.id}-opt-${optIdx}`}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`flex w-full items-start gap-3 rounded-md border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default sm:text-[15px] ${stateClasses}`}
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-ink-muted dark:text-[#a8a29e]">
                      {OPTION_LETTERS[optIdx]}.
                    </span>
                    <span className="flex-1">{option}</span>
                    {answered && isCorrectOption && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-[#4ade80]" />
                    )}
                    {answered && isSelected && !isCorrectOption && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#991b1b] dark:text-[#f87171]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback */}
            {selectedOption !== null && (
              <div
                className={`mt-6 rounded-md border p-4 ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'border-forest/30 bg-forest-tint/70 dark:border-[#4ade80]/30 dark:bg-[#16221a]'
                    : 'border-[#991b1b]/30 bg-[#fef2f2] dark:border-[#f87171]/30 dark:bg-[#261414]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-[#4ade80]" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#991b1b] dark:text-[#f87171]" />
                  )}
                  <div className="space-y-1">
                    <p
                      className={`text-sm font-semibold ${
                        selectedOption === currentQuestion.correctIndex
                          ? 'text-forest dark:text-[#86efac]'
                          : 'text-[#991b1b] dark:text-[#fca5a5]'
                      }`}
                    >
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Correct'
                        : 'Not quite — review the textbook explanation'}
                    </p>
                    <p className="text-sm leading-relaxed text-ink/90 dark:text-[#d6d3cd]">
                      {currentQuestion.explanation}
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted dark:text-[#a8a29e]">
                      Reference: Textbook {currentQuestion.pageRef}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-md bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest-hover dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
                  >
                    {currentIndex < activeQuestions.length - 1
                      ? 'Next Question'
                      : 'Finish Quiz'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

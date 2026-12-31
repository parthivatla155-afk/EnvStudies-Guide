import {
  BookOpen,
  ChevronsDownUp,
  ChevronsUpDown,
  Printer,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { type ChapterMeta, type StudyQuestion } from '../data';
import { QuestionCard } from './QuestionCard';

export type BankFilter =
  | 'all'
  | 'short'
  | 'essay'
  | 'case-study'
  | 'essential'
  | 'bookmarked'
  | 'unmastered';

interface StudyBankViewProps {
  chapters: ChapterMeta[];
  questions: StudyQuestion[];
  selectedChapterId: number | 'all';
  onSelectChapter: (chapterId: number | 'all') => void;
  activeFilter: BankFilter;
  onSelectFilter: (filter: BankFilter) => void;
  bookmarkedIds: string[];
  masteredIds: string[];
  onToggleBookmark: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onOpenPdfPage: (pdfPage: number) => void;
}

const FILTER_OPTIONS: { id: BankFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'short', label: 'Short Answer' },
  { id: 'essay', label: 'Essay' },
  { id: 'case-study', label: 'Case Study' },
  { id: 'essential', label: 'Essential' },
  { id: 'bookmarked', label: 'Bookmarked' },
  { id: 'unmastered', label: 'Unmastered' },
];

function matchesQuery(q: StudyQuestion, query: string): boolean {
  if (!query) return true;
  const haystacks: string[] = [
    q.number,
    q.question,
    q.quickSummary,
    q.pages,
    ...q.keyTerms,
  ];
  for (const sec of q.sections) {
    haystacks.push(sec.heading);
    if (sec.paragraphs) haystacks.push(...sec.paragraphs);
    if (sec.bullets) haystacks.push(...sec.bullets);
    if (sec.table) {
      if (sec.table.caption) haystacks.push(sec.table.caption);
      haystacks.push(...sec.table.headers);
      for (const row of sec.table.rows) {
        haystacks.push(...row);
      }
    }
  }
  if (q.caseStudies) {
    for (const cs of q.caseStudies) {
      haystacks.push(cs.title, cs.summary);
      if (cs.location) haystacks.push(cs.location);
    }
  }
  return haystacks.some((text) => text.toLowerCase().includes(query));
}

export function StudyBankView({
  chapters,
  questions,
  selectedChapterId,
  onSelectChapter,
  activeFilter,
  onSelectFilter,
  bookmarkedIds,
  masteredIds,
  onToggleBookmark,
  onToggleMastered,
  onOpenPdfPage,
}: StudyBankViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    questions.length > 0 ? [questions[0].id] : [],
  );

  const selectedChapter = useMemo(
    () =>
      selectedChapterId === 'all'
        ? null
        : chapters.find((ch) => ch.id === selectedChapterId) ?? null,
    [chapters, selectedChapterId],
  );

  const filteredQuestions = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (selectedChapterId !== 'all' && q.chapterId !== selectedChapterId) {
        return false;
      }
      if (activeFilter === 'short' && q.type !== 'short') return false;
      if (activeFilter === 'essay' && q.type !== 'essay') return false;
      if (activeFilter === 'case-study' && q.type !== 'case-study') return false;
      if (activeFilter === 'essential' && q.priority !== 'Essential') return false;
      if (activeFilter === 'bookmarked' && !bookmarkedIds.includes(q.id)) return false;
      if (activeFilter === 'unmastered' && masteredIds.includes(q.id)) return false;
      return matchesQuery(q, trimmed);
    });
  }, [questions, selectedChapterId, activeFilter, searchQuery, bookmarkedIds, masteredIds]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allVisibleExpanded =
    filteredQuestions.length > 0 &&
    filteredQuestions.every((q) => expandedIds.includes(q.id));

  const handleToggleExpandAll = () => {
    if (allVisibleExpanded) {
      const visibleSet = new Set(filteredQuestions.map((q) => q.id));
      setExpandedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      setExpandedIds((prev) => {
        const merged = new Set([...prev, ...filteredQuestions.map((q) => q.id)]);
        return Array.from(merged);
      });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    onSelectChapter('all');
    onSelectFilter('all');
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedChapterId !== 'all' ||
    activeFilter !== 'all';

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-paper-border pb-5 dark:border-[#2b312d]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest dark:text-[#86efac]">
            {selectedChapter ? `${selectedChapter.unitLabel} · ${selectedChapter.bookPages}` : 'Complete Archive · Units 1–6'}
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-4xl dark:text-[#f0eee9]">
            {selectedChapter ? selectedChapter.title : 'Study Bank'}
          </h1>
          {selectedChapter && (
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted dark:text-[#a8a29e]">
              {selectedChapter.overview}
            </p>
          )}
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          {selectedChapter && (
            <button
              type="button"
              onClick={() => onOpenPdfPage(selectedChapter.pdfStartPage)}
              className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open Chapter PDF
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleExpandAll}
            disabled={filteredQuestions.length === 0}
            className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
          >
            {allVisibleExpanded ? (
              <ChevronsDownUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronsUpDown className="h-3.5 w-3.5" />
            )}
            {allVisibleExpanded ? 'Collapse all' : 'Expand all'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#191c1a] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
        </div>
      </div>

      {/* Chapter Selector Tabs */}
      <div className="no-print space-y-4">
        <div
          role="tablist"
          aria-label="Filter by unit"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedChapterId === 'all'}
            onClick={() => onSelectChapter('all')}
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedChapterId === 'all'
                ? 'border-forest bg-forest text-white dark:border-[#2f855a] dark:bg-[#1f6f3f]'
                : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#161918] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
            }`}
          >
            All Units
          </button>
          {chapters.map((ch) => {
            const active = selectedChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectChapter(ch.id)}
                className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-forest bg-forest text-white dark:border-[#2f855a] dark:bg-[#1f6f3f]'
                    : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#161918] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
                }`}
              >
                {ch.unitLabel}: {ch.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Search + Filter Controls */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted dark:text-[#a8a29e]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, laws, tables, case studies..."
              aria-label="Search questions and answers"
              className="w-full rounded-md border border-paper-border bg-paper py-2 pr-9 pl-9 text-sm text-ink placeholder:text-ink-muted/75 focus:border-forest focus:outline-none dark:border-[#2b312d] dark:bg-[#161918] dark:text-[#f0eee9] dark:placeholder:text-[#8f8983] dark:focus:border-[#4ade80]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-ink-muted hover:text-ink dark:text-[#a8a29e] dark:hover:text-[#f0eee9]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectFilter(opt.id)}
                  className={`shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-forest/50 bg-forest-tint text-forest dark:border-[#4ade80]/50 dark:bg-[#1b2e22] dark:text-[#86efac]'
                      : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#161918] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Count Line */}
        <div className="flex items-center justify-between font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]">
          <span>
            Showing {filteredQuestions.length} of {questions.length} Q&amp;As
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 font-sans text-xs font-medium text-forest hover:underline dark:text-[#86efac]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-md border border-paper-border bg-paper-surface/40 px-6 py-12 text-center dark:border-[#2b312d] dark:bg-[#161918]">
          <p className="font-display text-lg font-medium text-ink dark:text-[#f0eee9]">
            No matching questions found
          </p>
          <p className="mt-1.5 text-sm text-ink-muted dark:text-[#a8a29e]">
            Try broadening your search keywords or clearing the active unit and category filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest-hover dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((item) => (
            <QuestionCard
              key={item.id}
              item={item}
              isExpanded={expandedIds.includes(item.id)}
              isBookmarked={bookmarkedIds.includes(item.id)}
              isMastered={masteredIds.includes(item.id)}
              onToggleExpand={() => toggleExpand(item.id)}
              onToggleBookmark={() => onToggleBookmark(item.id)}
              onToggleMastered={() => onToggleMastered(item.id)}
              onOpenPdfPage={onOpenPdfPage}
            />
          ))}
        </div>
      )}
    </div>
  );
}

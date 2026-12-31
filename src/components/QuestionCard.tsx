import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { type QuestionType, type StudyQuestion } from '../data';

interface QuestionCardProps {
  item: StudyQuestion;
  isExpanded: boolean;
  isBookmarked: boolean;
  isMastered: boolean;
  onToggleExpand: () => void;
  onToggleBookmark: () => void;
  onToggleMastered: () => void;
  onOpenPdfPage: (pdfPage: number) => void;
}

const TYPE_LABEL: Record<QuestionType, string> = {
  short: 'Short Answer',
  essay: 'Essay',
  'case-study': 'Case Study',
};

export function QuestionCard({
  item,
  isExpanded,
  isBookmarked,
  isMastered,
  onToggleExpand,
  onToggleBookmark,
  onToggleMastered,
  onOpenPdfPage,
}: QuestionCardProps) {
  return (
    <article
      className={`rounded-md border transition-colors ${
        isMastered
          ? 'border-forest/35 bg-paper dark:border-[#4ade80]/30 dark:bg-[#161a17]'
          : 'border-paper-border bg-paper dark:border-[#2b312d] dark:bg-[#161918]'
      }`}
    >
      <div className="p-5 sm:p-6">
        {/* Unboxed Archival Metadata Line (Zero-pill discipline) */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tabular-nums text-ink-muted sm:text-xs dark:text-[#a8a29e]">
            <span className="font-medium text-forest dark:text-[#86efac]">
              Q {item.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{TYPE_LABEL[item.type]}</span>
            <span aria-hidden="true">·</span>
            <span>{item.marks}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                item.priority === 'Essential'
                  ? 'font-medium text-ink dark:text-[#f0eee9]'
                  : ''
              }
            >
              {item.priority}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.pages}</span>
          </div>

          {isMastered && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-forest dark:text-[#86efac]">
              <Check className="h-3.5 w-3.5" />
              Mastered
            </span>
          )}
        </div>

        {/* Clickable Question Header */}
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          className="group mt-2.5 flex w-full items-start justify-between gap-4 text-left"
        >
          <h3 className="font-display text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-forest sm:text-xl dark:text-[#f0eee9] dark:group-hover:text-[#86efac]">
            {item.question}
          </h3>
          <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-paper-border text-ink-muted transition-colors group-hover:border-forest/40 group-hover:text-ink dark:border-[#2b312d] dark:text-[#a8a29e] dark:group-hover:border-[#4ade80]/40 dark:group-hover:text-[#f0eee9]">
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
        </button>

        {/* Quick Summary Preview */}
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted dark:text-[#b5b0a8]">
          {item.quickSummary}
        </p>

        {/* Action Strip */}
        <div className="no-print mt-4 flex flex-wrap items-center gap-2 border-t border-paper-border/80 pt-3.5 dark:border-[#2b312d]">
          <button
            type="button"
            onClick={onToggleExpand}
            className="inline-flex items-center gap-1.5 rounded border border-forest/30 bg-forest-tint px-2.5 py-1.5 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-white dark:border-[#4ade80]/30 dark:bg-[#1b2e22] dark:text-[#86efac] dark:hover:bg-[#1f6f3f] dark:hover:text-white"
          >
            {isExpanded ? 'Hide Answer' : 'Read Full Answer'}
          </button>

          <button
            type="button"
            onClick={onToggleMastered}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isMastered
                ? 'border-forest bg-forest text-white hover:bg-forest-hover dark:border-[#2f855a] dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]'
                : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            {isMastered ? 'Mastered' : 'Mark Mastered'}
          </button>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isBookmarked
                ? 'border-ink/30 bg-paper-surface text-ink dark:border-[#6a655e] dark:bg-[#262b28] dark:text-[#f0eee9]'
                : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isBookmarked ? 'currentColor' : 'none'}
            />
            {isBookmarked ? 'Saved' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={() => onOpenPdfPage(item.pdfPage)}
            className="ml-auto inline-flex items-center gap-1.5 rounded border border-paper-border bg-paper px-2.5 py-1.5 font-mono text-[11px] tabular-nums text-ink-muted transition-colors hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            View in PDF (p. {item.pdfPage})
          </button>
        </div>
      </div>

      {/* Expandable Answer Panel (Forced visible in @media print) */}
      <div
        className={`qa-answer-panel border-t border-paper-border bg-paper-surface/40 px-5 py-6 sm:px-6 dark:border-[#2b312d] dark:bg-[#121514] ${
          isExpanded ? 'block' : 'hidden'
        }`}
      >
        <div className="space-y-6">
          {item.sections.map((section, idx) => (
            <section key={`${item.id}-sec-${idx}`} className="space-y-3">
              <h4 className="text-sm font-semibold tracking-tight text-ink sm:text-[15px] dark:text-[#f0eee9]">
                {section.heading}
              </h4>

              {section.paragraphs?.map((para, pIdx) => (
                <p
                  key={`${item.id}-sec-${idx}-p-${pIdx}`}
                  className="text-sm leading-relaxed text-ink/90 sm:text-[15px] dark:text-[#d6d3cd]"
                >
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pl-5 text-sm leading-relaxed text-ink/90 marker:text-forest sm:text-[15px] dark:text-[#d6d3cd] dark:marker:text-[#4ade80]">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={`${item.id}-sec-${idx}-b-${bIdx}`} className="list-disc pl-1">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto pt-1">
                  <table className="w-full min-w-[460px] border-collapse border border-paper-border text-left text-xs sm:text-sm dark:border-[#2b312d]">
                    {section.table.caption && (
                      <caption className="mb-2 caption-top text-left font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-[#a8a29e]">
                        {section.table.caption}
                      </caption>
                    )}
                    <thead className="bg-paper-surface dark:bg-[#1e2220]">
                      <tr>
                        {section.table.headers.map((header, hIdx) => (
                          <th
                            key={`${item.id}-sec-${idx}-h-${hIdx}`}
                            scope="col"
                            className="border border-paper-border px-3 py-2 font-semibold text-ink dark:border-[#2b312d] dark:text-[#f0eee9]"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="tabular-nums">
                      {section.table.rows.map((row, rIdx) => (
                        <tr
                          key={`${item.id}-sec-${idx}-r-${rIdx}`}
                          className="odd:bg-paper even:bg-paper-surface/35 dark:odd:bg-[#151817] dark:even:bg-[#191d1b]"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={`${item.id}-sec-${idx}-r-${rIdx}-c-${cIdx}`}
                              className="border border-paper-border px-3 py-2 align-top text-ink/90 dark:border-[#2b312d] dark:text-[#d6d3cd]"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {/* Case Study Notes (Tinted hairline-bordered box — NO thick left border) */}
          {item.caseStudies && item.caseStudies.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-forest dark:text-[#86efac]">
                Textbook Case Studies
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {item.caseStudies.map((cs, csIdx) => (
                  <div
                    key={`${item.id}-cs-${csIdx}`}
                    className="rounded-md border border-forest/20 bg-forest-tint/70 p-4 dark:border-[#2d4a36] dark:bg-[#16221a]"
                  >
                    <p className="text-sm font-semibold text-ink dark:text-[#f0eee9]">
                      {cs.title}
                    </p>
                    {cs.location && (
                      <p className="mt-0.5 font-mono text-[11px] text-forest dark:text-[#86efac]">
                        {cs.location}
                      </p>
                    )}
                    <p className="mt-1.5 text-xs leading-relaxed text-ink/90 sm:text-sm dark:text-[#d6d3cd]">
                      {cs.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Unboxed Inline Key Terms */}
          {item.keyTerms.length > 0 && (
            <div className="border-t border-paper-border pt-4 dark:border-[#2b312d]">
              <p className="text-xs leading-relaxed text-ink-muted dark:text-[#a8a29e]">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink dark:text-[#f0eee9]">
                  Key Terms:{' '}
                </span>
                {item.keyTerms.join(' · ')}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

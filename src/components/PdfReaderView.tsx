import { Download, ExternalLink } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { PDF_PATH, type ChapterMeta } from '../data';

interface PdfReaderViewProps {
  chapters: ChapterMeta[];
  pdfPage: number;
  onChangePdfPage: (page: number) => void;
}

const MAX_PDF_PAGE = 362;

export function PdfReaderView({
  chapters,
  pdfPage,
  onChangePdfPage,
}: PdfReaderViewProps) {
  const [pageInput, setPageInput] = useState(String(pdfPage));

  useEffect(() => {
    setPageInput(String(pdfPage));
  }, [pdfPage]);

  const handleJumpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.min(Math.max(parsed, 1), MAX_PDF_PAGE);
      onChangePdfPage(clamped);
    }
  };

  const activeChapter = [...chapters]
    .reverse()
    .find((ch) => pdfPage >= ch.pdfStartPage);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-paper-border pb-5 dark:border-[#2b312d]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest dark:text-[#86efac]">
            Source Textbook · 362 Pages
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-4xl dark:text-[#f0eee9]">
            PDF Reference Reader
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted dark:text-[#a8a29e]">
            Textbook for Environmental Studies by Erach Bharucha (University Grants Commission, 2004).
          </p>
        </div>

        <a
          href={PDF_PATH}
          download="Environmental_Studies_Book.pdf"
          className="inline-flex items-center gap-1.5 rounded-md bg-forest px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-forest-hover dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
        >
          <Download className="h-3.5 w-3.5" />
          Download PDF
        </a>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-3 rounded-md border border-paper-border bg-paper-surface/45 p-3.5 lg:flex-row lg:items-center lg:justify-between dark:border-[#2b312d] dark:bg-[#161918]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangePdfPage(1)}
            className={`shrink-0 whitespace-nowrap rounded border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              pdfPage < (chapters[0]?.pdfStartPage ?? 30)
                ? 'border-forest bg-forest text-white dark:border-[#2f855a] dark:bg-[#1f6f3f]'
                : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
            }`}
          >
            Cover &amp; Syllabus
          </button>
          {chapters.map((ch) => {
            const isActive = activeChapter?.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onChangePdfPage(ch.pdfStartPage)}
                className={`shrink-0 whitespace-nowrap rounded border px-2.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                  isActive
                    ? 'border-forest bg-forest text-white dark:border-[#2f855a] dark:bg-[#1f6f3f]'
                    : 'border-paper-border bg-paper text-ink-muted hover:bg-paper-surface hover:text-ink dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#a8a29e] dark:hover:bg-[#232825] dark:hover:text-[#f0eee9]'
                }`}
              >
                {ch.unitLabel} (p. {ch.pdfStartPage})
              </button>
            );
          })}
        </div>

        <form onSubmit={handleJumpSubmit} className="flex shrink-0 items-center gap-2">
          <label
            htmlFor="pdf-page-input"
            className="font-mono text-xs tabular-nums text-ink-muted dark:text-[#a8a29e]"
          >
            PDF Page
          </label>
          <input
            id="pdf-page-input"
            type="number"
            min={1}
            max={MAX_PDF_PAGE}
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            className="w-20 rounded border border-paper-border bg-paper px-2.5 py-1.5 font-mono text-xs tabular-nums text-ink focus:border-forest focus:outline-none dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#f0eee9] dark:focus:border-[#4ade80]"
          />
          <button
            type="submit"
            className="rounded border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-paper-surface dark:border-[#2b312d] dark:bg-[#111312] dark:text-[#f0eee9] dark:hover:bg-[#232825]"
          >
            Go
          </button>
        </form>
      </div>

      {/* Embedded PDF Frame */}
      <div className="overflow-hidden rounded-md border border-paper-border bg-paper-surface dark:border-[#2b312d] dark:bg-[#161918]">
        <iframe
          key={pdfPage}
          src={`${PDF_PATH}#page=${pdfPage}`}
          title={`UGC Textbook for Environmental Studies — PDF page ${pdfPage}`}
          className="h-[78vh] w-full bg-white"
        />
      </div>

      {/* Fallback Note */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted dark:text-[#a8a29e]">
        <p className="font-mono tabular-nums">
          Currently viewing PDF page {pdfPage} of {MAX_PDF_PAGE}
          {activeChapter ? ` · ${activeChapter.unitLabel}: ${activeChapter.shortTitle}` : ''}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`${PDF_PATH}#page=${pdfPage}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-forest hover:underline dark:text-[#86efac]"
          >
            Open in new tab
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PDF_PATH}
            download="Environmental_Studies_Book.pdf"
            className="inline-flex items-center gap-1 font-medium text-forest hover:underline dark:text-[#86efac]"
          >
            Download copy
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

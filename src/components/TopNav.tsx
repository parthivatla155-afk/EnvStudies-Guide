import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type AppView = 'chapters' | 'bank' | 'quiz' | 'pdf';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onStartRevision: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'chapters', label: 'Chapters' },
  { id: 'bank', label: 'Study Bank' },
  { id: 'quiz', label: 'Quick Quiz' },
  { id: 'pdf', label: 'PDF Book' },
];

export function TopNav({ activeView, onNavigate, onStartRevision }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-paper-border bg-paper/95 backdrop-blur-sm dark:border-[#2b312d] dark:bg-[#111312]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('chapters')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-ink transition-colors hover:text-forest dark:text-[#f0eee9] dark:hover:text-[#86efac]"
        >
          EnvStudies Guide
        </button>

        {/* Center: Primary Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-forest dark:text-[#86efac]'
                    : 'text-ink-muted hover:text-ink dark:text-[#a8a29e] dark:hover:text-[#f0eee9]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-forest dark:bg-[#86efac]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartRevision();
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-md bg-forest px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-forest-hover sm:inline-flex dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
          >
            Start Revision
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-paper-border text-ink transition-colors hover:bg-paper-surface md:hidden dark:border-[#2b312d] dark:text-[#f0eee9] dark:hover:bg-[#191c1a]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-paper-border bg-paper px-4 py-3 md:hidden dark:border-[#2b312d] dark:bg-[#111312]">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-forest-tint text-forest dark:bg-[#1b2e22] dark:text-[#86efac]'
                      : 'text-ink-muted hover:bg-paper-surface hover:text-ink dark:text-[#a8a29e] dark:hover:bg-[#191c1a] dark:hover:text-[#f0eee9]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartRevision();
              }}
              className="mt-2 rounded-md bg-forest px-3 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-forest-hover dark:bg-[#1f6f3f] dark:hover:bg-[#25824a]"
            >
              Start Revision
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

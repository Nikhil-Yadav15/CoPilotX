import { useState } from 'react';
import { Menu, X, Plus, Download, Settings, Moon, Sun, Command } from 'lucide-react';
import { generateStrategyPack } from '../utils/pdfGenerator';

const Header = ({
  responses,
  startupIdea,
  darkMode = true,
  toggleDarkMode,
  isAnalyzing = false,
  onNewIdea,
  onSettings,
  onNotify,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const hasLiveKey = Boolean(import.meta.env.VITE_GOOGLE_KEY);

  const handleDownloadPack = async () => {
    const hasResponses = Object.values(responses).some((response) => response && response.trim());

    if (!hasResponses) {
      onNotify?.('Generate at least one brief before exporting the strategy pack.', 'info');
      return;
    }

    setIsDownloading(true);
    try {
      await generateStrategyPack(responses, startupIdea || 'No startup idea provided');
      onNotify?.('Strategy pack downloaded.', 'success');
    } catch (error) {
      console.error('Error generating strategy pack:', error);
      onNotify?.('Failed to export strategy pack.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded-app bg-brand text-brand-on flex items-center justify-center shrink-0">
              <Command className="w-4 h-4" strokeWidth={2} />
            </div>
            <span className="text-base font-semibold tracking-tight text-ink">
              CoPilotX
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-app text-xs font-medium border border-line bg-subtle text-ink-secondary">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isAnalyzing
                    ? 'bg-brand animate-pulse'
                    : hasLiveKey
                      ? 'bg-emerald-600 dark:bg-emerald-400'
                      : 'bg-amber-600 dark:bg-amber-400'
                }`}
              />
              {isAnalyzing ? 'Running' : hasLiveKey ? 'Gemini Connected' : 'Demo Workspace'}
            </span>
          </div>

          {/* Desktop Actions */}
          <nav className="hidden md:flex items-center gap-2" aria-label="Workspace actions">
            <button
              type="button"
              onClick={onNewIdea}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-sm font-medium rounded-app border border-line bg-surface text-ink hover:bg-subtle transition-colors"
            >
              <Plus className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
              New pitch
            </button>

            <button
              type="button"
              onClick={handleDownloadPack}
              disabled={isDownloading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-sm font-medium rounded-app border border-line bg-surface text-ink hover:bg-subtle disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isDownloading ? (
                <>
                  <span className="subtle-spinner w-3.5 h-3.5" />
                  Exporting
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
                  Export pack
                </>
              )}
            </button>

            <div className="w-px h-5 bg-line mx-1" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 min-w-[36px] min-h-[36px] rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
            </button>

            <button
              type="button"
              onClick={onSettings}
              aria-label="Workspace settings"
              className="p-2 min-w-[36px] min-h-[36px] rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              <Settings className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </nav>

          {/* Mobile Menu Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-app border border-line bg-surface text-ink-secondary"
            >
              {darkMode ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-app border border-line bg-surface text-ink"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-line py-3 space-y-2">
            <button
              type="button"
              onClick={() => {
                onNewIdea();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 w-full px-3 min-h-[44px] text-sm font-medium rounded-app border border-line bg-surface text-ink hover:bg-subtle"
            >
              <Plus className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
              New pitch
            </button>
            <button
              type="button"
              onClick={() => {
                handleDownloadPack();
                setIsMobileMenuOpen(false);
              }}
              disabled={isDownloading}
              className="flex items-center gap-2 w-full px-3 min-h-[44px] text-sm font-medium rounded-app border border-line bg-surface text-ink hover:bg-subtle disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
              {isDownloading ? 'Exporting...' : 'Export strategy pack'}
            </button>
            <button
              type="button"
              onClick={() => {
                onSettings();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 w-full px-3 min-h-[44px] text-sm font-medium rounded-app border border-line bg-surface text-ink hover:bg-subtle"
            >
              <Settings className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
              Settings
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

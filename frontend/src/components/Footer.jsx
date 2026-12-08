import { Moon, Sun } from 'lucide-react';

const Footer = ({ darkMode, toggleDarkMode }) => {
  return (
    <footer className="border-t border-line bg-surface mt-auto">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ink-muted">
          <div className="flex items-center gap-2">
            <span className="font-medium text-ink">CoPilotX</span>
            <span>·</span>
            <span>Executive Strategy Workspace</span>
          </div>

          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()}</span>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" strokeWidth={1.75} /> : <Moon className="w-3.5 h-3.5" strokeWidth={1.75} />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

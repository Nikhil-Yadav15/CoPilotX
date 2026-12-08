import { useState, useEffect } from 'react';
import { X, Download, Trash2, AlertTriangle } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose, darkMode, toggleDarkMode, onNotify }) => {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('copilotx_notifications');
    return saved !== null ? saved === 'true' : true;
  });
  const [autoSave, setAutoSave] = useState(() => {
    const saved = localStorage.getItem('copilotx_autoSave');
    return saved !== null ? saved === 'true' : true;
  });
  const [analyticsLevel, setAnalyticsLevel] = useState(() => {
    return localStorage.getItem('copilotx_analyticsLevel') || 'detailed';
  });
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    localStorage.setItem('copilotx_notifications', String(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('copilotx_autoSave', String(autoSave));
  }, [autoSave]);

  useEffect(() => {
    localStorage.setItem('copilotx_analyticsLevel', analyticsLevel);
  }, [analyticsLevel]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setConfirmClear(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClearData = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    localStorage.clear();
    onNotify?.('Local workspace data cleared.', 'info');
    setTimeout(() => window.location.reload(), 400);
  };

  const handleExportData = () => {
    const data = {
      preferences: {
        darkMode,
        notifications,
        autoSave,
        analyticsLevel,
      },
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `copilotx-settings-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify?.('Settings exported.', 'success');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => {
          setConfirmClear(false);
          onClose();
        }}
      />

      <div className="relative w-full max-w-lg rounded-panel border border-line bg-elevated p-5 sm:p-6 shadow-xl max-h-[90dvh] overflow-y-auto overscroll-contain">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="settings-title" className="text-lg font-semibold tracking-tight text-ink">
              Workspace settings
            </h2>
            <p className="text-sm text-ink-secondary">
              Preferences are stored locally in your browser.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmClear(false);
              onClose();
            }}
            aria-label="Close settings"
            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Theme */}
          <div className="rounded-app border border-line bg-surface p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-ink">Dark appearance</div>
              <div className="text-xs text-ink-secondary">
                Toggle between light paper and dark workspace surfaces
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              onClick={toggleDarkMode}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                darkMode ? 'bg-brand' : 'bg-line-strong'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Analysis options */}
          <div className="rounded-app border border-line bg-surface p-4 space-y-4">
            <div>
              <label htmlFor="detail-level" className="text-sm font-medium text-ink block mb-1.5">
                Brief depth
              </label>
              <select
                id="detail-level"
                value={analyticsLevel}
                onChange={(e) => setAnalyticsLevel(e.target.value)}
                className="w-full px-3 py-2 min-h-[40px] rounded-app border border-line bg-canvas text-sm text-ink focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              >
                <option value="basic">Concise summary</option>
                <option value="detailed">Standard executive brief</option>
                <option value="comprehensive">Comprehensive deep-dive</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div>
                <div className="text-sm font-medium text-ink">Save pitch history</div>
                <div className="text-xs text-ink-secondary">
                  Keep recent analyses accessible in the sidebar
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoSave}
                onClick={() => setAutoSave(!autoSave)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  autoSave ? 'bg-brand' : 'bg-line-strong'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    autoSave ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div>
                <div className="text-sm font-medium text-ink">Status notifications</div>
                <div className="text-xs text-ink-secondary">
                  Show toast confirmations for completed briefs and exports
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={notifications}
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  notifications ? 'bg-brand' : 'bg-line-strong'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Data actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleExportData}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-app border border-line bg-surface text-sm font-medium text-ink hover:bg-subtle transition-colors"
            >
              <Download className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
              Export settings
            </button>

            <button
              type="button"
              onClick={handleClearData}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-app border text-sm font-medium transition-colors ${
                confirmClear
                  ? 'border-rose-600 bg-rose-600 text-white hover:bg-rose-700'
                  : 'border-line bg-surface text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30'
              }`}
            >
              {confirmClear ? (
                <AlertTriangle className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Trash2 className="w-4 h-4" strokeWidth={1.75} />
              )}
              {confirmClear ? 'Confirm clear all' : 'Clear local data'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;

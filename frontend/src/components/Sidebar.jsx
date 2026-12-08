import { CheckCircle2, Circle, History, Briefcase, Cpu, Megaphone, Landmark } from 'lucide-react';

const ROLE_ITEMS = [
  { key: 'CEO', label: 'CEO', scope: 'Vision & GTM', icon: Briefcase },
  { key: 'CTO', label: 'CTO', scope: 'Architecture & MVP', icon: Cpu },
  { key: 'CMO', label: 'CMO', scope: 'Positioning & Growth', icon: Megaphone },
  { key: 'CFO', label: 'CFO', scope: 'Unit Economics', icon: Landmark },
];

const Sidebar = ({
  responses = {},
  loadingStates = {},
  history = [],
  activeTab = 'ALL',
  onSelectHistory,
  onSelectAgent,
}) => {
  const completedCount = ROLE_ITEMS.filter((r) => Boolean(responses[r.key])).length;

  return (
    <aside aria-label="Workspace sidebar" className="space-y-6 lg:sticky lg:top-20">
      {/* Executive Coverage */}
      <section className="rounded-panel border border-line bg-surface p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-secondary">
            Brief Coverage
          </h2>
          <span className="text-xs font-mono tabular-nums text-ink-muted">
            {completedCount}/4
          </span>
        </div>

        <div className="w-full h-1 rounded-full bg-subtle overflow-hidden mb-3">
          <div
            className="h-full bg-brand transition-all duration-300"
            style={{ width: `${(completedCount / 4) * 100}%` }}
          />
        </div>

        <div className="space-y-1">
          {ROLE_ITEMS.map(({ key, label, scope, icon: Icon }) => {
            const isLoading = Boolean(loadingStates[key]);
            const isReady = Boolean(responses[key]) && !isLoading;
            const isSelected = activeTab === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectAgent?.(key)}
                className={`w-full flex items-center justify-between px-2.5 py-2 min-h-[44px] rounded-app text-left transition-colors ${
                  isSelected
                    ? 'bg-brand-tint text-brand-text'
                    : 'hover:bg-subtle text-ink'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-brand-text' : 'text-ink-secondary'
                    }`}
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium leading-tight">{label}</div>
                    <div className="text-xs text-ink-muted truncate">{scope}</div>
                  </div>
                </div>

                {isLoading ? (
                  <span className="subtle-spinner w-4 h-4 shrink-0" />
                ) : isReady ? (
                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0" strokeWidth={1.75} />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-line-strong shrink-0" strokeWidth={1.75} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Saved Pitches */}
      <section className="rounded-panel border border-line bg-surface p-4">
        <div className="flex items-center gap-2 mb-3">
          <History className="w-4 h-4 text-ink-secondary" strokeWidth={1.75} />
          <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-secondary">
            Recent Pitches
          </h2>
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-ink-muted leading-relaxed">
            Analyzed concepts are saved here so you can compare or revisit them later.
          </p>
        ) : (
          <div className="space-y-1.5 max-h-64 overflow-y-auto overscroll-contain">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHistory?.(item)}
                className="w-full text-left px-2.5 py-2 min-h-[44px] rounded-app border border-transparent hover:border-line hover:bg-subtle transition-colors"
              >
                <p className="text-xs font-medium text-ink line-clamp-2 leading-snug">
                  {item.idea}
                </p>
                <span className="text-[11px] font-mono tabular-nums text-ink-muted mt-1 block">
                  {new Date(item.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </aside>
  );
};

export default Sidebar;

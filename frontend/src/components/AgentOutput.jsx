import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import AgentCard from './AgentCard';

const TABS = [
  { id: 'ALL', label: 'All briefs' },
  { id: 'CEO', label: 'CEO' },
  { id: 'CTO', label: 'CTO' },
  { id: 'CMO', label: 'CMO' },
  { id: 'CFO', label: 'CFO' },
];

const AgentOutput = ({
  responses,
  responseSources = {},
  loadingStates,
  startupIdea,
  activeTab,
  onTabChange,
  onRegenerate,
  onNotify,
}) => {
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  const visibleAgents =
    activeTab === 'ALL' ? ['CEO', 'CTO', 'CMO', 'CFO'] : [activeTab];

  return (
    <section aria-labelledby="briefs-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 id="briefs-heading" className="text-lg font-semibold tracking-tight text-ink">
            Executive briefs
          </h2>
          <p className="text-sm text-ink-secondary">
            Review every discipline side by side or focus on a single role.
          </p>
        </div>

        {/* Layout Mode Toggle */}
        <div
          className="inline-flex self-start sm:self-auto p-1 rounded-app border border-line bg-subtle"
          role="group"
          aria-label="Layout mode"
        >
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="Stacked list layout"
            aria-pressed={viewMode === 'list'}
            className={`p-1.5 min-w-[34px] min-h-[34px] flex items-center justify-center rounded-[6px] transition-colors ${
              viewMode === 'list'
                ? 'bg-surface text-ink border border-line shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <List className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Responsive grid layout"
            aria-pressed={viewMode === 'grid'}
            className={`p-1.5 min-w-[34px] min-h-[34px] flex items-center justify-center rounded-[6px] transition-colors ${
              viewMode === 'grid'
                ? 'bg-surface text-ink border border-line shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <LayoutGrid className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Role Filter Tabs (horizontally scrollable on narrow phones) */}
      <div className="overflow-x-auto pb-1">
        <div
          role="tablist"
          aria-label="Filter briefs by executive role"
          className="inline-flex gap-1 p-1 rounded-app border border-line bg-subtle min-w-max"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 min-h-[34px] text-xs sm:text-sm font-medium rounded-[6px] transition-colors ${
                  isActive
                    ? 'bg-surface text-ink border border-line shadow-sm'
                    : 'text-ink-secondary hover:text-ink border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brief Cards */}
      <div
        className={
          viewMode === 'grid' && activeTab === 'ALL'
            ? 'briefs-grid-auto'
            : 'grid grid-cols-1 gap-4'
        }
      >
        {visibleAgents.map((agent) => (
          <AgentCard
            key={agent}
            agent={agent}
            isLoading={loadingStates[agent]}
            response={responses[agent]}
            source={responseSources[agent]}
            startupIdea={startupIdea}
            forceExpanded={activeTab !== 'ALL'}
            onRegenerate={onRegenerate}
            onNotify={onNotify}
          />
        ))}
      </div>
    </section>
  );
};

export default AgentOutput;

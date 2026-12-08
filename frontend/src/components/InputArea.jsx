import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

const STARTER_IDEAS = [
  {
    label: 'Local farm marketplace',
    idea: 'A mobile platform connecting urban households directly with regional organic farms for scheduled weekly produce boxes.',
  },
  {
    label: 'Kubernetes incident copilot',
    idea: 'An autonomous SRE tool that correlates Kubernetes logs, recent deploys, and metrics to draft safe rollback pull requests.',
  },
  {
    label: 'Cloud FinOps monitor',
    idea: 'Real-time cloud spend governance for seed-to-Series B teams that flags idle GPU clusters and automates commitment savings.',
  },
  {
    label: 'Cohort micro-learning',
    idea: 'A B2B learning platform where senior engineers publish 5-minute interactive daily architecture drills for product teams.',
  },
];

const InputArea = ({ onSubmit }) => {
  const [idea, setIdea] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idea.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(idea.trim());
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="composer-heading"
      className="rounded-panel border border-line bg-surface p-5 sm:p-6"
    >
      <div className="mb-4">
        <h2 id="composer-heading" className="text-lg font-semibold tracking-tight text-ink">
          Startup concept
        </h2>
        <p className="text-sm text-ink-secondary">
          Describe the problem, customer, and wedge. Four parallel briefs will be drafted below.
        </p>
      </div>

      {/* Starter examples */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-ink-muted mr-1">Examples:</span>
        {STARTER_IDEAS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setIdea(item.idea)}
            className="text-xs px-2.5 py-1 min-h-[28px] rounded-app border border-line bg-subtle text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <label htmlFor="startup-idea" className="sr-only">
            Startup idea description
          </label>
          <textarea
            id="startup-idea"
            rows={4}
            maxLength={500}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="w-full px-3.5 py-3 text-base sm:text-sm rounded-app border border-line bg-canvas text-ink placeholder:text-ink-muted resize-y focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors"
            placeholder="Example: A freight dispatch platform for independent regional carriers with instant invoice factoring..."
          />
          <div
            className={`mt-1.5 flex items-center justify-between text-xs ${
              idea.length > 450 ? 'text-amber-600 dark:text-amber-400' : 'text-ink-muted'
            }`}
          >
            <span>Runs CEO, CTO, CMO, and CFO analyses in parallel</span>
            <span className="font-mono tabular-nums">{idea.length}/500</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
          <button
            type="submit"
            disabled={!idea.trim() || isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-app bg-brand text-brand-on text-sm font-medium hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand/40 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <>
                <span className="subtle-spinner w-4 h-4 border-brand-on/30 border-t-brand-on" />
                <span>Generating briefs...</span>
              </>
            ) : (
              <>
                <span>Analyze idea</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </>
            )}
          </button>

          {idea.trim() && (
            <button
              type="button"
              onClick={() => setIdea('')}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-app border border-line bg-surface text-sm font-medium text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
              Clear
            </button>
          )}
        </div>
      </form>
    </section>
  );
};

export default InputArea;

import { useState, useEffect } from 'react';
import {
  ChevronDown,
  RefreshCw,
  Briefcase,
  Cpu,
  Megaphone,
  Landmark,
  Copy,
  Check,
  FileDown,
} from 'lucide-react';
import TypewriterEffect from './TypewriterEffect';
import { generateAgentPDF } from '../utils/pdfGenerator';

const agentIcons = {
  CEO: Briefcase,
  CTO: Cpu,
  CMO: Megaphone,
  CFO: Landmark,
};

const agentMeta = {
  CEO: {
    title: 'CEO — Strategy & GTM',
    subtitle: 'Market positioning, distribution wedge, and core risks',
  },
  CTO: {
    title: 'CTO — Architecture & MVP',
    subtitle: 'System design, stack selection, and security posture',
  },
  CMO: {
    title: 'CMO — Growth & Brand',
    subtitle: 'Messaging, acquisition channels, and retention loops',
  },
  CFO: {
    title: 'CFO — Finance & Model',
    subtitle: 'Pricing tiers, unit economics, and 12-month runway',
  },
};

const AgentCard = ({
  agent,
  isLoading,
  response,
  source,
  startupIdea,
  onRegenerate,
  onNotify,
  forceExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(forceExpanded);
  const [copied, setCopied] = useState(false);

  const IconComponent = agentIcons[agent] || Briefcase;
  const meta = agentMeta[agent] || agentMeta.CEO;

  useEffect(() => {
    if (forceExpanded || response || isLoading) {
      setIsExpanded(true);
    }
  }, [response, isLoading, forceExpanded]);

  const handleCopy = async () => {
    if (!response) return;
    try {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      onNotify?.(`${agent} brief copied.`, 'success');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify?.('Failed to copy text.', 'error');
    }
  };

  const handleExportPDF = () => {
    if (!response) return;
    const doc = generateAgentPDF(agent, response, startupIdea || 'Startup Idea');
    doc.save(`${agent}_Strategy_Analysis.pdf`);
    onNotify?.(`${agent} PDF downloaded.`, 'success');
  };

  return (
    <article
      id={`agent-card-${agent}`}
      className="brief-host rounded-panel border border-line bg-surface scroll-mt-20 min-w-0"
    >
      {/* Card Header */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className="w-full text-left p-4 sm:p-5 hover:bg-subtle/60 transition-colors rounded-panel"
      >
        <div className="brief-header-layout">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-app border border-line bg-subtle flex items-center justify-center shrink-0 mt-0.5">
              <IconComponent className="w-4 h-4 text-ink" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {meta.title}
              </h3>
              <p className="text-xs text-ink-secondary line-clamp-1">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-app border ${
                isLoading
                  ? 'border-brand/40 bg-brand-tint text-brand-text'
                  : response
                    ? 'border-line bg-subtle text-ink'
                    : 'border-line bg-canvas text-ink-muted'
              }`}
            >
              {isLoading
                ? 'Drafting'
                : response
                  ? source === 'ai'
                    ? 'Ready · AI'
                    : source === 'simulated'
                      ? 'Ready · Simulated'
                      : 'Ready'
                  : 'Idle'}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-ink-muted transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              strokeWidth={1.75}
            />
          </div>
        </div>
      </button>

      {/* Card Body */}
      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 border-t border-line pt-4">
          {isLoading ? (
            <div className="space-y-3 py-2" aria-busy="true">
              <div className="h-3.5 rounded bg-subtle w-3/4 animate-pulse" />
              <div className="h-3.5 rounded bg-subtle w-5/6 animate-pulse" />
              <div className="h-3.5 rounded bg-subtle w-2/3 animate-pulse" />
              <div className="flex items-center gap-2 pt-2 text-xs text-ink-muted">
                <span className="subtle-spinner w-3.5 h-3.5" />
                <span>Drafting {agent} brief...</span>
              </div>
            </div>
          ) : response ? (
            <div className="space-y-4">
              <div className="rounded-app border border-line bg-canvas p-4 sm:p-5 overflow-x-auto">
                <TypewriterEffect text={response} speed={12} chunkSize={18} />
              </div>

              <div className="brief-actions-row">
                <button
                  type="button"
                  onClick={() => onRegenerate(agent)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Regenerate
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-brand" strokeWidth={1.75} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                  )}
                  {copied ? 'Copied' : 'Copy markdown'}
                </button>

                <button
                  type="button"
                  onClick={handleExportPDF}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Export PDF
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-ink-muted py-3">
              Submit a startup concept above to generate the {agent} brief.
            </p>
          )}
        </div>
      )}
    </article>
  );
};

export default AgentCard;

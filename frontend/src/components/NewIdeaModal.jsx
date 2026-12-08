import { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

const NewIdeaModal = ({ isOpen, onClose, onSubmit }) => {
  const [idea, setIdea] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        setIdea('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idea.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(idea.trim());
      setIdea('');
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setIdea('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-idea-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-xl rounded-panel border border-line bg-elevated p-5 sm:p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="new-idea-title" className="text-lg font-semibold tracking-tight text-ink">
              New startup pitch
            </h2>
            <p className="text-sm text-ink-secondary">
              Replace the current workspace with a fresh four-role analysis.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="modal-idea-input" className="sr-only">
              Startup pitch
            </label>
            <textarea
              id="modal-idea-input"
              rows={5}
              maxLength={1000}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              className="w-full px-3.5 py-3 text-base sm:text-sm rounded-app border border-line bg-canvas text-ink placeholder:text-ink-muted resize-y focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors"
              placeholder="Describe the target customer, core product, and business model..."
            />
            <div className="mt-1.5 text-right text-xs font-mono tabular-nums text-ink-muted">
              {idea.length}/1000
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 min-h-[44px] rounded-app border border-line bg-surface text-sm font-medium text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!idea.trim() || isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-app bg-brand text-brand-on text-sm font-medium hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <>
                  <span className="subtle-spinner w-4 h-4 border-brand-on/30 border-t-brand-on" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <span>Analyze idea</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewIdeaModal;

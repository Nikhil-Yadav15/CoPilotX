import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const TypewriterEffect = ({ text, speed = 12, chunkSize = 18 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCurrentIndex(text.length);
    } else {
      setCurrentIndex(0);
    }
  }, [text]);

  useEffect(() => {
    if (currentIndex >= text.length) return;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => Math.min(prev + chunkSize, text.length));
    }, speed);

    return () => clearTimeout(timer);
  }, [currentIndex, text, speed, chunkSize]);

  const isStreaming = currentIndex < text.length;
  const visibleText = text.slice(0, currentIndex);

  return (
    <div>
      <div className="agent-markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{visibleText}</ReactMarkdown>
      </div>
      {isStreaming && (
        <div className="mt-4 pt-3 border-t border-line flex items-center justify-between gap-3">
          <span className="text-xs text-ink-muted font-mono">Writing brief...</span>
          <button
            type="button"
            onClick={() => setCurrentIndex(text.length)}
            className="text-xs font-medium px-2.5 py-1 min-h-[28px] rounded-app border border-line bg-surface text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
          >
            Show full text
          </button>
        </div>
      )}
    </div>
  );
};

export default TypewriterEffect;

import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const toastIcons = {
  success: { icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400' },
  error: { icon: AlertCircle, color: 'text-rose-600 dark:text-rose-400' },
  info: { icon: Info, color: 'text-brand-text' },
};

const ToastContainer = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const meta = toastIcons[toast.type] || toastIcons.info;
        const Icon = meta.icon;
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-2.5 rounded-panel px-3.5 py-3 border border-line bg-elevated text-ink shadow-md"
          >
            <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${meta.color}`} strokeWidth={1.75} />
            <p className="text-sm leading-snug flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-app text-ink-muted hover:text-ink transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;

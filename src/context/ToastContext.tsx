import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const toastStyles: Record<ToastType, { bg: string; border: string; icon: typeof CheckCircle2 }> = {
  success: { bg: 'bg-green-50 dark:bg-green-900/30', border: 'border-green-500', icon: CheckCircle2 },
  error: { bg: 'bg-red-50 dark:bg-red-900/30', border: 'border-red-500', icon: AlertCircle },
  info: { bg: 'bg-blue-50 dark:bg-blue-900/30', border: 'border-blue-500', icon: Info },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3" role="region" aria-label="Toast notifications">
        {toasts.map((toast) => {
          const style = toastStyles[toast.type];
          const Icon = style.icon;
          return (
            <div
              key={toast.id}
              className={`flex items-center gap-3 rounded-xl border-l-4 ${style.bg} ${style.border} px-4 py-3 shadow-lg animate-slide-in max-w-sm`}
              role="alert"
            >
              <Icon className={`h-5 w-5 shrink-0 ${toast.type === 'success' ? 'text-green-600' : toast.type === 'error' ? 'text-red-600' : 'text-blue-600'}`} />
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100 flex-1">{toast.message}</p>
              <button onClick={() => removeToast(toast.id)} aria-label="Dismiss notification" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

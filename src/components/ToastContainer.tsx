import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useApp } from '@/store';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => {
        const Icon = toast.type === 'success' ? CheckCircle : toast.type === 'error' ? XCircle : Info;
        const color = toast.type === 'success' ? 'text-green-500' : toast.type === 'error' ? 'text-red-500' : 'text-blue-500';
        return (
          <div
            key={toast.id}
            className="flex items-center gap-3 rounded-xl bg-white shadow-lg border border-gray-100 px-4 py-3 animate-slide-in-right dark:bg-zinc-800 dark:border-zinc-700 dark:shadow-black/40"
          >
            <Icon className={`h-5 w-5 ${color} flex-shrink-0`} />
            <p className="text-sm font-medium text-gray-900 dark:text-white flex-1">
              {toast.message}
            </p>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

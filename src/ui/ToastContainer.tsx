import { useToastStore } from '../stores';

const typeStyles = {
  success: 'border-l-blue-600 bg-white',
  error: 'border-l-red-600 bg-white',
  info: 'border-l-gray-400 bg-white',
};

const iconColors = {
  success: 'text-blue-600',
  error: 'text-red-600',
  info: 'text-gray-400',
};

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center border-l-4 px-4 py-3 shadow-lg rounded-r-lg animate-in slide-in-from-bottom-2 fade-in duration-300 max-w-sm ${typeStyles[toast.type]}`}
          role="alert"
        >
          <svg
            className={`mr-3 h-5 w-5 shrink-0 ${iconColors[toast.type]}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {toast.type === 'success' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            ) : toast.type === 'error' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            )}
          </svg>
          <span className="flex-1 text-sm font-medium text-gray-900">
            {toast.message}
          </span>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-3 text-gray-400 hover:text-gray-600"
            aria-label="닫기"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}

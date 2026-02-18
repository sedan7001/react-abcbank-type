import React from 'react';

interface ErrorMessageProps {
  message: string;
  variant?: 'inline' | 'toast';
  onDismiss?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  variant = 'inline',
  onDismiss,
  className = '',
}) => {
  if (!message) return null;

  const variants = {
    inline:
      'bg-red-50 text-red-700 border border-red-100 rounded-lg p-3 text-sm flex items-start',
    toast:
      'fixed bottom-4 right-4 bg-white text-gray-900 border-l-4 border-red-600 shadow-lg rounded-r-lg p-4 flex items-center z-50 animate-in slide-in-from-bottom-2 fade-in duration-300 max-w-sm',
  };

  return (
    <div className={`${variants[variant]} ${className}`} role="alert">
      <svg
        className={`mr-2 h-5 w-5 shrink-0 ${variant === 'inline' ? 'text-red-500' : 'text-red-600'}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span className="flex-1 font-medium">{message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="ml-3 text-gray-400 hover:text-gray-600 focus:outline-none"
          aria-label="닫기"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

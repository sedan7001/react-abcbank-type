import React from 'react';

interface CardProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  className?: string;
  headerAction?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  variant = 'default',
  className = '',
  headerAction,
}) => {
  const variants = {
    default: 'bg-white border border-gray-100 shadow-sm',
    outlined: 'bg-transparent border border-gray-200',
    elevated: 'bg-white shadow-md border-transparent',
  };

  return (
    <div
      className={`overflow-hidden rounded-lg ${variants[variant]} ${className}`}
    >
      {(title || subtitle || headerAction) && (
        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-4">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};

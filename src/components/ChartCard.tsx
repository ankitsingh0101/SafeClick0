import { type ReactNode } from 'react';

export default function ChartCard({
  title,
  subtitle,
  children,
  className = '',
  ariaLabel,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div className={`card p-5 ${className}`} role="region" aria-label={ariaLabel ?? title}>
      <div className="mb-4">
        <h3 className="text-base font-semibold text-navy-800 dark:text-white">{title}</h3>
        {subtitle && <p className="text-sm text-gray-400 dark:text-gray-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

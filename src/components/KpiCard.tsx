import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { KpiData } from '@/lib/mockData';

const accentStyles = {
  blue: 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400',
  green: 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  red: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400',
};

export default function KpiCard({ kpi }: { kpi: KpiData }) {
  const { t } = useTranslation();
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[kpi.icon] ?? Icons.Circle;

  return (
    <div className="card p-5 hover:shadow-md transition-shadow animate-fade-up" role="region" aria-label={t(kpi.labelKey)}>
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentStyles[kpi.accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {kpi.trend && (
          <span className={`flex items-center gap-1 text-sm font-medium ${kpi.trendUp ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
            {kpi.trendUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {kpi.trend}
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold text-navy-800 dark:text-white">{kpi.value}</p>
      <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{t(kpi.labelKey)}</p>
      <p className="text-xs text-gray-400 dark:text-gray-500">{t(kpi.sublabelKey)}</p>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import * as Icons from 'lucide-react';
import { Star, TrendingUp, TrendingDown, Quote } from 'lucide-react';
import { CardGridSkeleton } from '@/components/Skeletons';
import { beneficiaryGroups, feedbackFeed, topScamsMonth } from '@/lib/mockData';

export default function CommunityImpactPage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <CardGridSkeleton count={4} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-white">{t('community.title')}</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500">{t('community.subtitle')}</p>
      </div>

      {/* Beneficiary groups */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {beneficiaryGroups.map((group) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[group.icon] ?? Icons.Circle;
          const groupLabel = t(`groups.${group.group}`);
          return (
            <div key={group.id} className="card p-5 hover:shadow-md transition-shadow animate-fade-up">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 dark:bg-navy-900/30 text-navy-600 dark:text-navy-300 shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-navy-800 dark:text-white">{groupLabel}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{t(`community.groups.${group.group}.description`)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div>
                      <p className="text-2xl font-bold text-navy-800 dark:text-white">{group.count.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-gray-400">{t('common.members')}</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
                    <div>
                      <p className="text-lg font-bold text-green-600 dark:text-green-400">{group.completionRate}%</p>
                      <p className="text-xs text-gray-400">{t('common.completion')}</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
                    <div>
                      <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">{t(`community.groups.${group.group}.stat`)}</p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-green-500 transition-all duration-700"
                      style={{ width: `${group.completionRate}%` }}
                      role="progressbar"
                      aria-valuenow={group.completionRate}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={t('community.completionAria', { group: groupLabel })}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Feedback feed */}
        <div className="card p-5">
          <h3 className="text-base font-semibold text-navy-800 dark:text-white mb-4">{t('community.feedbackTitle')}</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
            {feedbackFeed.map((fb) => (
              <div key={fb.id} className="rounded-xl border border-gray-100 dark:border-gray-800 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 text-sm font-semibold">
                      {fb.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{fb.name}</p>
                      <p className="text-xs text-gray-400">{t(`groups.${fb.group}`)} · {fb.city}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5" aria-label={t('community.starsAria', { rating: fb.rating })}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < fb.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />
                    ))}
                  </div>
                </div>
                <div className="mt-2 flex items-start gap-2">
                  <Quote className="h-4 w-4 text-gray-300 dark:text-gray-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t(`community.feedback.${fb.id}`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top reported scams this month */}
        <div className="card p-5">
          <h3 className="text-base font-semibold text-navy-800 dark:text-white mb-4">{t('community.topScamsTitle')}</h3>
          <div className="space-y-3">
            {topScamsMonth.map((scam, idx) => (
              <div key={scam.id} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-bold text-gray-500 dark:text-gray-400 shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{t(`categories.${scam.type}`)}</p>
                  <p className="text-xs text-gray-400">{scam.reports} {t('common.reports')}</p>
                </div>
                <div className="h-2 w-24 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0">
                  <div
                    className={`h-full rounded-full ${scam.trendUp ? 'bg-red-400' : 'bg-green-400'}`}
                    style={{ width: `${(scam.reports / 400) * 100}%` }}
                  />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-medium ${scam.trendUp ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                  {scam.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {scam.trend}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

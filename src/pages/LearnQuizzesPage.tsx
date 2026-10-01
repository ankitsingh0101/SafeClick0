import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import * as Icons from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import ChartCard from '@/components/ChartCard';
import { CardGridSkeleton, TableSkeleton } from '@/components/Skeletons';
import { useToast } from '@/context/ToastContext';
import { learnModules, quizResults, quizScoreComparison } from '@/lib/mockData';

export default function LearnQuizzesPage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <CardGridSkeleton count={6} />
        <TableSkeleton />
      </div>
    );
  }

  const localizedQuizComparison = quizScoreComparison.map((d) => ({
    ...d,
    moduleLabel: t(`learn.quizModules.${d.moduleKey}`),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-white">{t('learn.title')}</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500">{t('learn.subtitle')}</p>
      </div>

      {/* Module cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {learnModules.map((mod) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[mod.icon] ?? Icons.Circle;
          const title = t(`learn.modules.${mod.id}.title`);
          return (
            <div key={mod.id} className="card p-5 hover:shadow-md transition-shadow animate-fade-up">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-navy-800 dark:text-white">{title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{t(`learn.modules.${mod.id}.description`)}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-gray-500 dark:text-gray-400">{mod.completed} / {mod.lessons} {t('common.lessons')}</span>
                  <span className="font-semibold text-brand-600 dark:text-brand-400">{mod.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      mod.progress === 100 ? 'bg-green-500' : mod.progress >= 50 ? 'bg-brand-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${mod.progress}%` }}
                    role="progressbar"
                    aria-valuenow={mod.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={t('learn.progressAria', { title })}
                  />
                </div>
              </div>
              <button
                onClick={() => showToast(
                  mod.progress === 100 ? t('learn.moduleCompleted') : t('learn.moduleContinuing', { title }),
                  'info'
                )}
                className="mt-4 w-full rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-2 text-sm font-medium transition-colors"
              >
                {mod.progress === 100 ? t('learn.reviewModule') : mod.progress === 0 ? t('learn.startModule') : t('learn.continue')}
              </button>
            </div>
          );
        })}
      </div>

      {/* Before vs After chart */}
      <ChartCard title={t('learn.quizScoresTitle')} subtitle={t('learn.quizScoresSub')} ariaLabel={t('learn.quizScoresTitle')}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={localizedQuizComparison} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="moduleLabel" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={70} />
            <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid #e5e7eb', fontSize: '0.875rem' }} />
            <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
            <Bar dataKey="before" name={t('learn.beforeTraining')} fill="#B0BEC5" radius={[4, 4, 0, 0]} />
            <Bar dataKey="after" name={t('learn.afterTraining')} fill="#1E88E5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Quiz results table */}
      <div className="card p-5">
        <h3 className="text-base font-semibold text-navy-800 dark:text-white mb-4">{t('learn.quizResultsTitle')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 text-left">
                <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('learn.tableUser')}</th>
                <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('learn.tableGroup')}</th>
                <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('learn.tableModule')}</th>
                <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('learn.tableBefore')}</th>
                <th className="pb-2 pr-3 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('learn.tableAfter')}</th>
                <th className="pb-2 font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase">{t('learn.tableImprovement')}</th>
              </tr>
            </thead>
            <tbody>
              {quizResults.map((quiz) => {
                const improvement = quiz.scoreAfter - quiz.scoreBefore;
                return (
                  <tr key={quiz.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                    <td className="py-2.5 pr-3">
                      <p className="font-medium">{quiz.user}</p>
                      <p className="text-xs text-gray-400">{quiz.date}</p>
                    </td>
                    <td className="py-2.5 pr-3 text-gray-600 dark:text-gray-400">{t(`groups.${quiz.group}`)}</td>
                    <td className="py-2.5 pr-3 text-gray-600 dark:text-gray-400">{t(`learn.modules.${quiz.moduleKey}.title`)}</td>
                    <td className="py-2.5 pr-3 text-gray-500">{quiz.scoreBefore}%</td>
                    <td className="py-2.5 pr-3 font-semibold text-brand-600 dark:text-brand-400">{quiz.scoreAfter}%</td>
                    <td className="py-2.5">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${improvement >= 40 ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'}`}>
                        +{improvement}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

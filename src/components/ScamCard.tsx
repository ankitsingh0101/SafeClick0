import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';
import RiskBadge from './RiskBadge';
import type { ScamEntry } from '@/lib/mockData';

export default function ScamCard({ scam, onWhatToDo }: { scam: ScamEntry; onWhatToDo: (scam: ScamEntry) => void }) {
  const { t } = useTranslation();
  const title = t(`scams.${scam.id}.title`);
  return (
    <div className="card p-5 flex flex-col hover:shadow-md transition-shadow animate-fade-up">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-navy-800 dark:text-white leading-snug">{title}</h3>
        <RiskBadge risk={scam.risk} />
      </div>
      <p className="mt-1 text-xs font-medium text-brand-600 dark:text-brand-400">{t(`categories.${scam.category}`)}</p>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">{t(`scams.${scam.id}.description`)}</p>
      <button
        onClick={() => onWhatToDo(scam)}
        className="mt-4 flex items-center gap-2 rounded-lg bg-brand-50 dark:bg-brand-900/30 px-3 py-2 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900/50 transition-colors w-fit"
        aria-label={`${t('common.whatToDo')} ${title}`}
      >
        <AlertCircle className="h-4 w-4" />
        {t('common.whatToDo')}
      </button>
    </div>
  );
}

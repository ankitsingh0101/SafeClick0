import { useTranslation } from 'react-i18next';
import { ShieldCheck, AlertTriangle, ShieldX } from 'lucide-react';
import type { RiskLevel } from '@/lib/mockData';

const riskConfig: Record<RiskLevel, { key: string; classes: string; icon: typeof ShieldCheck }> = {
  safe: { key: 'risk.safe', classes: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400', icon: ShieldCheck },
  suspicious: { key: 'risk.suspicious', classes: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400', icon: AlertTriangle },
  scam: { key: 'risk.scam', classes: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400', icon: ShieldX },
};

export default function RiskBadge({ risk, size = 'sm' }: { risk: RiskLevel; size?: 'sm' | 'md' }) {
  const { t } = useTranslation();
  const cfg = riskConfig[risk];
  const Icon = cfg.icon;
  const sizeClass = size === 'md' ? 'px-3 py-1.5 text-sm' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${cfg.classes} ${sizeClass}`}>
      <Icon className={size === 'md' ? 'h-4 w-4' : 'h-3 w-3'} />
      {t(cfg.key)}
    </span>
  );
}

import { X, ShieldCheck, AlertTriangle, ShieldX } from 'lucide-react';
import RiskBadge from './RiskBadge';
import type { ScamEntry } from '@/lib/mockData';

const stepIcon = [ShieldCheck, AlertTriangle, ShieldX, ShieldCheck, AlertTriangle];

export default function SideSheet({ scam, onClose }: { scam: ScamEntry | null; onClose: () => void }) {
  if (!scam) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-50" onClick={onClose} aria-hidden="true" />
      <aside
        className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl overflow-y-auto animate-slide-in"
        role="dialog"
        aria-label={`Steps for ${scam.title}`}
      >
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-5 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-navy-800 dark:text-white">What should I do?</h2>
            <p className="text-sm text-gray-400">{scam.title}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Close panel">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 py-4">
          <div className="flex items-center gap-2 mb-4">
            <RiskBadge risk={scam.risk} size="md" />
            <span className="text-sm text-gray-400">{scam.category}</span>
          </div>

          <ol className="space-y-4">
            {scam.steps.map((step, idx) => {
              const Icon = stepIcon[idx % stepIcon.length];
              return (
                <li key={idx} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-start gap-2">
                      <Icon className="h-4 w-4 text-brand-500 mt-0.5 shrink-0" />
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{step}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-3">
            <p className="text-sm font-semibold text-red-700 dark:text-red-400">Emergency? Call 1930</p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">National Cyber Crime Helpline — available 24/7</p>
          </div>
        </div>
      </aside>
    </>
  );
}

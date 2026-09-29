import { useState } from 'react';
import { Link2, ShieldCheck, AlertTriangle, ShieldX, Lock, CheckCircle2 } from 'lucide-react';
import RiskBadge from '@/components/RiskBadge';
import { useToast } from '@/context/ToastContext';
import { checkLink, type LinkCheckResult } from '@/lib/mockData';

const riskGaugeConfig = {
  safe: { icon: ShieldCheck, color: '#43A047', bg: 'bg-green-50 dark:bg-green-900/20', label: 'Safe' },
  suspicious: { icon: AlertTriangle, color: '#FB8C00', bg: 'bg-amber-50 dark:bg-amber-900/20', label: 'Suspicious' },
  scam: { icon: ShieldX, color: '#E53935', bg: 'bg-red-50 dark:bg-red-900/20', label: 'Scam' },
};

export default function LinkCheckerPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<LinkCheckResult | null>(null);
  const [checking, setChecking] = useState(false);
  const { showToast } = useToast();

  const handleCheck = () => {
    if (!input.trim()) {
      showToast('Please enter a link or message to check', 'error');
      return;
    }
    setChecking(true);
    setTimeout(() => {
      setResult(checkLink(input));
      setChecking(false);
      showToast('Check complete', 'success');
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-white">Link & Message Checker</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500">Paste a suspicious link or message to check if it is safe</p>
      </div>

      {/* Privacy note */}
      <div className="flex items-start gap-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-4 py-3">
        <Lock className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
        <p className="text-sm text-blue-700 dark:text-blue-300">Never share your OTP, PIN or password. We do not store what you paste.</p>
      </div>

      {/* Input */}
      <div className="card p-6 space-y-4">
        <label htmlFor="checker-input" className="text-sm font-semibold text-navy-800 dark:text-white">
          Paste a URL or message
        </label>
        <textarea
          id="checker-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. http://bit.ly/free-recharge-offer or 'Your account will be blocked. Click here to verify KYC now!'"
          rows={5}
          aria-label="Link or message to check"
          className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm focus:border-brand-500 outline-none transition-colors resize-none"
        />
        <button
          onClick={handleCheck}
          disabled={checking}
          className="flex items-center gap-2 rounded-lg bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed px-5 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          <Link2 className="h-4 w-4" />
          {checking ? 'Checking...' : 'Check'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="card p-6 animate-fade-up space-y-5">
          {/* Risk gauge */}
          <div className={`flex items-center gap-4 rounded-xl ${riskGaugeConfig[result.risk].bg} px-5 py-4`}>
            {(() => {
              const cfg = riskGaugeConfig[result.risk];
              const Icon = cfg.icon;
              return (
                <>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: cfg.color + '20' }}>
                    <Icon className="h-7 w-7" style={{ color: cfg.color }} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Risk Assessment</p>
                    <p className="text-2xl font-bold" style={{ color: cfg.color }}>{cfg.label}</p>
                  </div>
                  <div className="ml-auto">
                    <RiskBadge risk={result.risk} size="md" />
                  </div>
                </>
              );
            })()}
          </div>

          {/* Reasons */}
          {result.reasons.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-navy-800 dark:text-white mb-2">Why this rating?</h3>
              <ul className="space-y-2">
                {result.reasons.map((reason, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gray-400 shrink-0" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Actions */}
          {result.actions.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-navy-800 dark:text-white mb-2">Recommended actions</h3>
              <ul className="space-y-2">
                {result.actions.map((action, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-brand-500 mt-0.5 shrink-0" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

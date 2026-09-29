import { useState } from 'react';
import { Bell, User, Type, Globe, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import type { Language } from '@/lib/mockData';

const textSizes = [
  { value: 'normal', label: 'Normal', sample: 'Aa' },
  { value: 'large', label: 'Large', sample: 'Aa' },
  { value: 'xlarge', label: 'Extra Large', sample: 'Aa' },
] as const;

export default function SettingsPage() {
  const { language, setLanguage, textSize, setTextSize, t } = useApp();
  const { showToast } = useToast();

  const [notifications, setNotifications] = useState({
    scamAlerts: true,
    weeklyProgress: true,
    newContent: false,
    communityUpdates: true,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast('Notification preference updated', 'success');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500">Manage your profile, preferences and notifications</p>
      </div>

      {/* Profile */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <User className="h-5 w-5 text-brand-500" />
          <h3 className="text-base font-semibold text-navy-800 dark:text-white">Profile</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white text-xl font-bold">
            A
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-400 uppercase">Name</label>
              <input
                type="text"
                defaultValue="Admin User"
                className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-3 py-2 text-sm focus:border-brand-500 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-400 uppercase">Email</label>
              <input
                type="email"
                defaultValue="admin@safeclick.in"
                className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-3 py-2 text-sm focus:border-brand-500 outline-none transition-colors"
              />
            </div>
          </div>
        </div>
        <button
          onClick={() => showToast('Profile saved successfully', 'success')}
          className="mt-4 rounded-lg bg-brand-500 hover:bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors"
        >
          Save Profile
        </button>
      </div>

      {/* Language */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="h-5 w-5 text-brand-500" />
          <h3 className="text-base font-semibold text-navy-800 dark:text-white">{t.language}</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {(['en', 'hi'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => { setLanguage(lang); showToast('Language updated', 'success'); }}
              className={`flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
                language === lang
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {lang === 'en' ? 'English' : 'हिन्दी'}
              {language === lang && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Text size */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Type className="h-5 w-5 text-brand-500" />
          <h3 className="text-base font-semibold text-navy-800 dark:text-white">{t.textSize}</h3>
        </div>
        <p className="text-sm text-gray-400 mb-3">Choose a text size that is comfortable to read. This scales the entire interface.</p>
        <div className="grid grid-cols-3 gap-3">
          {textSizes.map((ts) => (
            <button
              key={ts.value}
              onClick={() => { setTextSize(ts.value); showToast('Text size updated', 'success'); }}
              className={`flex flex-col items-center gap-2 rounded-lg border px-4 py-4 transition-colors ${
                textSize === ts.value
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <span className={`font-bold ${ts.value === 'normal' ? 'text-base' : ts.value === 'large' ? 'text-lg' : 'text-xl'}`}>
                {ts.sample}
              </span>
              <span className="text-sm font-medium">{ts.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="h-5 w-5 text-brand-500" />
          <h3 className="text-base font-semibold text-navy-800 dark:text-white">{t.notifications}</h3>
        </div>
        <div className="space-y-3">
          {[
            { key: 'scamAlerts', label: 'Scam Alerts', desc: 'Get notified about new scam patterns in your area' },
            { key: 'weeklyProgress', label: 'Weekly Progress', desc: 'Summary of your learning progress each week' },
            { key: 'newContent', label: 'New Content', desc: 'When new modules or quizzes are added' },
            { key: 'communityUpdates', label: 'Community Updates', desc: 'Local community awareness drives and events' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between gap-4 py-1">
              <div className="flex-1">
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
              <button
                onClick={() => toggleNotification(item.key as keyof typeof notifications)}
                className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${
                  notifications[item.key as keyof typeof notifications] ? 'bg-brand-500' : 'bg-gray-300 dark:bg-gray-700'
                }`}
                role="switch"
                aria-checked={notifications[item.key as keyof typeof notifications]}
                aria-label={item.label}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    notifications[item.key as keyof typeof notifications] ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


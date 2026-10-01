import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard, BookOpen, Link2, GraduationCap, Users, CalendarDays, Settings, ShieldCheck, X,
} from 'lucide-react';

const navItems = [
  { to: '/', key: 'nav.overview', icon: LayoutDashboard },
  { to: '/scam-library', key: 'nav.scamLibrary', icon: BookOpen },
  { to: '/link-checker', key: 'nav.linkChecker', icon: Link2 },
  { to: '/learn', key: 'nav.learnQuizzes', icon: GraduationCap },
  { to: '/community', key: 'nav.community', icon: Users },
  { to: '/community-events', key: 'events.nav', icon: CalendarDays },
  { to: '/settings', key: 'nav.settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useTranslation();

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-navy-800 dark:bg-navy-900 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        aria-label={t('common.mainNav')}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold text-white leading-tight">{t('app.name')}</p>
              <p className="text-[10px] text-navy-200 leading-tight">{t('app.tagline')}</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-white" aria-label={t('topbar.closeMenu')}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-brand-500 text-white' : 'text-navy-100 hover:bg-navy-700 hover:text-white'}`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                {t(item.key)}
              </NavLink>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-navy-700">
          <p className="text-xs text-navy-200">{t('app.slogan')}</p>
        </div>
      </aside>
    </>
  );
}

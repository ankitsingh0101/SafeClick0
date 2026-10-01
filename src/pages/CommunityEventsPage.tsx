import { type FormEvent, type ReactNode, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, ChevronDown, Download, FileText, Image, MapPin, Presentation, ShieldAlert, Users, X } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { communityEvents, eventToolkit, pastCommunityEvents, type CommunityEvent, type EventAudience, type EventLanguage } from '@/lib/mockData';

const audiences: EventAudience[] = ['Senior Citizens', 'Small Merchants', 'Digital Service Users', 'Local Community'];
const languages: EventLanguage[] = ['English', 'Hindi', 'English & Hindi'];
const toolkitIcons = { Presentation, Image, ClipboardCheck: FileText, ShieldAlert };

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm font-medium text-gray-700 dark:text-gray-300"><span className="mb-1.5 block">{label}</span>{children}</label>;
}

const inputClass = 'w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-3 py-2.5 text-sm outline-none focus:border-brand-500';

export default function CommunityEventsPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [city, setCity] = useState('All');
  const [audience, setAudience] = useState<'All' | EventAudience>('All');
  const [language, setLanguage] = useState<'All' | EventLanguage>('All');
  const [modal, setModal] = useState<'register' | 'host' | 'volunteer' | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CommunityEvent | null>(null);

  const cities = useMemo(() => ['All', ...Array.from(new Set(communityEvents.map((event) => event.city)))], []);
  const filteredEvents = communityEvents.filter((event) =>
    (city === 'All' || event.city === city) &&
    (audience === 'All' || event.audience === audience) &&
    (language === 'All' || event.language === language)
  );

  const closeModal = () => { setModal(null); setSelectedEvent(null); };
  const submit = (event: FormEvent<HTMLFormElement>, messageKey: string) => {
    event.preventDefault();
    showToast(t(messageKey), 'success');
    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-800 dark:text-white">{t('events.title')}</h1>
          <p className="text-sm text-gray-400 dark:text-gray-500">{t('events.subtitle')}</p>
        </div>
        <button onClick={() => setModal('host')} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors">
          <CalendarDays className="h-4 w-4" /> {t('events.hostButton')}
        </button>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{t('events.privacyNote')}</p>
      </div>

      <section className="space-y-4">
        <div><h2 className="text-lg font-bold text-navy-800 dark:text-white">{t('events.upcomingTitle')}</h2><p className="text-sm text-gray-400">{t('events.upcomingSubtitle')}</p></div>
        <div className="card grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
          <FilterSelect label={t('events.filters.city')} value={city} options={cities} onChange={setCity} allLabel={t('events.filters.allCities')} />
          <FilterSelect label={t('events.filters.audience')} value={audience} options={['All', ...audiences]} onChange={(value) => setAudience(value as 'All' | EventAudience)} allLabel={t('events.filters.allAudiences')} translate={(value) => value === 'All' ? t('events.filters.allAudiences') : t(`events.audiences.${value}`)} />
          <FilterSelect label={t('events.filters.language')} value={language} options={['All', ...languages]} onChange={(value) => setLanguage(value as 'All' | EventLanguage)} allLabel={t('events.filters.allLanguages')} translate={(value) => value === 'All' ? t('events.filters.allLanguages') : t(`events.languages.${value}`)} />
        </div>
        {filteredEvents.length === 0 ? <div className="card p-10 text-center text-sm text-gray-500">{t('events.noResults')}</div> : <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredEvents.map((event) => <EventCard key={event.id} event={event} onRegister={() => { setSelectedEvent(event); setModal('register'); }} onReport={() => showToast(t('events.reported'), 'info')} />)}</div>}
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-5"><div className="mb-4 flex items-center gap-3"><div className="rounded-xl bg-green-50 p-3 text-green-600 dark:bg-green-900/30 dark:text-green-400"><Users className="h-5 w-5" /></div><div><h2 className="font-bold text-navy-800 dark:text-white">{t('events.volunteerTitle')}</h2><p className="text-sm text-gray-400">{t('events.volunteerSubtitle')}</p></div></div><button onClick={() => setModal('volunteer')} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">{t('events.joinVolunteer')}</button></div>
        <div className="card p-5"><div className="mb-4 flex items-center gap-3"><div className="rounded-xl bg-brand-50 p-3 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400"><Download className="h-5 w-5" /></div><div><h2 className="font-bold text-navy-800 dark:text-white">{t('events.toolkitTitle')}</h2><p className="text-sm text-gray-400">{t('events.toolkitSubtitle')}</p></div></div><div className="grid grid-cols-2 gap-3">{eventToolkit.map((item) => { const Icon = toolkitIcons[item.icon as keyof typeof toolkitIcons] ?? FileText; return <button key={item.id} onClick={() => showToast(t('events.download'), 'info')} className="rounded-lg border border-gray-100 p-3 text-left hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-800 dark:hover:bg-gray-800"><Icon className="mb-2 h-5 w-5 text-brand-500" /><p className="text-sm font-semibold">{t(item.titleKey)}</p><p className="mt-1 text-xs text-gray-400">{t(item.descriptionKey)}</p><span className="mt-2 inline-block text-xs font-semibold text-brand-600">{t('events.download')}</span></button>; })}</div></div>
      </section>

      <section className="card overflow-hidden"><div className="border-b border-gray-100 p-5 dark:border-gray-800"><h2 className="font-bold text-navy-800 dark:text-white">{t('events.pastTitle')}</h2><p className="text-sm text-gray-400">{t('events.pastSubtitle')}</p></div><div className="divide-y divide-gray-100 dark:divide-gray-800">{pastCommunityEvents.map((event) => <div key={event.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold text-navy-800 dark:text-white">{t(event.titleKey)}</p><p className="mt-1 flex items-center gap-1 text-sm text-gray-400"><MapPin className="h-3.5 w-3.5" />{event.city} · {event.date}</p></div><div className="flex gap-4 text-sm"><span className="text-gray-500">{t('events.attendees', { count: event.attendees })}</span><span className="font-semibold text-green-600">{t('events.improvement', { count: event.improvement })}</span></div></div>)}</div></section>

      {modal && <Modal title={modal === 'register' ? t('events.registerTitle') : modal === 'host' ? t('events.hostTitle') : t('events.volunteerTitle')} subtitle={modal === 'register' ? t('events.registerSubtitle') : modal === 'host' ? t('events.hostSubtitle') : t('events.volunteerSubtitle')} onClose={closeModal}>
        {modal === 'register' && <form onSubmit={(event) => submit(event, 'events.registrationSuccess')} className="space-y-4"><p className="rounded-lg bg-gray-50 p-3 text-sm font-medium dark:bg-gray-800">{selectedEvent ? t(selectedEvent.titleKey) : ''}</p><Field label={t('events.name')}><input className={inputClass} required /></Field><Field label={t('events.mobile')}><input className={inputClass} type="tel" required /></Field><SubmitButton label={t('events.confirmRegistration')} /></form>}
        {modal === 'host' && <form onSubmit={(event) => submit(event, 'events.reviewSuccess')} className="grid grid-cols-1 gap-4 sm:grid-cols-2"><Field label={t('events.formTitle')}><input className={inputClass} required /></Field><Field label={t('events.formDate')}><input className={inputClass} type="date" required /></Field><Field label={t('events.formCity')}><input className={inputClass} required /></Field><SelectField label={t('events.formAudience')} options={audiences} translate={(value) => t(`events.audiences.${value}`)} /><SelectField label={t('events.formLanguage')} options={languages} translate={(value) => t(`events.languages.${value}`)} /><Field label={t('events.formDescription')}><textarea className={inputClass} rows={4} placeholder={t('events.descriptionPlaceholder')} required /></Field><div className="sm:col-span-2 flex justify-end"><SubmitButton label={t('events.submitForReview')} /></div></form>}
        {modal === 'volunteer' && <form onSubmit={(event) => submit(event, 'events.volunteerSuccess')} className="space-y-4"><Field label={t('events.name')}><input className={inputClass} required /></Field><Field label={t('events.formCity')}><input className={inputClass} required /></Field><Field label={t('events.languagesYouKnow')}><input className={inputClass} required /></Field><Field label={t('events.howHelp')}><textarea className={inputClass} rows={4} placeholder={t('events.helpPlaceholder')} required /></Field><SubmitButton label={t('events.joinVolunteer')} /></form>}
      </Modal>}
    </div>
  );
}

function FilterSelect({ label, value, options, onChange, allLabel, translate = (option: string) => option }: { label: string; value: string; options: string[]; onChange: (value: string) => void; allLabel: string; translate?: (value: string) => string }) {
  return <label className="relative block text-sm font-medium text-gray-700 dark:text-gray-300"><span className="mb-1.5 block">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>{options.map((option) => <option key={option} value={option}>{option === 'All' ? allLabel : translate(option)}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 text-gray-400" /></label>;
}

function SelectField({ label, options, translate }: { label: string; options: string[]; translate: (value: string) => string }) {
  return <Field label={label}><select className={inputClass} required defaultValue=""><option value="" disabled>{label}</option>{options.map((option) => <option key={option}>{translate(option)}</option>)}</select></Field>;
}

function EventCard({ event, onRegister, onReport }: { event: CommunityEvent; onRegister: () => void; onReport: () => void }) {
  const { t } = useTranslation();
  return <div className="card flex flex-col p-5 hover:shadow-md transition-shadow"><div className="mb-4 flex items-start justify-between gap-3"><div className="rounded-xl bg-brand-50 p-3 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400"><CalendarDays className="h-5 w-5" /></div><span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">{t('events.seatsLeft', { count: event.seatsLeft })}</span></div><h3 className="text-base font-bold text-navy-800 dark:text-white">{t(event.titleKey)}</h3><div className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400"><p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-500" />{event.date}</p><p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-500" />{event.city}</p><p><strong>{t('events.language')}:</strong> {t(`events.languages.${event.language}`)}</p><p><strong>{t('events.audience')}:</strong> {t(`events.audiences.${event.audience}`)}</p><p><strong>{t('events.organiser')}:</strong> {t(event.organiserKey)}</p></div><div className="mt-auto pt-5"><button onClick={onRegister} className="w-full rounded-lg bg-brand-500 px-3 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">{t('events.register')}</button><button onClick={onReport} className="mt-2 w-full rounded-lg px-3 py-2 text-xs font-medium text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20">{t('events.report')}</button></div></div>;
}

function Modal({ title, subtitle, onClose, children }: { title: string; subtitle: string; onClose: () => void; children: ReactNode }) {
  const { t } = useTranslation();
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"><div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900"><div className="mb-5 flex items-start justify-between gap-4"><div><h2 className="text-xl font-bold text-navy-800 dark:text-white">{title}</h2><p className="mt-1 text-sm text-gray-400">{subtitle}</p></div><button onClick={onClose} aria-label={t('events.cancel')} className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"><X className="h-5 w-5" /></button></div>{children}<button onClick={onClose} className="mt-3 text-sm text-gray-400 hover:text-gray-600">{t('events.cancel')}</button></div></div>;
}

function SubmitButton({ label }: { label: string }) {
  return <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">{label}</button>;
}

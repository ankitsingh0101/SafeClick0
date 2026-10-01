import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '@/lib/i18n';

type TextSize = 'normal' | 'large' | 'xlarge';
type Language = 'en' | 'hi';

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const textSizeClass: Record<TextSize, string> = {
  normal: 'text-base',
  large: 'text-lg',
  xlarge: 'text-xl',
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('safeclick-lang') as Language) || 'en';
  });
  const [textSize, setTextSize] = useState<TextSize>('normal');
  const { i18n: i18nInstance } = useTranslation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.remove('text-scale-normal', 'text-scale-large', 'text-scale-xlarge');
    document.documentElement.classList.add(`text-scale-${textSize}`);
  }, [textSize]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleTheme = () => setTheme((p) => (p === 'light' ? 'dark' : 'light'));

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('safeclick-lang', lang);
    i18nInstance.changeLanguage(lang);
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, language, setLanguage, textSize, setTextSize }}>
      <div className={textSizeClass[textSize]}>{children}</div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export { i18n };

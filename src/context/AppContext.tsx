import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { translations, type Language } from '@/lib/mockData';

type TextSize = 'normal' | 'large' | 'xlarge';

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  t: (typeof translations)[Language];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const textSizeClass: Record<TextSize, string> = {
  normal: 'text-base',
  large: 'text-lg',
  xlarge: 'text-xl',
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<Language>('en');
  const [textSize, setTextSize] = useState<TextSize>('normal');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.remove('text-scale-normal', 'text-scale-large', 'text-scale-xlarge');
    document.documentElement.classList.add(`text-scale-${textSize}`);
  }, [textSize]);

  const toggleTheme = () => setTheme((p) => (p === 'light' ? 'dark' : 'light'));

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        setLanguage,
        textSize,
        setTextSize,
        t: translations[language],
      }}
    >
      <div className={textSizeClass[textSize]}>{children}</div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

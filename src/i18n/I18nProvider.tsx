import * as SecureStore from 'expo-secure-store';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  getCachedAutoTranslation,
  hasVietnameseChars,
  normalizeAutoKey,
  queueAutoTranslation,
  subscribeAutoTranslations,
} from './autoTranslate';
import { translateViToEn, type AppLanguage } from './translations';

const LANGUAGE_KEY = 'smarttravel.language';

interface I18nValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
  /** Dịch chuỗi Tiếng Việt sang ngôn ngữ hiện tại */
  t: (viText: string) => string;
}

const I18nContext = createContext<I18nValue>({
  lang: 'vi',
  setLang: () => undefined,
  toggleLang: () => undefined,
  t: (text) => text,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>('vi');
  const [autoVersion, setAutoVersion] = useState(0);
  const userChangedRef = useRef(false);
  const langRef = useRef<AppLanguage>(lang);
  langRef.current = lang;

  useEffect(() => {
    let active = true;
    SecureStore.getItemAsync(LANGUAGE_KEY)
      .then((saved) => {
        if (!active || userChangedRef.current) return;
        if (saved === 'en' || saved === 'vi') {
          langRef.current = saved;
          setLangState(saved);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (lang !== 'en') return;
    return subscribeAutoTranslations(() => setAutoVersion((v) => v + 1));
  }, [lang]);

  const setLang = useCallback((next: AppLanguage) => {
    userChangedRef.current = true;
    langRef.current = next;
    setLangState(next);
    void SecureStore.setItemAsync(LANGUAGE_KEY, next).catch(() => undefined);
  }, []);

  const toggleLang = useCallback(() => {
    const next: AppLanguage = langRef.current === 'vi' ? 'en' : 'vi';
    setLang(next);
  }, [setLang]);

  const t = useCallback(
    (viText: string) => {
      void autoVersion;
      if (lang !== 'en') return viText;
      const staticHit = translateViToEn(viText);
      if (staticHit !== viText) return staticHit;
      const key = normalizeAutoKey(viText);
      if (!hasVietnameseChars(key)) return viText;
      const cached = getCachedAutoTranslation(key);
      if (cached !== undefined) return cached;
      queueAutoTranslation(key);
      return viText;
    },
    [lang, autoVersion],
  );

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, setLang, toggleLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}

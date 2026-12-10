import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { DisplayCurrency, SupportedLocale } from '@/src/types/education';
import { getLocaleConfig, resolveSupportedLocale } from './i18n';

interface AppContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
  locale: SupportedLocale;
  setLocale: (loc: SupportedLocale) => void;
  currency: DisplayCurrency;
  setCurrency: (curr: DisplayCurrency) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function detectLocaleFromSearch(searchStr: string): SupportedLocale | null {
  try {
    const params = new URLSearchParams(searchStr);
    const langParam = params.get('lang') || params.get('hl');
    if (langParam) return resolveSupportedLocale(langParam);
  } catch {
    // ignore invalid query strings
  }
  return null;
}

function appendLocaleToHref(to: string, locale: SupportedLocale): string {
  if (locale === 'en' || !to.startsWith('/')) return to;
  const hashIdx = to.indexOf('#');
  const hashPart = hashIdx >= 0 ? to.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? to.slice(0, hashIdx) : to;
  const qIdx = withoutHash.indexOf('?');
  const pathPart = qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash;
  const searchPart = qIdx >= 0 ? withoutHash.slice(qIdx + 1) : '';
  const params = new URLSearchParams(searchPart);
  if (params.has('lang') || params.has('hl')) return to;
  params.set('lang', locale);
  const qs = params.toString();
  return `${pathPart || '/'}${qs ? `?${qs}` : ''}${hashPart}`;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  );
  const [search, setSearch] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.search || '' : ''
  );
  const [locale, setLocaleState] = useState<SupportedLocale>(() => {
    if (typeof window !== 'undefined') {
      const fromQuery = detectLocaleFromSearch(window.location.search || '');
      if (fromQuery) return fromQuery;
    }
    return 'en';
  });
  const [currency, setCurrency] = useState<DisplayCurrency>('USD');

  useEffect(() => {
    const cfg = getLocaleConfig(locale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = cfg.code;
      document.documentElement.dir = cfg.dir;
    }
  }, [locale]);

  useEffect(() => {
    const onPopState = () => {
      const nextSearch = window.location.search || '';
      setPathname(window.location.pathname || '/');
      setSearch(nextSearch);
      const fromQuery = detectLocaleFromSearch(nextSearch);
      setLocaleState(fromQuery ?? 'en');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLocale = useCallback((loc: SupportedLocale) => {
    setLocaleState(loc);
    const cfg = getLocaleConfig(loc);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = cfg.code;
      document.documentElement.dir = cfg.dir;
    }
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.delete('hl');
      if (loc === 'en') {
        params.delete('lang');
      } else {
        params.set('lang', loc);
      }
      const qs = params.toString();
      const nextSearch = qs ? `?${qs}` : '';
      const nextUrl = `${window.location.pathname || '/'}${nextSearch}${window.location.hash || ''}`;
      window.history.replaceState({}, '', nextUrl);
      setSearch(nextSearch);
    }
  }, []);

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return;
      if (to.startsWith('http://') || to.startsWith('https://')) {
        window.open(to, '_blank', 'noopener,noreferrer');
        return;
      }
      const hashIdx = to.indexOf('#');
      const hashPart = hashIdx >= 0 ? to.slice(hashIdx) : '';
      const withoutHash = hashIdx >= 0 ? to.slice(0, hashIdx) : to;
      const [nextPath, nextQuery] = withoutHash.split('?');
      const normalizedPath = nextPath || '/';
      const params = new URLSearchParams(nextQuery || '');
      const explicitLang = params.get('lang') || params.get('hl');
      let targetLocale = locale;
      if (explicitLang) {
        targetLocale = resolveSupportedLocale(explicitLang);
        params.delete('hl');
        if (targetLocale === 'en') {
          params.delete('lang');
        } else {
          params.set('lang', targetLocale);
        }
        setLocaleState(targetLocale);
      } else if (locale !== 'en') {
        params.set('lang', locale);
      }
      const qs = params.toString();
      const normalizedSearch = qs ? `?${qs}` : '';
      window.history.pushState({}, '', `${normalizedPath}${normalizedSearch}${hashPart}`);
      setPathname(normalizedPath);
      setSearch(normalizedSearch);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [locale]
  );

  return (
    <AppContext.Provider
      value={{
        pathname,
        search,
        navigate,
        locale,
        setLocale,
        currency,
        setCurrency,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: React.ReactNode;
}

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate, locale } = useRouter();
  const resolvedHref = appendLocaleToHref(to, locale);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

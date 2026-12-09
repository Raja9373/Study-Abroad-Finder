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
      if (fromQuery) setLocaleState(fromQuery);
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
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (to.startsWith('http://') || to.startsWith('https://')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }
    const [nextPath, nextQuery] = to.split('?');
    const normalizedPath = nextPath || '/';
    const normalizedSearch = nextQuery ? `?${nextQuery}` : '';
    window.history.pushState({}, '', `${normalizedPath}${normalizedSearch}`);
    setPathname(normalizedPath);
    setSearch(normalizedSearch);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
  const { navigate } = useRouter();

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
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

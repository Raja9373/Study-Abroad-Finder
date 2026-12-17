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

const LOCALE_STORAGE_KEY = 'saf_locale';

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

function readStoredLocale(): SupportedLocale | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved) return resolveSupportedLocale(saved);
    }
  } catch {
    // ignore storage access issues
  }
  return null;
}

function persistLocale(loc: SupportedLocale) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, loc);
    }
  } catch {
    // ignore storage access issues
  }
}

function stripDuplicateParams(to: string): string {
  if (!to.startsWith('/')) return to;
  const hashIdx = to.indexOf('#');
  const hashPart = hashIdx >= 0 ? to.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? to.slice(0, hashIdx) : to;
  const qIdx = withoutHash.indexOf('?');
  if (qIdx < 0) return to;
  const pathPart = withoutHash.slice(0, qIdx) || '/';
  const params = new URLSearchParams(withoutHash.slice(qIdx + 1));
  params.delete('lang');
  params.delete('hl');
  params.delete('sort');
  params.delete('filter');
  const qs = params.toString();
  return `${pathPart}${qs ? `?${qs}` : ''}${hashPart}`;
}

function scrollToHashOrTop(hashPart: string) {
  if (typeof window === 'undefined') return;
  if (hashPart && hashPart.length > 1) {
    const targetId = hashPart.slice(1);
    window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  );
  const [search, setSearch] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search || '');
    params.delete('lang');
    params.delete('hl');
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  });
  const [locale, setLocaleState] = useState<SupportedLocale>(() => {
    if (typeof window !== 'undefined') {
      const fromQuery = detectLocaleFromSearch(window.location.search || '');
      if (fromQuery) {
        persistLocale(fromQuery);
        return fromQuery;
      }
      const fromStorage = readStoredLocale();
      if (fromStorage) return fromStorage;
    }
    return 'en';
  });
  const [currency, setCurrency] = useState<DisplayCurrency>('USD');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search || '');
    if (params.has('lang') || params.has('hl') || params.has('sort') || params.has('filter')) {
      params.delete('lang');
      params.delete('hl');
      params.delete('sort');
      params.delete('filter');
      const qs = params.toString();
      const nextSearch = qs ? `?${qs}` : '';
      const cleanUrl = `${window.location.pathname || '/'}${nextSearch}${window.location.hash || ''}`;
      window.history.replaceState({}, '', cleanUrl);
      setSearch(nextSearch);
    }
    if (window.location.hash && window.location.hash.length > 1) {
      scrollToHashOrTop(window.location.hash);
    }
  }, []);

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
      if (fromQuery) {
        persistLocale(fromQuery);
        setLocaleState(fromQuery);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLocale = useCallback((loc: SupportedLocale) => {
    setLocaleState(loc);
    persistLocale(loc);
    const cfg = getLocaleConfig(loc);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = cfg.code;
      document.documentElement.dir = cfg.dir;
    }
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.has('lang') || params.has('hl')) {
        params.delete('hl');
        params.delete('lang');
        const qs = params.toString();
        const nextSearch = qs ? `?${qs}` : '';
        const nextUrl = `${window.location.pathname || '/'}${nextSearch}${window.location.hash || ''}`;
        window.history.replaceState({}, '', nextUrl);
        setSearch(nextSearch);
      }
    }
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (to.startsWith('http://') || to.startsWith('https://')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }
    const cleanTarget = stripDuplicateParams(to);
    const hashIdx = cleanTarget.indexOf('#');
    const hashPart = hashIdx >= 0 ? cleanTarget.slice(hashIdx) : '';
    const withoutHash = hashIdx >= 0 ? cleanTarget.slice(0, hashIdx) : cleanTarget;
    const [nextPath, nextQuery] = withoutHash.split('?');
    const normalizedPath = nextPath || '/';
    const params = new URLSearchParams(nextQuery || '');
    const explicitLang = params.get('lang') || params.get('hl');
    if (explicitLang) {
      const resolved = resolveSupportedLocale(explicitLang);
      persistLocale(resolved);
      setLocaleState(resolved);
    }
    params.delete('lang');
    params.delete('hl');
    params.delete('sort');
    params.delete('filter');
    const qs = params.toString();
    const normalizedSearch = qs ? `?${qs}` : '';
    window.history.pushState({}, '', `${normalizedPath}${normalizedSearch}${hashPart}`);
    setPathname(normalizedPath);
    setSearch(normalizedSearch);
    scrollToHashOrTop(hashPart);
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
  const resolvedHref = stripDuplicateParams(to);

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
    navigate(resolvedHref);
  };

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

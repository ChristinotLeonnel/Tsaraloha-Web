import { createContext, useCallback, useContext } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import type { Language } from '../types';

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const external = /^(?:https?:|mailto:)/i;

export function routeLocation(location: Pick<Location, 'pathname' | 'search' | 'hash'>) {
  const { pathname, search, hash } = location;
  const relative = pathname === basePath || pathname.startsWith(basePath + '/')
    ? pathname.slice(basePath.length) : pathname;
  const legacy = hash.startsWith('#/') ? hash.slice(1) : relative;
  const cleanPath = legacy.replace(/\/+$/, '') || '/';
  const inFrench = cleanPath === '/fr' || cleanPath.startsWith('/fr/');
  const language: Language = inFrench || new URLSearchParams(search).get('lang') === 'fr' ? 'fr' : 'en';
  return { path: (inFrench ? cleanPath.slice(3) : cleanPath) || '/', language };
}

export function routeHref(to: string, language: Language = 'en') {
  if (external.test(to) || to.startsWith('#')) return to;
  const [, rawPath, suffix] = /^([^?#]*)(.*)$/.exec(to) ?? [];
  const path = (rawPath ?? '/').replace(/\/+$/, '');
  return basePath + (language === 'fr' ? '/fr' : '') + path + '/' + (suffix ?? '');
}

interface RouterContextType {
  currentPath: string;
  language: Language;
  navigate: (to: string) => void;
  basePath: string;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export function RouterProvider({ children, path, language }: { children: ReactNode; path: string; language: Language }) {
  const navigate = useCallback((to: string) => window.location.assign(routeHref(to, language)), [language]);
  return (
    <RouterContext.Provider value={{ currentPath: path, language, navigate, basePath }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) throw new Error('useRouter must be used within a RouterProvider');
  return context;
}

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
  activeClassName?: string;
}

export function Link({ to, children, className = '', activeClassName = '', ...props }: LinkProps) {
  const { currentPath, language } = useRouter();
  const isExternal = external.test(to);
  const isActive = currentPath === to || (to !== '/' && currentPath.startsWith(to + '/'));
  return (
    <a
      href={routeHref(to, language)}
      className={(className + (isActive ? ' ' + activeClassName : '')).trim() || undefined}
      {...(isExternal && !to.startsWith('mailto:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

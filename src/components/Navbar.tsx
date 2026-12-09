import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Globe2, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Link, routeHref, useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { platformPages } from '../config/platform';

const GlobalSearch = lazy(() => import('./GlobalSearch').then(({ GlobalSearch }) => ({ default: GlobalSearch })));

export function Navbar() {
  const { language } = useLanguage();
  const { currentPath } = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const fr = language === 'fr';
  const localizedPath = currentPath === '/' || currentPath.startsWith('/docs/') ||
    platformPages.some((page) => page.path === currentPath) || currentPath.startsWith('/downloads/')
    ? currentPath : '/';
  const alternate = routeHref(localizedPath, fr ? 'en' : 'fr');
  const navPages = platformPages.filter((page) => page.primary);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault();
        setSearch(true);
      }
      if (event.key === 'Escape' && menu) {
        setMenu(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <header className="platform-header">
      <div className="site-width header-layout">
        <Link to="/" className="platform-brand">
          <BrandLogo size="md" decorative />
          <span><strong>TSA</strong><small>Tsaraloha Structural Analysis</small></span>
        </Link>
        <nav id="primary-navigation" className={'platform-nav' + (menu ? ' is-open' : '')} aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          {navPages.map((page) => (
            <Link key={page.path} to={page.path} activeClassName="nav-active" aria-current={currentPath === page.path ? 'page' : undefined}>
              {page.label[language]}
            </Link>
          ))}
          <Link to="/downloads" className="mobile-download">{fr ? 'Télécharger TSA' : 'Download TSA'}</Link>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-control" aria-label={fr ? 'Rechercher sur le site' : 'Search the site'} aria-keyshortcuts="Control+K Meta+K" onClick={() => setSearch(true)}>
            <Search size={19} aria-hidden="true" />
          </button>
          <a className="locale-control" href={alternate} hrefLang={fr ? 'en' : 'fr'} lang={fr ? 'en' : 'fr'} aria-label={fr ? 'EN · Read in English' : 'FR · Lire en français'}
            onClick={(event) => {
              const query = new URLSearchParams(window.location.search);
              query.delete('lang');
              if (!query.size && !window.location.hash) return;
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              window.location.assign(routeHref(localizedPath + (query.size ? '?' + query.toString() : '') + window.location.hash, fr ? 'en' : 'fr'));
            }}>
            <Globe2 size={17} aria-hidden="true" />{fr ? 'EN' : 'FR'}
          </a>
          <Link to="/downloads" className="site-button button-dark header-download"><ArrowDownToLine size={17} aria-hidden="true" />{fr ? 'Télécharger' : 'Download'}</Link>
          <button ref={menuButton} type="button" className="icon-control nav-toggle" aria-controls="primary-navigation" aria-expanded={menu} aria-label={menu ? (fr ? 'Fermer le menu' : 'Close menu') : (fr ? 'Ouvrir le menu' : 'Open menu')} onClick={() => setMenu(!menu)}>
            {menu ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {search && <Suspense fallback={null}><GlobalSearch onClose={() => setSearch(false)} /></Suspense>}
    </header>
  );
}

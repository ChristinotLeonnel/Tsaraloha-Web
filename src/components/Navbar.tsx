import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ChevronDown, ChevronRight, Globe2, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Link, routeHref, useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { platformPages } from '../config/platform';
import { EngineeringIcon } from './EngineeringIcon';

const GlobalSearch = lazy(() => import('./GlobalSearch').then(({ GlobalSearch }) => ({ default: GlobalSearch })));
const productItems = [
  { path: '/features', icon: 'cube-3d-sphere' },
  { path: '/analysis', icon: 'chart-dots-2' },
  { path: '/bim', icon: 'arrows-exchange' },
] as const;
const mainItems = platformPages.filter((page) => page.primary && page.path !== '/features');

export function Navbar() {
  const { language } = useLanguage();
  const { currentPath } = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productMenu = useRef<HTMLDetailsElement>(null);
  const productButton = useRef<HTMLElement>(null);
  const fr = language === 'fr';
  const localizedPath = currentPath === '/' || currentPath.startsWith('/docs/') ||
    platformPages.some((page) => page.path === currentPath) || currentPath.startsWith('/downloads/')
    ? currentPath : '/';
  const alternate = routeHref(localizedPath, fr ? 'en' : 'fr');
  const productActive = productItems.some(({ path }) => path === currentPath);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault();
        if (productMenu.current) productMenu.current.open = false;
        setMenu(false);
        setSearch(true);
      }
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      if (productMenu.current?.open) {
        productMenu.current.open = false;
        productButton.current?.focus();
      } else if (menu) {
        setMenu(false);
        menuButton.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (productMenu.current?.open && event.target instanceof Node && !productMenu.current.contains(event.target)) {
        productMenu.current.open = false;
      }
    }
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menu]);

  return (
    <header className="platform-header">
      <div className="site-width header-layout">
        <Link to="/" className="platform-brand">
          <BrandLogo size="md" surface="dark" decorative />
          <span><strong>TSA</strong><small>Tsaraloha Structural Analysis</small></span>
        </Link>
        <nav id="primary-navigation" className={'platform-nav' + (menu ? ' is-open' : '')} aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          <details className="product-menu" ref={productMenu}>
            <summary ref={productButton} className={productActive ? 'nav-active' : undefined}>
              {fr ? 'Logiciel' : 'Product'} <ChevronDown size={15} aria-hidden="true" />
            </summary>
            <ul className="product-menu-links">
              {productItems.map(({ path, icon }) => {
                const page = platformPages.find((item) => item.path === path)!;
                return <li key={path}><Link to={path} aria-current={currentPath === path ? 'page' : undefined}>
                  <span className="nav-product-icon"><EngineeringIcon name={icon} size={20} /></span>
                  <span><strong>{page.label[language]}</strong><small>{page.summary[language]}</small></span>
                  <ChevronRight size={15} aria-hidden="true" />
                </Link></li>;
              })}
            </ul>
          </details>
          {mainItems.map((page) => (
            <Link key={page.path} to={page.path} activeClassName="nav-active" aria-current={currentPath === page.path ? 'page' : undefined}>
              {page.label[language]}
            </Link>
          ))}
          <Link to="/downloads" className="mobile-download">{fr ? 'Télécharger TSA' : 'Download TSA'}</Link>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-control header-search" aria-label={fr ? 'Rechercher sur le site' : 'Search the site'} aria-keyshortcuts="Control+K Meta+K"
            onClick={() => { setMenu(false); setSearch(true); }}>
            <Search size={18} aria-hidden="true" /><span>{fr ? 'Rechercher' : 'Search'}</span>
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
          <Link to="/downloads" className="site-button button-cyan header-download"><ArrowDownToLine size={16} aria-hidden="true" />{fr ? 'Télécharger' : 'Download'}</Link>
          <button ref={menuButton} type="button" className="icon-control nav-toggle" aria-controls="primary-navigation" aria-expanded={menu} aria-label={menu ? (fr ? 'Fermer le menu' : 'Close menu') : (fr ? 'Ouvrir le menu' : 'Open menu')} onClick={() => setMenu(!menu)}>
            {menu ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {search && <Suspense fallback={null}><GlobalSearch onClose={() => setSearch(false)} /></Suspense>}
    </header>
  );
}

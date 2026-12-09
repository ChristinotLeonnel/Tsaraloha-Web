import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { platformPages } from '../config/platform';
import { normalize, searchDocs } from '../docs/search';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';

export function GlobalSearch({ onClose }: { onClose: () => void }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const name = fr ? 'Rechercher sur le site' : 'Search the site';
  const headingId = useId();
  const inputId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const keywords = normalize(query);
  const terms = keywords.split(' ').filter(Boolean);
  const pages = keywords.length >= 2
    ? platformPages.filter((page) => terms.every((term) => normalize(page.label[language] + ' ' + page.summary[language]).includes(term)))
    : platformPages.slice(0, 5);
  const docs = searchDocs(query, language, 7);

  useEffect(() => {
    const element = dialog.current!;
    const previous = document.activeElement as HTMLElement | null;
    element.showModal();
    input.current?.focus();
    return () => {
      if (element.open) element.close();
      previous?.focus();
    };
  }, []);

  return (
    <dialog ref={dialog} className="search-dialog" aria-labelledby={headingId} onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="search-panel">
        <div className="search-heading">
          <h2 id={headingId}>{name}</h2>
          <button className="icon-control" type="button" aria-label={fr ? 'Fermer la recherche' : 'Close search'} onClick={onClose}><X size={21} /></button>
        </div>
        <label className="sr-only" htmlFor={inputId}>{name}</label>
        <div className="search-field"><Search size={19} aria-hidden="true" /><input ref={input} id={inputId} type="search" value={query} maxLength={100}
          placeholder={fr ? 'Ex. charges, IFC, téléchargement' : 'Try loads, IFC, or download'} onChange={(event) => setQuery(event.target.value)} /></div>
        <p className="sr-only" aria-live="polite">{pages.length + docs.length} {fr ? 'résultats' : 'results'}</p>
        {pages.length > 0 && <section className="search-group"><h3>{fr ? 'Pages du site' : 'Website'}</h3>
          <ul>{pages.map((page) => <li key={page.path}><Link to={page.path}><span>{page.label[language]}<small>{page.summary[language]}</small></span><ArrowUpRight size={15} aria-hidden="true" /></Link></li>)}</ul>
        </section>}
        {docs.length > 0 && <section className="search-group"><h3>{fr ? 'Articles de documentation' : 'Documentation articles'}</h3>
          <ul>{docs.map(({ page }) => <li key={page.path}><Link to={page.path}><span>{page.title}<small>{page.description}</small></span><ArrowUpRight size={15} aria-hidden="true" /></Link></li>)}</ul>
        </section>}
        {pages.length + docs.length === 0 && <p className="search-empty">{fr ? 'Aucun résultat. Essayez un terme plus court.' : 'No results. Try a shorter search term.'}</p>}
      </div>
    </dialog>
  );
}

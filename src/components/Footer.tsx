import { ArrowDownToLine, ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Link } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { releaseRepo, sourceRepo } from '../config/platform';

export function Footer() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const groups = [
    { heading: fr ? 'Logiciel' : 'Product', links: [
      [fr ? 'Fonctionnalités' : 'Features', '/features'],
      [fr ? 'Analyse structurelle' : 'Structural analysis', '/analysis'],
      [fr ? 'Échanges IFC et BIM' : 'IFC and BIM exchange', '/bim'],
      [fr ? 'Galerie' : 'Gallery', '/gallery'],
    ] },
    { heading: fr ? 'Ressources' : 'Resources', links: [
      ['Documentation', '/docs'],
      [fr ? 'Prise en main' : 'Getting started', '/docs/getting-started'],
      ['Support', '/support'],
      [fr ? 'Historique des versions' : 'Release history', '/downloads#releases'],
    ] },
    { heading: fr ? 'Projet' : 'Project', links: [
      [fr ? 'À propos' : 'About TSA', '/about'],
      [fr ? 'Dépôt GitHub' : 'GitHub repository', sourceRepo],
      [fr ? 'Publications GitHub' : 'GitHub Releases', releaseRepo + '/releases'],
    ] },
  ];
  return (
    <footer className="platform-footer">
      <div className="site-width">
        <div className="footer-shortcuts">
          <Link to="/docs/getting-started"><BookOpen size={20} aria-hidden="true" />{fr ? 'Prise en main de TSA' : 'Get started with TSA'}<ArrowRight size={16} aria-hidden="true" /></Link>
          <Link to="/downloads"><ArrowDownToLine size={20} aria-hidden="true" />{fr ? 'Télécharger TSA pour Windows' : 'Download TSA for Windows'}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="footer-layout">
          <div>
            <Link to="/" className="platform-brand"><BrandLogo decorative surface="dark" /><span><strong>TSA</strong><small>Tsaraloha Structural Analysis</small></span></Link>
            <p>{fr ? 'Modélisation, analyse et visualisation pour l’ingénierie des structures.' : 'Modeling, analysis and visualization for structural engineering.'}</p>
          </div>
          {groups.map(({ heading, links }) => <div key={heading}><h2>{heading}</h2><ul>{links.map(([label, url]) => <li key={url}><Link to={url}>{label}{url.startsWith('https:') && <ArrowUpRight size={13} aria-hidden="true" />}</Link></li>)}</ul></div>)}
        </div>
        <div className="footer-bottom"><span>© Tsaraloha Structural Analysis</span><Link to="/licensing">{fr ? 'Licences' : 'Licenses'}</Link></div>
      </div>
    </footer>
  );
}

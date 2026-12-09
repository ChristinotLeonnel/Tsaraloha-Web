import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { SEOHead } from './SEOHead';
import { EngineeringIcon } from './EngineeringIcon';
import type { EngineeringIconName } from './EngineeringIcon';

export function PageIntro({ label, title, intro, icon, actions }: {
  label: string;
  title: string;
  intro: string;
  icon?: EngineeringIconName;
  actions?: ReactNode;
}) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <div className="page-intro">
      <SEOHead title={title} description={intro} />
      <div className="site-width page-intro-layout">
        <div>
          <nav className="page-crumb" aria-label={fr ? 'Fil d’Ariane' : 'Breadcrumb'}>
            <Link to="/">{fr ? 'Accueil' : 'Home'}</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{title}</span>
          </nav>
          <p className="section-label"><span />{label}</p>
          <h1>{title}</h1>
          <p className="page-description">{intro}</p>
          {actions && <div className="action-row intro-actions">{actions}</div>}
        </div>
        {icon && <span className="intro-symbol"><EngineeringIcon name={icon} size={136} /></span>}
      </div>
    </div>
  );
}

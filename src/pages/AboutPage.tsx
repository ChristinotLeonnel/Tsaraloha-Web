import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';
import { PageIntro } from '../components/PageIntro';
import { sourceRepo } from '../config/platform';

export function AboutPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <>
      <PageIntro label={fr ? 'Le projet' : 'The project'} title={fr ? 'À propos de TSA' : 'About TSA'} icon="building-skyscraper"
        intro={fr ? 'Tsaraloha Structural Analysis est un logiciel de bureau consacré à la modélisation, au calcul et à la compréhension du comportement des structures.' : 'Tsaraloha Structural Analysis is a desktop application for modeling, analyzing and understanding the behavior of structures.'} />
      <div className="site-width interior-content detail-layout about-layout">
        <div className="detail-copy">
          <h2>{fr ? 'Origine et objectif' : 'Origin and purpose'}</h2>
          <p>{fr ? 'Développé par Christinot Leonnel Tsaraloha, TSA associe un noyau géométrique CAO à un modèle analytique destiné au génie civil. L’objectif est de donner aux ingénieurs et techniciens un flux de travail lisible, de la géométrie aux résultats.' : 'Developed by Christinot Leonnel Tsaraloha, TSA combines a CAD geometry kernel with an analytical model for civil engineering. Its aim is to give engineers and technicians a clear workflow from geometry to results.'}</p>
          <h2>{fr ? 'Philosophie de développement' : 'Development philosophy'}</h2>
          <p>{fr ? 'Les projets d’exemple donnent accès aux fichiers TSA et, lorsqu’elles sont disponibles, aux notes de calcul. Les guides décrivent les hypothèses et limites qui permettent de vérifier le modèle.' : 'Example projects include TSA files and calculation reports where available. The guides explain the assumptions and limits needed to review the model.'}</p>
          <h2>{fr ? 'Perspectives' : 'Development direction'}</h2>
          <p>{fr ? 'Les prochaines étapes concernent la validation des cas de calcul, la documentation par version et la vérification des échanges de modèles dans plusieurs outils.' : 'Development priorities include verification cases, release-specific documentation, and checking model exchange across tools.'}</p>
          <Link to="/support" className="text-link">{fr ? 'Contacter le projet' : 'Contact the project'} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <aside className="surface-card stack-card">
          <h2>{fr ? 'Technologies' : 'Technologies'}</h2>
          <dl>
            <div><dt>C++20</dt><dd>{fr ? 'Application native' : 'Native application'}</dd></div>
            <div><dt>Qt 6</dt><dd>{fr ? 'Interface de bureau' : 'Desktop interface'}</dd></div>
            <div><dt>OpenCASCADE</dt><dd>{fr ? 'Géométrie et affichage CAO' : 'CAD geometry and display'}</dd></div>
            <div><dt>OpenSees</dt><dd>{fr ? 'Calcul par éléments finis' : 'Finite element solver'}</dd></div>
            <div><dt>CMake</dt><dd>{fr ? 'Configuration de compilation' : 'Build configuration'}</dd></div>
          </dl>
          <Link to={sourceRepo} className="text-link">{fr ? 'Voir le dépôt TSA' : 'View the TSA repository'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </aside>
      </div>
    </>
  );
}

import { useLanguage } from '../i18n/LanguageContext';
import { PageIntro } from '../components/PageIntro';
import { Link } from '../router/RouterContext';
import { ScreenshotFigure } from '../components/ScreenshotFigure';

export function AnalysisPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <>
      <PageIntro label={fr ? 'Calcul structurel' : 'Structural computation'} title={fr ? 'Analyse par éléments finis' : 'Finite element analysis'} icon="chart-dots-2"
        intro={fr ? 'Avec TSA, calculez la réponse statique linéaire du modèle analytique et inspectez les résultats au niveau des nœuds, barres et appuis.' : 'Use TSA to calculate the linear static response of the analytical model and inspect results at nodes, members and supports.'} />
      <div className="site-width interior-content detail-layout">
        <div className="detail-copy">
          <h2>{fr ? 'Statique linéaire' : 'Linear static analysis'}</h2>
          <p>{fr ? 'La statique linéaire suppose des petits déplacements et un comportement élastique linéaire. OpenSees résout le système associé aux cas et combinaisons transmis par TSA lorsque le moteur est installé.' : 'Linear static analysis assumes small displacements and linear elastic behavior. When available, OpenSees solves the system for the load cases and combinations passed to it by TSA.'}</p>
          <h2>{fr ? 'Lecture des résultats' : 'Reading the results'}</h2>
          <p>{fr ? 'Consultez les déplacements nodaux, les réactions et les diagrammes d’effort normal, de tranchant et de moment fléchissant. Vérifiez les unités, conventions de signe et échelles de déformée.' : 'Inspect nodal displacements, reactions, and axial, shear and bending moment diagrams. Check units, sign conventions and deformation scale.'}</p>
          <h2>{fr ? 'Code de développement' : 'Development source'}</h2>
          <p>{fr ? 'La révision auditée documente également un calcul modal avec OpenSees. Pour la distribution Windows, le périmètre présenté ici se limite au flux statique linéaire et aux résultats de démonstration.' : 'The audited revision also documents modal analysis with OpenSees. This overview of the Windows distribution covers the linear static workflow and demonstration results.'}</p>
          <p><Link to="/docs/analysis/linear-static" className="text-link">{fr ? 'Guide de la statique linéaire' : 'Linear static analysis guide'}</Link></p>
          <p><Link to="/docs/analysis/engines" className="text-link">{fr ? 'Documentation des moteurs' : 'Engine documentation'}</Link></p>
        </div>
        <ScreenshotFigure id="haubans-resultats" priority gallery={['haubans-resultats', 'haubans-effort-normal']} />
      </div>
    </>
  );
}

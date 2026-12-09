import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';
import { PageIntro } from '../components/PageIntro';
import { EngineeringIcon } from '../components/EngineeringIcon';

const modules = [
  {
    icon: 'cube-3d-sphere', route: '/docs/modeling', en: ['Structural modeling', '2D work planes and 3D views', 'Create nodes, beams, columns, trusses, slabs and walls. Organize your geometry using Cartesian grids and levels.'],
    fr: ['Modélisation structurelle', 'Plans de travail 2D et vues 3D', 'Créez des nœuds, poutres, poteaux, treillis, dalles et voiles. Organisez votre géométrie à l’aide de grilles cartésiennes et de niveaux.'],
  },
  {
    icon: 'wall', route: '/docs/modeling/sections-materials', en: ['Model editing', 'Materials and sections', 'Assign materials and standard or custom sections. Use selection, snapping and geometric edit tools to refine the model.'],
    fr: ['Édition du modèle', 'Matériaux et sections', 'Affectez des matériaux et des sections standard ou personnalisées. Utilisez la sélection, l’accrochage et les outils d’édition géométrique.'],
  },
  {
    icon: 'grid-4x4', route: '/docs/loading', en: ['Actions and restraints', 'Loads and boundary conditions', 'Define nodal and member loads, self-weight, load cases and combinations. Assign restraints to translational and rotational degrees of freedom.'],
    fr: ['Actions et liaisons', 'Charges et conditions aux limites', 'Définissez les charges nodales et sur barres, le poids propre, les cas et combinaisons. Réglez les blocages en translation et en rotation.'],
  },
  {
    icon: 'schema', route: '/analysis', en: ['Analysis', 'Linear static finite element analysis', 'Calculate the response of the analytical model with OpenSees when the engine is available. Check what the solver receives before running an analysis.'],
    fr: ['Analyse', 'Statique linéaire par éléments finis', 'Calculez la réponse du modèle analytique avec OpenSees lorsque le moteur est disponible. Contrôlez les éléments transmis avant de lancer le calcul.'],
  },
  {
    icon: 'chart-dots-2', route: '/docs/results', en: ['Post-processing', 'Results and visualization', 'Explore deformed shapes, reactions and diagrams for axial force, shear and bending. Inspect the underlying values in the results tables.'],
    fr: ['Post-traitement', 'Résultats et visualisation', 'Explorez les déformées, réactions et diagrammes d’effort normal, de tranchant et de flexion. Consultez les valeurs dans les tableaux de résultats.'],
  },
  {
    icon: 'arrows-exchange', route: '/bim', en: ['Interoperability', 'IFC exchanges', 'The audited development source implements IFC import and export. See the supported schemas, optional components and exchange limits.'],
    fr: ['Interopérabilité', 'Échanges IFC', 'Le code de développement audité implémente l’import et l’export IFC. Consultez les schémas pris en charge, les composants optionnels et les limites.'],
  },
] as const;

export function FeaturesPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <>
      <PageIntro label={fr ? 'Capacités du logiciel' : 'Software capabilities'} title={fr ? 'Fonctionnalités' : 'Features'} icon="cube-3d-sphere"
        intro={fr ? 'Construisez le modèle, définissez les actions, lancez l’analyse et examinez les résultats dans TSA.' : 'Build the model, define actions, run the analysis and examine the results in TSA.'} />
      <div className="site-width interior-content">
        <div className="module-grid reveal-section">
          {modules.map(({ icon, route, ...copy }) => {
            const [category, title, description] = copy[language];
            return <article key={route} className="surface-card module-card">
              <span className="workflow-icon"><EngineeringIcon name={icon} /></span>
              <p className="module-category">{category}</p><h2>{title}</h2><p>{description}</p>
              <Link to={route} className="text-link module-link">{fr ? 'En savoir plus' : 'Learn more'} <span className="sr-only">{title}</span><ArrowRight size={17} aria-hidden="true" /></Link>
            </article>;
          })}
        </div>
        <div className="callout">
          <h2>{fr ? 'Périmètre de l’analyse' : 'Analysis scope'}</h2>
          <p>{fr ? 'La statique linéaire est le périmètre de référence. La prise en charge des éléments surfaciques et des analyses supplémentaires dépend de la révision et du moteur. Consultez la documentation de la version utilisée.' : 'Linear static analysis is the reference workflow. Surface element support and additional analyses depend on the revision and solver. Check the documentation for the version you use.'}</p>
          <Link to="/analysis" className="text-link">{fr ? 'Détails sur l’analyse' : 'Read the analysis scope'} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </>
  );
}

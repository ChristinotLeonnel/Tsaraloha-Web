import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageIntro } from '../components/PageIntro';
import { Link } from '../router/RouterContext';

export function BimPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <>
      <PageIntro label={fr ? 'Interopérabilité' : 'Interoperability'} title={fr ? 'Échanges IFC et BIM' : 'IFC and BIM exchange'} icon="arrows-exchange"
        intro={fr ? 'Le code de développement audité comprend des fonctions de lecture IFC et d’export de modèles. Les opérations et schémas pris en charge sont détaillés ci-dessous.' : 'The audited development source includes IFC reading and model export. The supported operations and schemas are detailed below.'} />
      <div className="site-width interior-content">
        <div className="module-grid two-columns">
          <article className="surface-card module-card"><h2>{fr ? 'Import IFC' : 'IFC import'}</h2><p>{fr ? 'Lecture des fichiers STEP IFC2X3, IFC4 et IFC4X3. La passe de lecture des objets physiques utilise IfcOpenShell lorsque cette bibliothèque a été intégrée à la compilation.' : 'Read STEP files using IFC2X3, IFC4 or IFC4X3. The physical object import pass uses IfcOpenShell when it is included in the build.'}</p></article>
          <article className="surface-card module-card"><h2>{fr ? 'Export IFC' : 'IFC export'}</h2><p>{fr ? 'Le module audité écrit en IFC4X3_ADD2. La table de correspondance du projet précise les classes et propriétés exportées. Contrôlez la géométrie et les affectations dans l’outil destinataire.' : 'The audited exporter writes IFC4X3_ADD2. The project mapping describes exported classes and properties. Check geometry and assignments in the receiving application.'}</p></article>
        </div>
        <div className="callout">
          <h2>{fr ? 'Vérification d’un échange' : 'Reviewing an exchange'}</h2>
          <p>{fr ? 'Vérifiez les unités, niveaux, sections et matériaux après l’import. Recoupez les charges et appuis de votre modèle analytique avec le projet source.' : 'Check units, levels, sections and materials after import. Cross-check the analytical model’s loads and supports against the source project.'}</p>
          <div className="action-row">
            <Link to="/docs/bim/ifc" className="text-link">{fr ? 'Guide IFC' : 'IFC guide'} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </>
  );
}

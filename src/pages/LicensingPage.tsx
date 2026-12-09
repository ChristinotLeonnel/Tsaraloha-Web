import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';
import { releaseRepo, sourceRepo } from '../config/platform';

export function LicensingPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <>
      <PageIntro label={fr ? 'Mentions du projet' : 'Project notices'} title={fr ? 'Licences' : 'Licensing'} icon="box-model-2"
        intro={fr ? 'Retrouvez les sources des licences du projet TSA et les références des composants du site.' : 'Find the TSA project’s license sources and website component references.'} />
      <div className="site-width interior-content detail-layout">
        <section className="surface-card stack-card">
          <h2>{fr ? 'Application TSA' : 'TSA application'}</h2>
          <p>{fr ? 'Le fichier LICENSE de la révision auditée du code source indique la licence MIT. Consultez les licences et le manifeste fournis avec le paquet pour les composants distribués.' : 'The LICENSE file in the audited source revision specifies the MIT license. Consult the licenses and manifest shipped with the package for its distributed components.'}</p>
          <Link to={sourceRepo} className="text-link">{fr ? 'Dépôt du code source' : 'Source repository'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <br />
          <Link to={releaseRepo + '/releases'} className="text-link">{fr ? 'Paquets publiés' : 'Published packages'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
        <section className="surface-card stack-card">
          <h2>{fr ? 'Ressources du site' : 'Website resources'}</h2>
          <dl>
            <div><dt>Inter, Outfit, JetBrains Mono</dt><dd>SIL Open Font License 1.1</dd></div>
            <div><dt>Lucide</dt><dd>ISC</dd></div>
            <div><dt>Tabler Icons 3.56.0</dt><dd><a href={import.meta.env.BASE_URL + 'assets/icons/tabler/LICENSE.txt'} className="text-link">MIT</a></dd></div>
            <div><dt>React</dt><dd>MIT</dd></div>
          </dl>
          <Link to="https://lucide.dev/" className="text-link">{fr ? 'Icônes et crédits' : 'Icons and credits'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>
    </>
  );
}

import { useState } from 'react';
import { Activity, ArrowDownToLine, ArrowRight, ArrowUpRight, BookOpen, Box, Boxes, Layers3, MoveUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';
import { SCREENSHOT_HEIGHT, SCREENSHOT_WIDTH, screenshotById, screenshotSrc, screenshotSrcSet } from '../config/screenshots';
import { latestStable } from '../config/downloads';
import { SEOHead } from '../components/SEOHead';

const stages = [
  {
    id: 'model', shot: 'pont-perspective', icon: Box, route: '/features',
    en: ['Model', 'Build the structural model', 'Create members and surfaces on grids and work planes. Set sections, materials and supports in the same project.'],
    fr: ['Modéliser', 'Construisez le modèle', 'Créez des barres et des surfaces sur vos grilles et plans de travail. Définissez les sections, matériaux et appuis dans le même projet.'],
  },
  {
    id: 'analyze', shot: 'hangar-perspective', icon: Activity, route: '/analysis',
    en: ['Analyze', 'Run a linear static analysis', 'Define load cases and combinations. Use OpenSees to calculate displacements, support reactions and member forces.'],
    fr: ['Analyser', 'Lancez un calcul statique linéaire', 'Définissez les cas et combinaisons de charges. Calculez les déplacements, réactions et efforts internes avec OpenSees.'],
  },
  {
    id: 'inspect', shot: 'haubans-resultats', icon: Layers3, route: '/docs/results',
    en: ['Inspect', 'Read the structural response', 'Explore diagrams and deformed shapes alongside the model. Review the tables and export the results you need.'],
    fr: ['Examiner', 'Lisez la réponse de la structure', 'Explorez les diagrammes et déformées dans les vues du modèle. Consultez les tableaux et exportez les résultats utiles.'],
  },
] as const;

function Shot({ id, sizes, priority = false }: { id: string; sizes: string; priority?: boolean }) {
  const { language } = useLanguage();
  return <img src={screenshotSrc(id)} srcSet={screenshotSrcSet(id)} sizes={sizes} width={SCREENSHOT_WIDTH} height={SCREENSHOT_HEIGHT}
    alt={screenshotById(id).alt[language]} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined} />;
}

export function Home() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const stable = latestStable('tsa');
  const [stageIndex, setStageIndex] = useState(0);
  const stage = stages[stageIndex];
  const [stageLabel, stageTitle, stageText] = stage[language];
  return (
    <>
      <SEOHead title={fr ? 'Logiciel de calcul de structures' : 'Structural Analysis Software'} description={fr
        ? 'Modélisez les structures en 2D et 3D, lancez une analyse statique par éléments finis et examinez vos résultats dans TSA pour Windows.'
        : 'Model structures in 2D and 3D, run linear static finite element analysis, and inspect results in TSA for Windows.'} />
      <section className="home-hero">
        <div className="site-width hero-layout">
          <div className="hero-copy">
            <p className="section-label"><span />Tsaraloha Structural Analysis</p>
            <h1>{fr ? <>L’analyse de<br className="hero-break" /> structures,<br className="hero-break" /> <em>en clair.</em></> : <>Structural<br className="hero-break" /> analysis,<br className="hero-break" /> <em>made clear.</em></>}</h1>
            <p className="hero-description">{fr
              ? 'Modélisez vos structures, lancez une analyse par éléments finis et examinez les résultats dans un même environnement d’ingénierie.'
              : 'Model structures, run finite element analysis, and inspect results in a single desktop workspace built for structural engineering.'}</p>
            <div className="action-row">
              <Link to="/downloads" className="site-button button-cyan"><ArrowDownToLine size={19} aria-hidden="true" />{fr ? 'Télécharger TSA' : 'Download TSA'}</Link>
              <Link to="/docs" className="site-button button-ghost"><BookOpen size={18} aria-hidden="true" />Documentation</Link>
            </div>
            {stable && <p className="hero-release"><span /> TSA {stable.version} <b>·</b> Windows x64</p>}
          </div>
          <figure className="hero-preview">
            <div className="preview-shell">
              <div className="preview-top"><span><Box size={15} aria-hidden="true" />{fr ? 'APERÇU DU LOGICIEL' : 'SOFTWARE PREVIEW'}</span><span>TSA / 3D</span></div>
              <Shot id="pont-perspective" sizes="(min-width: 1200px) 760px, (min-width: 940px) 56vw, 94vw" priority />
            </div>
            <figcaption><span>{fr ? 'Pont en treillis Warren' : 'Warren truss bridge'} <b> / </b> {fr ? 'Capture TSA' : 'TSA screenshot'}</span><Link to="/gallery">{fr ? 'Voir la galerie' : 'View gallery'} <ArrowUpRight size={15} aria-hidden="true" /></Link></figcaption>
          </figure>
        </div>
      </section>

      <div className="technology-strip">
        <div className="site-width technology-layout">
          <p>{fr ? 'TECHNOLOGIES DE TSA' : 'BUILT WITH'}</p>
          <ul>
            <li><strong>OpenCASCADE</strong><span>{fr ? 'Noyau CAO' : 'CAD kernel'}</span></li>
            <li><strong>OpenSees</strong><span>{fr ? 'Analyse EF' : 'FE analysis'}</span></li>
            <li><strong>Qt 6</strong><span>{fr ? 'Interface de bureau' : 'Desktop UI'}</span></li>
            <li><strong>C++20</strong><span>{fr ? 'Application native' : 'Native application'}</span></li>
          </ul>
        </div>
      </div>

      <section className="site-width home-section" aria-labelledby="workflow-heading">
        <div className="section-heading">
          <div><p className="section-label"><span />{fr ? 'FLUX DE TRAVAIL' : 'THE WORKFLOW'}</p><h2 id="workflow-heading">{fr ? 'Du modèle aux résultats.' : 'From model to results.'}</h2></div>
          <p>{fr ? 'Passez de la géométrie au modèle analytique et vérifiez la réponse de la structure dans le même projet.' : 'Move from geometry to the analytical model and examine how your structure responds, all within the same project.'}</p>
        </div>
        <div className="workflow-switch" aria-label={fr ? 'Étape du flux de travail' : 'Workflow stage'}>
          {stages.map(({ id, icon: Icon, ...copy }, index) => <button type="button" key={id} aria-pressed={stageIndex === index} aria-controls="workflow-detail" onClick={() => setStageIndex(index)}><Icon size={19} aria-hidden="true" />{copy[language][0]}</button>)}
        </div>
        <div className="workflow-panel" id="workflow-detail">
          <div className="workflow-text">
            <span className="workflow-icon"><stage.icon size={24} aria-hidden="true" /></span>
            <h3>{stageTitle}</h3><p>{stageText}</p>
            <Link to={stage.route} className="text-link">{fr ? 'Explorer cette étape' : 'Explore this step'} <ArrowRight size={17} aria-hidden="true" /><span className="sr-only"> {stageLabel}</span></Link>
          </div>
          <figure><Shot id={stage.shot} sizes="(min-width: 900px) 700px, 94vw" /><figcaption>{screenshotById(stage.shot).caption[language]}</figcaption></figure>
        </div>
      </section>

      <section className="examples-band">
        <div className="site-width home-section">
          <div className="section-heading">
            <div><p className="section-label"><span />{fr ? 'PROJETS DE DÉMONSTRATION' : 'DEMONSTRATION PROJECTS'}</p><h2>{fr ? 'Explorez les structures.' : 'Explore the structures.'}</h2></div>
            <Link to="/gallery" className="text-link">{fr ? 'Toute la galerie' : 'Browse the gallery'} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="home-gallery">
            {[
              { shot: 'mixte-physique', project: 'mixte', label: fr ? 'Bâtiment mixte' : 'Mixed steel and concrete building' },
              { shot: 'hangar-perspective', project: 'hangar', label: fr ? 'Hangar métallique' : 'Steel hangar' },
              { shot: 'haubans-resultats', project: 'haubans', label: fr ? 'Pont à haubans' : 'Cable-stayed bridge' },
            ].map(({ shot, project, label }) => <Link key={shot} to={'/gallery#' + project} className="home-gallery-card">
              <Shot id={shot} sizes="(min-width: 900px) 400px, (min-width: 600px) 47vw, 92vw" />
              <span>{label}<MoveUpRight size={17} aria-hidden="true" /></span>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="site-width home-section home-bottom">
        <div className="updates-panel">
          <p className="section-label"><span />{fr ? 'ACTUALITÉS' : 'LATEST UPDATE'}</p>
          <h2>{stable ? (fr ? 'TSA ' + stable.version + ' pour Windows' : 'TSA ' + stable.version + ' for Windows') : (fr ? 'Publications du projet' : 'Project releases')}</h2>
          <p>{stable ? (fr ? 'Consultez les notes de version et retrouvez le lien de l’installateur et son empreinte SHA-256.' : 'Read the release notes and find the installer and its SHA-256 checksum.') : (fr ? 'Suivez les publications et les mises à jour sur GitHub.' : 'Follow publications and updates on GitHub.')}</p>
          <Link to="/downloads#releases" className="text-link">{fr ? 'Historique des versions' : 'Release history'} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="start-panel">
          <Boxes size={29} aria-hidden="true" />
          <h2>{fr ? 'Démarrez avec TSA.' : 'Get started with TSA.'}</h2>
          <p>{fr ? 'Installez TSA et ouvrez un modèle d’exemple pour découvrir le flux de travail.' : 'Install TSA and open a sample model to try the structural workflow.'}</p>
          <Link to="/downloads" className="site-button button-cyan"><ArrowDownToLine size={18} aria-hidden="true" />{fr ? 'Accéder aux téléchargements' : 'Get TSA for Windows'}</Link>
        </div>
      </section>
    </>
  );
}

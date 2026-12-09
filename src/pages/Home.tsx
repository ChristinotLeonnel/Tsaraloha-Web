import { useState } from 'react';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';
import { screenshotById } from '../config/screenshots';
import { latestStable } from '../config/downloads';
import { SEOHead } from '../components/SEOHead';
import { EngineeringIcon } from '../components/EngineeringIcon';
import { HeroViewer } from '../components/HeroViewer';
import { ScreenshotImage } from '../components/ScreenshotImage';

const stages = [
  {
    id: 'model', shot: 'mixte-physique', icon: 'cube-3d-sphere', route: '/features',
    en: ['Model', 'Shape the structure', 'Build steel and reinforced concrete models with members, surfaces, sections and supports. Organize the geometry on grids, levels and work planes.'],
    fr: ['Modéliser', 'Construisez la structure', 'Modélisez des ouvrages en acier et en béton armé avec des barres, surfaces, sections et appuis. Organisez la géométrie par grilles, niveaux et plans de travail.'],
  },
  {
    id: 'analyze', shot: 'hangar-perspective', icon: 'schema', route: '/analysis',
    en: ['Analyze', 'Solve the analytical model', 'Define load cases and combinations. Run a linear static finite element analysis when OpenSees is available and check the assumptions behind the calculation.'],
    fr: ['Analyser', 'Calculez le modèle analytique', 'Définissez les cas et combinaisons de charges. Lancez une analyse statique linéaire par éléments finis avec OpenSees lorsqu’il est disponible et vérifiez les hypothèses du calcul.'],
  },
  {
    id: 'inspect', shot: 'haubans-resultats', icon: 'chart-dots-2', route: '/docs/results',
    en: ['Inspect', 'Read the structural response', 'See deformed shapes and force diagrams in context. Review reactions, displacements and internal forces in the result tables.'],
    fr: ['Examiner', 'Lisez la réponse de la structure', 'Examinez les déformées et les diagrammes dans le modèle. Consultez les réactions, déplacements et efforts internes dans les tableaux de résultats.'],
  },
] as const;

const studies = [
  { project: 'mixte', shot: 'mixte-physique', icon: 'building-skyscraper', en: ['Steel and reinforced concrete', 'Mixed-material frame'], fr: ['Acier et béton armé', 'Ossature mixte'] },
  { project: 'hangar', shot: 'hangar-perspective', icon: 'grid-4x4', en: ['Steel frame', 'Industrial hangar'], fr: ['Ossature en acier', 'Hangar industriel'] },
  { project: 'haubans', shot: 'haubans-resultats', icon: 'building-bridge', en: ['Analysis results', 'Cable-stayed bridge'], fr: ['Résultats de calcul', 'Pont à haubans'] },
] as const;

const technology = [
  { name: 'OpenCASCADE', en: '3D geometry', fr: 'Géométrie 3D' },
  { name: 'OpenSees', en: 'Finite element analysis', fr: 'Calcul par éléments finis' },
  { name: 'Qt 6', en: 'Desktop interface', fr: 'Interface de bureau' },
  { name: 'C++20', en: 'Native application', fr: 'Application native' },
];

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
        <div className="hero-metal" aria-hidden="true" />
        <div className="site-width hero-layout">
          <div className="hero-copy">
            <p className="section-label"><span />Tsaraloha Structural Analysis</p>
            <h1>{fr ? <>L’analyse de structures <em>en détail.</em></> : <>Structural analysis <em>in full view.</em></>}</h1>
            <p className="hero-description">{fr
              ? 'Modélisation 3D, calcul par éléments finis et lecture des résultats dans un environnement de bureau conçu pour l’ingénierie des structures.'
              : '3D modeling, finite element analysis and results visualization in a desktop workspace for structural engineering.'}</p>
            <div className="action-row">
              <Link to="/downloads" className="site-button button-cyan"><ArrowDownToLine size={18} aria-hidden="true" />{fr ? 'Télécharger TSA' : 'Download TSA'}</Link>
              <Link to="/features" className="site-button button-ghost">{fr ? 'Explorer les fonctionnalités' : 'Explore features'}<ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            {stable && <p className="hero-release"><span />Windows x64 <b>·</b> TSA {stable.version}</p>}
          </div>
          <HeroViewer />
        </div>
      </section>

      <div className="technology-strip">
        <div className="site-width technology-layout">
          <p>{fr ? 'Technologies' : 'Built with'}</p>
          <ul>{technology.map((tool) => <li key={tool.name}><strong>{tool.name}</strong><span>{tool[language]}</span></li>)}</ul>
        </div>
      </div>

      <section className="site-width home-section reveal-section" aria-labelledby="workflow-heading">
        <div className="section-heading">
          <div><p className="section-label"><span />{fr ? 'Flux de travail' : 'Workflow'}</p><h2 id="workflow-heading">{fr ? 'Du modèle aux résultats.' : 'From model to results.'}</h2></div>
          <p>{fr ? 'Suivez le passage de la géométrie au modèle de calcul, puis consultez la réponse de la structure.' : 'Follow the model from physical geometry to analytical input and inspect how the structure responds.'}</p>
        </div>
        <div className="workflow-switch workflow-steps" role="group" aria-label={fr ? 'Étape du flux de travail' : 'Workflow stage'}>
          {stages.map(({ id, icon, ...copy }, index) => <button type="button" key={id} aria-pressed={stageIndex === index}
            aria-controls="workflow-detail" onClick={() => setStageIndex(index)}><EngineeringIcon name={icon} size={21} />{copy[language][0]}<ArrowRight size={15} aria-hidden="true" /></button>)}
        </div>
        <div className="workflow-panel" id="workflow-detail">
          <div key={stage.id} className="workflow-text view-change">
            <span className="workflow-icon"><EngineeringIcon name={stage.icon} size={25} /></span>
            <h3>{stageTitle}</h3><p>{stageText}</p>
            <Link to={stage.route} className="text-link">{fr ? 'Explorer cette étape' : 'Explore this step'} <ArrowRight size={17} aria-hidden="true" /><span className="sr-only"> {stageLabel}</span></Link>
          </div>
          <figure className="workflow-shot"><ScreenshotImage key={stage.shot} id={stage.shot} sizes="(min-width: 950px) 760px, 94vw" className="view-change" /><figcaption>{screenshotById(stage.shot).caption[language]}</figcaption></figure>
        </div>
        <Link to="/bim" className="exchange-callout">
          <span className="workflow-icon"><EngineeringIcon name="arrows-exchange" /></span>
          <span><strong>{fr ? 'Échanges IFC et BIM' : 'IFC and BIM exchange'}</strong>
            <small>{fr ? 'Consultez le périmètre d’import et d’export du code audité.' : 'Review the import and export scope of the audited source.'}</small></span>
          <ArrowUpRight size={21} aria-hidden="true" />
        </Link>
      </section>

      <section className="examples-band">
        <div className="site-width home-section reveal-section">
          <div className="section-heading">
            <div><p className="section-label"><span />{fr ? 'Modèles de démonstration' : 'Demonstration models'}</p><h2>{fr ? 'Explorez les structures.' : 'Explore the structures.'}</h2></div>
            <Link to="/gallery" className="text-link">{fr ? 'Toute la galerie' : 'Browse the gallery'} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="home-gallery">
            {studies.map(({ shot, project, icon, ...copy }) => <Link key={shot} to={'/gallery#' + project} className="home-gallery-card">
              <div className="study-image"><ScreenshotImage id={shot} sizes="(min-width: 900px) 400px, (min-width: 600px) 47vw, 92vw" /></div>
              <div className="study-title">
                <span className="study-type"><EngineeringIcon name={icon} size={18} />{copy[language][0]}</span>
                <strong>{copy[language][1]}</strong><MoveUpRight size={19} aria-hidden="true" />
              </div>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="site-width home-section home-bottom reveal-section">
        <div className="updates-panel">
          <p className="section-label"><span />{fr ? 'Dernière version' : 'Latest release'}</p>
          <h2>{stable ? (fr ? 'TSA ' + stable.version + ' pour Windows' : 'TSA ' + stable.version + ' for Windows') : (fr ? 'Publications du projet' : 'Project releases')}</h2>
          <p>{fr ? 'Retrouvez les notes de version, l’installateur publié et son empreinte SHA-256.' : 'Find release notes, the published installer and its SHA-256 checksum.'}</p>
          <Link to="/downloads#releases" className="text-link">{fr ? 'Historique des versions' : 'Release history'} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="start-panel">
          <EngineeringIcon name="box-model-2" size={29} />
          <h2>{fr ? 'Démarrez avec TSA.' : 'Get started with TSA.'}</h2>
          <p>{fr ? 'Installez le logiciel et ouvrez un modèle de démonstration.' : 'Install the software and open a demonstration model.'}</p>
          <Link to="/downloads" className="site-button button-cyan"><ArrowDownToLine size={18} aria-hidden="true" />{fr ? 'Télécharger TSA' : 'Download TSA'}</Link>
        </div>
      </section>
    </>
  );
}

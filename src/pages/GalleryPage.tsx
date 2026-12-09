import { useState } from 'react';
import { ArrowDown, ArrowDownToLine, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { screenshots, demoProjects } from '../config/screenshots';
import { showcaseProjects, exampleFileUrl, noteUrl } from '../config/showcase';
import { ScreenshotFigure } from '../components/ScreenshotFigure';
import { PageIntro } from '../components/PageIntro';
import { Link } from '../router/RouterContext';
import { EngineeringIcon } from '../components/EngineeringIcon';

const filters = [
  { id: 'all', en: 'All views', fr: 'Toutes les vues' },
  { id: 'model', en: 'Modeling', fr: 'Modélisation' },
  { id: 'result', en: 'Results', fr: 'Résultats' },
  { id: 'loads', en: 'Loads', fr: 'Charges' },
] as const;

const isResult = (id: string) => /-(resultats|contraintes|effort-normal)$/.test(id);
const projects = [...showcaseProjects, ...demoProjects];

export function GalleryPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [filter, setFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const matches = filter === 'loads' ? [] : screenshots.filter((shot) => filter === 'all' || (filter === 'result') === isResult(shot.id));
  const visibleProjects = projects.filter((project) => (projectFilter === 'all' || project.id === projectFilter)
    && matches.some((shot) => shot.project === project.id));
  const visibleShots = matches.filter((shot) => projectFilter === 'all' || shot.project === projectFilter);
  const showLoads = filter === 'loads' || (filter === 'all' && projectFilter === 'all');

  return (
    <>
      <PageIntro label={fr ? 'Projets de démonstration' : 'Demonstration projects'} title={fr ? 'Galerie' : 'Gallery'} icon="building-bridge"
        intro={fr ? 'Explorez les structures modélisées dans TSA. Agrandissez les captures et téléchargez les fichiers de projet et les notes disponibles.' : 'Explore structures modeled in TSA. Enlarge the screenshots and download available project files and calculation notes.'} />
      <div className="site-width interior-content gallery-content">
        <div className="gallery-toolbar surface-card">
          <div className="workflow-switch compact-switch" role="group" aria-label={fr ? 'Filtrer les captures' : 'Filter screenshots'}>
            {filters.map((option) => <button key={option.id} type="button" aria-pressed={filter === option.id}
              aria-controls="gallery-results" onClick={() => {
                setFilter(option.id);
                if (option.id === 'loads') setProjectFilter('all');
              }}>{option[language]}</button>)}
          </div>
          {filter !== 'loads' && <label className="gallery-project-filter">
            <span>{fr ? 'Projet' : 'Project'}</span>
            <select value={projectFilter} onChange={(event) => setProjectFilter(event.target.value)}>
              <option value="all">{fr ? 'Tous les projets' : 'All projects'}</option>
              {projects.filter(({ id }) => matches.some((shot) => shot.project === id) || id === projectFilter).map((project) =>
                <option key={project.id} value={project.id}>{project.title[language]}</option>)}
            </select>
          </label>}
        </div>
        <p className="gallery-count" role="status">{filter === 'loads' ? (fr ? '1 schéma de charge' : '1 load diagram')
          : visibleShots.length + (fr ? (visibleShots.length === 1 ? ' capture' : ' captures') : (visibleShots.length === 1 ? ' screenshot' : ' screenshots'))}</p>
        <div id="gallery-results">
          {visibleProjects.map((project) => {
            const showcase = showcaseProjects.find(({ id }) => id === project.id);
            const shots = matches.filter((shot) => shot.project === project.id);
            return <section key={project.id} id={project.id} className="gallery-project">
              <div className="gallery-project-heading">
                <h2>{project.title[language]}</h2>
                <div>
                  <a className="gallery-download" href={exampleFileUrl(project.file)} download><ArrowDownToLine size={17} aria-hidden="true" />{fr ? 'Modèle TSA' : 'TSA model'}</a>
                  {showcase && <a className="gallery-download" href={noteUrl(showcase.noteDetailed)}><FileText size={17} aria-hidden="true" />{fr ? 'Note de calcul (PDF)' : 'Calculation report (PDF)'}</a>}
                </div>
              </div>
              {showcase && <p className="gallery-limits">{showcase.limits[language]}</p>}
              <div className="gallery-grid">
                {shots.map((shot) => <ScreenshotFigure key={shot.id} id={shot.id} gallery={shots.map(({ id }) => id)}
                  sizes="(min-width: 1050px) 410px, (min-width: 650px) 46vw, 94vw" />)}
              </div>
            </section>;
          })}
          {!visibleProjects.length && filter !== 'loads' && <div className="callout gallery-empty">
            <p>{fr ? 'Aucune capture ne correspond à ces filtres.' : 'No screenshots match these filters.'}</p>
            <button type="button" className="site-button button-outline" onClick={() => { setFilter('all'); setProjectFilter('all'); }}>
              {fr ? 'Réinitialiser les filtres' : 'Reset filters'}
            </button>
          </div>}
          {showLoads && <section id="loads" className="gallery-project">
            <div className="gallery-project-heading"><h2>{fr ? 'Charge répartie sur une barre' : 'Distributed load on a member'}</h2>
              <span className="gallery-type"><EngineeringIcon name="ruler-measure-2" size={16} />{fr ? 'Schéma pédagogique' : 'Teaching diagram'}</span>
            </div>
            <div className="detail-layout load-example">
              <figure className="surface-card load-diagram">
                <div aria-hidden="true">
                  <span>q</span>
                  <div className="load-arrows">{Array.from({ length: 8 }, (_, index) => <ArrowDown key={index} size={23} />)}</div>
                  <div className="load-member"><b>A</b><b>B</b></div>
                </div>
                <figcaption>{fr ? 'Une charge uniforme q est appliquée le long de la barre AB.' : 'A uniform load q acts along member AB.'}</figcaption>
              </figure>
              <div className="detail-copy">
                <p>{fr ? 'Dans TSA, sélectionnez le cas de charge et la barre. Vérifiez le repère et l’unité de force par longueur avant de définir l’intensité.' : 'In TSA, select the load case and member. Check the axes and force-per-length unit before entering the intensity.'}</p>
                <Link to="/docs/loading/distributed-loads" className="text-link">{fr ? 'Guide des charges réparties' : 'Read the distributed loads guide'}</Link>
              </div>
            </div>
          </section>}
        </div>
      </div>
    </>
  );
}

import { useState } from 'react';
import { ArrowDown, ArrowDownToLine, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { screenshots, demoProjects } from '../config/screenshots';
import { showcaseProjects, exampleFileUrl, noteUrl } from '../config/showcase';
import { ScreenshotFigure } from '../components/ScreenshotFigure';
import { PageIntro } from '../components/PageIntro';
import { Link } from '../router/RouterContext';

const filters = [
  { id: 'all', en: 'All views', fr: 'Toutes les vues' },
  { id: 'model', en: 'Modeling', fr: 'Modélisation' },
  { id: 'result', en: 'Results & diagrams', fr: 'Résultats et diagrammes' },
  { id: 'loads', en: 'Loads', fr: 'Charges' },
] as const;

const isResult = (id: string) => /-(resultats|contraintes|effort-normal)$/.test(id);

export function GalleryPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [filter, setFilter] = useState('all');
  const matches = filter === 'loads' ? [] : screenshots.filter((shot) => filter === 'all' || (filter === 'result') === isResult(shot.id));
  return (
    <>
      <PageIntro label={fr ? 'PROJETS TSA' : 'TSA PROJECTS'} title={fr ? 'Galerie' : 'Gallery'}
        intro={fr ? 'Explorez les captures de TSA, des modèles analytiques 3D aux déformées et diagrammes.' : 'Explore screenshots from TSA, from 3D analytical models to deformed shapes and result diagrams.'} />
      <div className="site-width interior-content">
        <div className="workflow-switch compact-switch" aria-label={fr ? 'Filtrer les captures' : 'Filter screenshots'}>
          {filters.map((option) => <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => setFilter(option.id)}>{option[language]}</button>)}
        </div>
        {matches.reduce<string[]>((projects, shot) => projects.includes(shot.project) ? projects : [...projects, shot.project], []).map((projectId) => {
          const demo = demoProjects.find((project) => project.id === projectId);
          const showcase = showcaseProjects.find((project) => project.id === projectId);
          const project = showcase ?? demo;
          if (!project) return null;
          const shots = matches.filter((shot) => shot.project === projectId);
          return <section key={projectId} id={projectId} className="gallery-project">
            <div className="gallery-project-heading">
              <h2>{project.title[language]}</h2>
              <div>
                <a className="text-link" href={exampleFileUrl(project.file)} download><ArrowDownToLine size={17} aria-hidden="true" />{fr ? 'Modèle TSA' : 'TSA model'}</a>
                {showcase && <a className="text-link" href={noteUrl(showcase.noteDetailed)}><FileText size={17} aria-hidden="true" />{fr ? 'Note de calcul (PDF)' : 'Calculation report (PDF)'}</a>}
              </div>
            </div>
            {showcase && <p className="gallery-limits">{showcase.limits[language]}</p>}
            <div className="gallery-grid">
              {shots.map((shot) => <ScreenshotFigure key={shot.id} id={shot.id} gallery={shots.map(({ id }) => id)} sizes="(min-width: 1050px) 385px, (min-width: 650px) 46vw, 94vw" />)}
            </div>
          </section>;
        })}
        {(filter === 'all' || filter === 'loads') && <section id="loads" className="gallery-project">
          <h2>{fr ? 'Charge répartie sur une barre' : 'Distributed load on a member'}</h2>
          <div className="detail-layout load-example">
            <figure className="surface-card load-diagram">
              <div aria-hidden="true">
                <span>q</span>
                <div className="load-arrows">{Array.from({ length: 8 }, (_, index) => <ArrowDown key={index} size={23} />)}</div>
                <div className="load-member"><b>A</b><b>B</b></div>
              </div>
              <figcaption>{fr ? 'Schéma pédagogique. Une charge uniforme q est appliquée le long de la barre AB.' : 'Teaching diagram. A uniform load q acts along member AB.'}</figcaption>
            </figure>
            <div className="detail-copy">
              <p>{fr ? 'Dans TSA, sélectionnez le cas de charge et la barre. Vérifiez le repère et l’unité de force par longueur avant de définir l’intensité.' : 'In TSA, select the load case and member. Check the axes and force-per-length unit before entering the intensity.'}</p>
              <Link to="/docs/loading/distributed-loads" className="text-link">{fr ? 'Guide des charges réparties' : 'Read the distributed loads guide'}</Link>
            </div>
          </div>
        </section>}
      </div>
    </>
  );
}

import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { screenshotById } from '../config/screenshots';
import { Lightbox } from './ScreenshotFigure';
import { ScreenshotImage } from './ScreenshotImage';
import { EngineeringIcon } from './EngineeringIcon';
import type { EngineeringIconName } from './EngineeringIcon';

const views = [
  { id: 'mixte-physique', icon: 'cube-3d-sphere', en: 'Physical model', fr: 'Modèle physique', project: { en: 'Mixed steel and concrete building', fr: 'Bâtiment mixte acier-béton' } },
  { id: 'hangar-perspective', icon: 'schema', en: 'Analytical model', fr: 'Modèle analytique', project: { en: 'Industrial steel hangar', fr: 'Hangar métallique' } },
  { id: 'haubans-resultats', icon: 'chart-dots-2', en: 'Results', fr: 'Résultats', project: { en: 'Cable-stayed bridge', fr: 'Pont à haubans' } },
] as const satisfies readonly { id: string; icon: EngineeringIconName; en: string; fr: string; project: { en: string; fr: string } }[];

export function HeroViewer() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const view = views[index];

  return (
    <figure className="hero-preview">
      <div className="preview-shell">
        <div className="preview-top">
          <span><EngineeringIcon name="box-model-2" size={17} />{fr ? 'Espace de travail TSA' : 'TSA workspace'}</span>
          <button type="button" className="preview-expand" aria-label={fr ? 'Agrandir la capture' : 'Enlarge screenshot'} onClick={() => setExpanded(true)}>
            <Maximize2 size={16} aria-hidden="true" />
          </button>
        </div>
        <div id="hero-capture" className="preview-screen">
          <ScreenshotImage key={view.id} id={view.id} sizes="(min-width: 1400px) 740px, (min-width: 960px) 54vw, 94vw" priority={index === 0} />
        </div>
        <div className="preview-tabs" role="group" aria-label={fr ? 'Vues du logiciel' : 'Software views'}>
          {views.map((option, buttonIndex) => (
            <button type="button" key={option.id} aria-pressed={index === buttonIndex} aria-controls="hero-capture"
              onClick={() => setIndex(buttonIndex)}>
              <EngineeringIcon name={option.icon} size={17} />{option[language]}
            </button>
          ))}
        </div>
      </div>
      <figcaption aria-live="polite">{view.project[language]} · {screenshotById(view.id).caption[language]}</figcaption>
      {expanded && <Lightbox ids={views.map(({ id }) => id)} start={view.id} onClose={() => setExpanded(false)} />}
    </figure>
  );
}

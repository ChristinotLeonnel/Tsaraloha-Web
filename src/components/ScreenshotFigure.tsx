import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  SCREENSHOT_HEIGHT,
  SCREENSHOT_WIDTH,
  screenshotById,
  screenshotSrc,
  type Screenshot,
} from '../config/screenshots';
import { ScreenshotImage } from './ScreenshotImage';

interface FigureProps {
  id: string;
  /** Largeur d'affichage, pour choisir la bonne image (attribut sizes). */
  sizes?: string;
  /** Image principale de la page : chargée sans attendre. */
  priority?: boolean;
  /** Captures parcourues dans l'agrandissement (par défaut : celle-ci seule). */
  gallery?: string[];
  className?: string;
  captionClassName?: string;
}

/** Capture réelle de TSA avec légende ; un clic l'agrandit (Échap ou le bouton ferment, flèches pour parcourir). */
export const ScreenshotFigure: React.FC<FigureProps> = ({ id, sizes = '(min-width: 1024px) 50vw, 100vw', priority = false, gallery, className = '', captionClassName = '' }) => {
  const { language } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);
  const shot = screenshotById(id);
  const list = gallery ?? [id];

  return (
    <figure className={`screenshot-figure ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(id)}
        className="screenshot-trigger"
        aria-label={language === 'fr' ? `Agrandir : ${shot.caption.fr}` : `Enlarge: ${shot.caption.en}`}
      >
        <ScreenshotImage id={id} sizes={sizes} priority={priority} />
        <span className="screenshot-expand" aria-hidden="true">
          <Maximize2 size={15} />
        </span>
      </button>
      <figcaption className={captionClassName}>{shot.caption[language]}</figcaption>
      {open && <Lightbox ids={list} start={open} onClose={() => setOpen(null)} />}
    </figure>
  );
};

interface LightboxProps {
  ids: string[];
  start: string;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ ids, start, onClose }) => {
  const { language } = useLanguage();
  const [index, setIndex] = useState(Math.max(0, ids.indexOf(start)));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shot: Screenshot = screenshotById(ids[index]);
  const step = useCallback((d: number) => setIndex((i) => (i + d + ids.length) % ids.length), [ids.length]);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  const fr = language === 'fr';
  return (
    <dialog
      ref={dialogRef}
      aria-label={shot.caption[language]}
      className="image-dialog"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20"
        aria-label={fr ? 'Fermer' : 'Close'}
      >
        <X className="w-5 h-5" aria-hidden />
      </button>
      <img
        key={shot.id}
        src={screenshotSrc(shot.id)}
        width={SCREENSHOT_WIDTH}
        height={SCREENSHOT_HEIGHT}
        alt={shot.alt[language]}
        className="max-h-[82vh] w-auto max-w-full h-auto rounded-lg shadow-2xl view-change"
      />
      <div className="mt-3 flex items-center gap-3 text-sm text-slate-200">
        {ids.length > 1 && (
          <button type="button" onClick={() => step(-1)} className="inline-flex shrink-0 items-center justify-center w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20" aria-label={fr ? 'Capture précédente' : 'Previous screenshot'}>
            <ChevronLeft className="w-5 h-5" aria-hidden />
          </button>
        )}
        <p className="text-center max-w-3xl" aria-live="polite">
          {shot.caption[language]}
          {ids.length > 1 && <span className="ml-2 text-slate-400">({index + 1} / {ids.length})</span>}
        </p>
        {ids.length > 1 && (
          <button type="button" onClick={() => step(1)} className="inline-flex shrink-0 items-center justify-center w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20" aria-label={fr ? 'Capture suivante' : 'Next screenshot'}>
            <ChevronRight className="w-5 h-5" aria-hidden />
          </button>
        )}
      </div>
    </dialog>
  );
};

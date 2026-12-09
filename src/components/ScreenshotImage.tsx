import { useLanguage } from '../i18n/LanguageContext';
import { SCREENSHOT_HEIGHT, SCREENSHOT_WIDTH, screenshotById, screenshotSrc, screenshotSrcSet } from '../config/screenshots';

export function ScreenshotImage({ id, sizes, priority = false, className }: {
  id: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const { language } = useLanguage();
  const shot = screenshotById(id);
  return <img src={screenshotSrc(id)} srcSet={screenshotSrcSet(id)} sizes={sizes}
    width={SCREENSHOT_WIDTH} height={SCREENSHOT_HEIGHT} alt={shot.alt[language]}
    loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined}
    className={className} />;
}

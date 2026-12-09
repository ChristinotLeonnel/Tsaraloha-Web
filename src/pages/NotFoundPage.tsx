import { House, BookOpen } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Link } from '../router/RouterContext';
import { PageIntro } from '../components/PageIntro';

export function NotFoundPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <PageIntro
    label={fr ? 'Erreur 404' : 'Error 404'}
    title={fr ? 'Page introuvable' : 'Page not found'}
    intro={fr ? 'Retrouvez les ressources de TSA depuis l’accueil ou la documentation.' : 'Find TSA resources from the home page or documentation.'}
    icon="schema"
    actions={<>
      <Link to="/" className="site-button button-cyan"><House size={17} aria-hidden="true" />{fr ? 'Retour à l’accueil' : 'Back to home'}</Link>
      <Link to="/docs" className="site-button button-ghost"><BookOpen size={17} aria-hidden="true" />Documentation</Link>
    </>}
  />;
}

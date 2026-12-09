import type { ReactNode } from 'react';
import { RouterProvider, useRouter } from './router/RouterContext';
import { ThemeProvider } from './theme/ThemeContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { FeaturesPage } from './pages/FeaturesPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { BimPage } from './pages/BimPage';
import { LicensingPage } from './pages/LicensingPage';
import { ProductDownloadsPage } from './pages/ProductDownloadsPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SupportPage } from './pages/SupportPage';
import { GalleryPage } from './pages/GalleryPage';
import type { Language } from './types';

function CurrentPage({ docs }: { docs?: ReactNode }) {
  const { currentPath } = useRouter();
  switch (currentPath) {
    case '/':
      return <Home />;
    case '/features':
      return <FeaturesPage />;
    case '/analysis':
      return <AnalysisPage />;
    case '/bim':
      return <BimPage />;
    case '/gallery':
      return <GalleryPage />;
    case '/docs':
      return docs;
    case '/licensing':
      return <LicensingPage />;
    case '/downloads':
    case '/downloads/tsa':
    case '/changelog':
      return <ProductDownloadsPage productId="tsa" />;
    case '/downloads/tsalab':
      return <ProductDownloadsPage productId="tsalab" />;
    case '/about':
    case '/roadmap':
      return <AboutPage />;
    case '/support':
      return <SupportPage />;
    case '/pricing':
    case '/co-engineering':
      return <FeaturesPage />;
    default:
      return currentPath.startsWith('/docs/') ? docs : <NotFoundPage />;
  }
}

function Site({ docs }: { docs?: ReactNode }) {
  const { language } = useLanguage();
  return (
    <div className="platform">
      <a className="skip-link" href="#content">{language === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
      <Navbar />
      <main id="content" className="platform-main" tabIndex={-1}>
        <CurrentPage docs={docs} />
      </main>
      <Footer />
    </div>
  );
}

export function App({ path, language, docs }: { path: string; language: Language; docs?: ReactNode }) {
  return (
    <RouterProvider path={path} language={language}>
      <ThemeProvider>
        <LanguageProvider>
          <Site docs={docs} />
        </LanguageProvider>
      </ThemeProvider>
    </RouterProvider>
  );
}

export default App;

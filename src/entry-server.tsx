import { renderToString } from 'react-dom/server';
import App from './App';
import type { Language } from './types';
import { DocsPage } from './pages/DocsPage';

export function renderPage(path: string, language: Language) {
  const docs = path === '/docs' || path.startsWith('/docs/') ? <DocsPage /> : undefined;
  const rendered = renderToString(<App path={path} language={language} docs={docs} />);
  // React places image preloads before the application markup.
  const bodyStart = rendered.indexOf('<div');
  return { preloads: rendered.slice(0, bodyStart), markup: rendered.slice(bodyStart) };
}

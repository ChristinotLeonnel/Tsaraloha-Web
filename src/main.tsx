import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import '@fontsource-variable/jetbrains-mono';
import './styles/index.css';
import './styles/platform.css';
import './styles/experience.css';
import App from './App';
import { routeHref, routeLocation } from './router/RouterContext';

const root = document.getElementById('root')!;
const { path, language } = routeLocation(window.location);
if (path.startsWith('/fem3d/')) {
  const guide = 'https://christinotleonnel.github.io/TSA-3D-FEM-Engine/';
  window.location.replace(guide + path.slice('/fem3d/'.length) + window.location.search + window.location.hash);
}
const search = new URLSearchParams(window.location.search);
if (search.has('lang')) {
  search.delete('lang');
  const query = search.toString();
  const url = routeHref(path + (query ? '?' + query : '') + window.location.hash, language);
  window.history.replaceState(null, '', url);
}
const versionOverride = search.has('v') && search.get('v') !== '0.1.0';

async function start() {
  const DocsPage = path === '/docs' || path.startsWith('/docs/')
    ? (await import('./pages/DocsPage')).DocsPage : undefined;
  const application = <StrictMode><App path={path} language={language} docs={DocsPage && <DocsPage />} /></StrictMode>;
  if (root.firstChild && root.dataset.path === path && root.dataset.language === language && !versionOverride) {
    hydrateRoot(root, application);
  } else {
    createRoot(root).render(application);
  }
}

void start();

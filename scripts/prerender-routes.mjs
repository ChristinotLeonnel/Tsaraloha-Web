import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { root, loadPages, appRoutes, deployment } from './docs-lib.mjs';
import { renderPage } from '../dist-ssr/entry-server.js';

const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const siteUrl = (process.env.TSA_SITE_URL || deployment.siteUrl).replace(/\/+$/, '');
const image = siteUrl + '/images/tsa/og-tsa-pont.jpg';
const pages = loadPages().filter((page) => page.valid);
const aliases = {
  '/downloads/tsa': '/downloads',
  '/changelog': '/downloads',
  '/roadmap': '/about',
  '/pricing': '/features',
  '/co-engineering': '/features',
};

const pageMeta = {
  '/': [
    ['Structural Analysis Software', 'Model structures in 2D and 3D, run linear static finite element analysis, and inspect results in TSA for Windows.'],
    ['Logiciel de calcul de structures', 'Modélisez les structures en 2D et 3D, lancez une analyse statique par éléments finis et examinez vos résultats dans TSA pour Windows.'],
  ],
  '/features': [
    ['Structural modeling and analysis features', 'Explore TSA’s tools for geometric modeling, loads, finite element analysis, results and IFC exchange.'],
    ['Fonctionnalités de modélisation et calcul', 'Explorez les outils TSA pour la modélisation, les charges, l’analyse par éléments finis, les résultats et les échanges IFC.'],
  ],
  '/analysis': [
    ['Finite element analysis with OpenSees', 'Learn about linear static structural analysis and how to inspect displacements, reactions and internal forces in TSA.'],
    ['Analyse par éléments finis avec OpenSees', 'Découvrez le calcul statique linéaire et la lecture des déplacements, réactions et efforts internes dans TSA.'],
  ],
  '/bim': [
    ['IFC and BIM exchange', 'Review the IFC import and export capabilities of the audited TSA development source.'],
    ['Échanges IFC et BIM', 'Consultez le périmètre des imports et exports IFC dans le code de développement de TSA.'],
  ],
  '/gallery': [
    ['Model and results gallery', 'View authentic TSA screenshots, structural example models and calculation reports.'],
    ['Galerie des modèles et résultats', 'Découvrez les captures de TSA, les modèles de structures et les notes de calcul de démonstration.'],
  ],
  '/docs': [
    ['TSA documentation', 'Learn to install TSA, create structural models, apply loads and review analysis results.'],
    ['Documentation TSA', 'Apprenez à installer TSA, créer un modèle, appliquer des charges et consulter les résultats.'],
  ],
  '/licensing': [
    ['Software licenses', 'Find license information for TSA and its third-party components.'],
    ['Licences du logiciel', 'Consultez les licences de TSA et de ses composants tiers.'],
  ],
  '/downloads': [
    ['Download TSA for Windows', 'Find published TSA installers, release notes, system requirements and SHA-256 checksums.'],
    ['Télécharger TSA pour Windows', 'Retrouvez l’installateur TSA, les notes de version, la configuration et les empreintes SHA-256.'],
  ],
  '/downloads/tsalab': [
    ['Download TSALab', 'See the release catalog for Tsaraloha Structural Analysis Virtual Laboratory.'],
    ['Télécharger TSALab', 'Consultez le catalogue des versions de Tsaraloha Structural Analysis Virtual Laboratory.'],
  ],
  '/about': [
    ['About Tsaraloha Structural Analysis', 'Learn about the project’s origin, goals and desktop structural engineering technology.'],
    ['À propos de Tsaraloha Structural Analysis', 'Découvrez l’origine, les objectifs et les technologies du projet TSA.'],
  ],
  '/support': [
    ['TSA support and contact', 'Get help, find troubleshooting guides or prepare a TSA GitHub issue.'],
    ['Support et contact TSA', 'Consultez les guides de dépannage ou préparez une demande d’assistance TSA sur GitHub.'],
  ],
  '/404': [
    ['Page not found', 'Find the TSA homepage or documentation.'],
    ['Page introuvable', 'Accédez à l’accueil ou à la documentation de TSA.'],
  ],
};

const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const languages = ['en', 'fr'];
const localized = (route, lang) => (lang === 'fr' ? '/fr' : '') + (route === '/' ? '/' : route + '/');
const urlFor = (route, lang) => siteUrl + localized(route, lang);
const meta = (attribute, key, value) => '<meta ' + attribute + '="' + key + '" content="' + esc(value) + '">';
const hreflang = (route, values) => [...values, 'x-default'].map((lang) =>
  '<link rel="alternate" hreflang="' + lang + '" href="' + esc(urlFor(route, lang === 'x-default' ? values[0] : lang)) + '">').join('\n    ');

const paths = new Set([...appRoutes(), ...pages.map((page) => page.path)]);
const docPages = new Map(pages.map((page) => [page.language + ':' + page.path, page]));
const entries = [];

function build(route, lang) {
  const targetRoute = aliases[route] ?? route;
  const page = docPages.get(lang + ':' + targetRoute);
  const isFallback = targetRoute.startsWith('/docs/') && !page;
  const fallback = isFallback ? docPages.get('fr:' + targetRoute) : undefined;
  const fallbackLanguage = fallback?.language ?? lang;
  const metadata = (page ?? fallback)?.data;
  const [title, description] = metadata
    ? [metadata.title, metadata.description ?? 'TSA documentation.']
    : pageMeta[targetRoute][lang === 'fr' ? 1 : 0];
  const fullTitle = title + ' | TSA';
  const canonical = urlFor(targetRoute, fallbackLanguage);
  const translated = !targetRoute.startsWith('/docs/') ||
    languages.every((language) => docPages.has(language + ':' + targetRoute));
  if (!isFallback && !aliases[route] && route !== '/404') entries.push({ route, lang, translated });

  const structured = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Tsaraloha Structural Analysis',
    alternateName: 'TSA',
    applicationCategory: 'EngineeringApplication',
    operatingSystem: 'Windows',
    url: urlFor('/', lang),
    inLanguage: lang,
    description,
  };
  const head = [
    '<link rel="canonical" href="' + esc(canonical) + '">',
    ...(translated && !aliases[route] && route !== '/404' ? [hreflang(route, languages)] : []),
    ...(route === '/404' || isFallback ? [meta('name', 'robots', 'noindex, follow')] : []),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Tsaraloha Structural Analysis'),
    meta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_GB'),
    meta('property', 'og:url', canonical),
    meta('property', 'og:title', fullTitle),
    meta('property', 'og:description', description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', lang === 'fr' ? 'Pont en treillis dans TSA' : 'A truss bridge in TSA'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', fullTitle),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
    ...(route === '/' ? ['<script type="application/ld+json">' + JSON.stringify(structured).replace(/</g, '\\u003c') + '</script>'] : []),
  ];
  const { preloads, markup } = renderPage(route, lang);
  return template.replace('<html lang="en"', '<html lang="' + lang + '"')
    .replace(/<title>[^<]*<\/title>/, () => '<title>' + esc(fullTitle) + '</title>')
    .replace(/<meta name="description"[^>]*>/, () => meta('name', 'description', description))
    .replace('<!-- tsa-metadata -->', () => head.join('\n    ') + '\n    ' + preloads)
    .replace('<div id="root"></div>', () => '<div id="root" data-path="' + route + '" data-language="' + lang + '">' + markup + '</div>');
}

for (const route of paths) {
  for (const lang of languages) {
    const folder = join(dist, localized(route, lang).slice(1));
    const target = join(folder, 'index.html');
    if (route !== '/' && existsSync(target)) throw new Error(target + ' collides with a public asset.');
    mkdirSync(folder, { recursive: true });
    writeFileSync(target, build(route, lang));
  }
}

const notFound = build('/404', 'en');
writeFileSync(join(dist, '404.html'), notFound);
const sitemap = entries.map(({ route, lang, translated }) =>
  '  <url><loc>' + esc(urlFor(route, lang)) + '</loc>' + (translated
    ? [...languages, 'x-default'].map((locale) => '<xhtml:link rel="alternate" hreflang="' + locale + '" href="' +
      esc(urlFor(route, locale === 'x-default' ? 'en' : locale)) + '" />').join('') : '') + '</url>').join('\n');
writeFileSync(join(dist, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + sitemap + '\n</urlset>\n');
writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n');
console.log(paths.size * 2 + ' pages rendues ; ' + entries.length + ' URL indexables.');

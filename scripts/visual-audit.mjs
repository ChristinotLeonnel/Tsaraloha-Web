// Audit visuel et fonctionnel du site construit (npm run audit:visual), sans dépendance : pilote Chrome par le
// protocole DevTools (WebSocket natif de Node ≥ 22).
//
// Pour chaque page et chaque résolution : erreurs et avertissements de console, exceptions, requêtes en échec,
// images cassées, débordement horizontal (éléments fautifs), boutons et liens sans nom accessible, images sans
// texte alternatif, polices chargées, liens internes vers une route inconnue ; capture pleine page.
// Puis : menu mobile, menu « Plus », navigation au clavier (ordre et visibilité du focus).
//
// Usage : node scripts/visual-audit.mjs [--base http://localhost:4179] [--out audit-out] [--pages /,/docs] [--theme light]
//         Variable CHROME_PATH si Chrome n'est pas à l'emplacement habituel. Le site doit être servi
//         (npm run build && npx vite preview --port 4179). Code de sortie 1 si un problème est trouvé.

import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { appRoutes, loadPages } from './docs-lib.mjs';

const arg = (name, def) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : def;
};
const BASE = arg('--base', 'http://localhost:4179').replace(/\/+$/, '');
// Préfixe des adresses du site (ex. /Tsaraloha-Web sous GitHub Pages), retiré avant de contrôler les liens internes.
const BASE_PATH = new URL(BASE).pathname.replace(/\/+$/, '');
const OUT = resolve(arg('--out', 'audit-out'));
const widths = arg('--sizes', '1920,1366,768,390').split(',');
const SIZES = [
  { name: '1920', width: 1920, height: 1080, mobile: false },
  { name: '1366', width: 1366, height: 768, mobile: false },
  { name: '768', width: 768, height: 1024, mobile: true },
  { name: '390', width: 390, height: 844, mobile: true },
].filter(({ name }) => widths.includes(name));
if (!SIZES.length) throw new Error('Aucune largeur reconnue.');
const knownRoutes = new Set([...appRoutes(), '/docs', ...loadPages().filter((page) => page.valid).map((page) => page.path)]);
const allRoutes = process.argv.includes('--all-routes');
const DEFAULT_PAGES = ['/', '/features', '/analysis', '/bim', '/gallery', '/docs', '/docs/modeling/sections-materials',
  '/downloads', '/downloads/tsalab', '/licensing', '/about', '/support', '/page-inexistante',
  '/fr/', '/fr/features', '/fr/analysis', '/fr/bim', '/fr/gallery', '/fr/docs', '/fr/downloads', '/fr/about', '/fr/support', '/fr/licensing'];
const PAGES = allRoutes ? [...knownRoutes].flatMap((path) => [path, path === '/' ? '/fr/' : '/fr' + path])
  : (arg('--pages', '') || DEFAULT_PAGES.join(',')).split(',');
const THEME = arg('--theme', ''); // light | dark : thème imposé (sinon celui par défaut du site)
const axePath = arg('--axe', '');
const axeScript = axePath ? readFileSync(axePath, 'utf8') : '';

const CHROME = process.env.CHROME_PATH ||
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => existsSync(p));
if (!CHROME) {
  console.error('Chrome introuvable : définir CHROME_PATH');
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Client DevTools minimal ---------------------------------------------------------------------------
class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = [];
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method) for (const l of this.listeners) l(msg);
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((res, rej) => this.pending.set(id, { res, rej }));
  }
  on(fn) { this.listeners.push(fn); }
}

async function launch() {
  const profile = join(tmpdir(), `tsa-audit-${process.pid}`);
  const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0',
    `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((res, rej) => {
    let buf = '';
    proc.stderr.on('data', (d) => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) res(m[1]);
    });
    setTimeout(() => rej(new Error('Chrome ne répond pas')), 20000);
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  return { proc, cdp: new Cdp(ws) };
}

// --- Analyse d'une page (exécutée dans la page) ----------------------------------------------------------
const PAGE_PROBE = `(() => {
  const vw = window.innerWidth;
  const describe = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    const cls = (el.getAttribute('class') || '').split(/\\s+/).filter(Boolean).slice(0, 3).join('.');
    if (cls) s += '.' + cls;
    const txt = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 40);
    return txt ? s + ' « ' + txt + ' »' : s;
  };
  const visible = (el) => { const r = el.getBoundingClientRect(); const st = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && st.display !== 'none'; };
  const overflow = [];
  if (document.documentElement.scrollWidth > vw + 1) {
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && r.width > 0 && visible(el)) {
        // élément le plus profond fautif seulement
        if (![...el.children].some((c) => c.getBoundingClientRect().right > vw + 1)) overflow.push(describe(el) + ' → ' + Math.round(r.right) + 'px');
      }
      if (overflow.length >= 8) break;
    }
  }
  const brokenImages = [...document.images].filter((i) => (!i.complete || i.naturalWidth === 0) && visible(i)).map((i) => i.getAttribute('src'));
  const imageCount = [...document.images].filter(visible).length;
  const noAlt = [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.getAttribute('src'));
  const unnamed = [...document.querySelectorAll('button, a[href], [role=button]')].filter((el) => visible(el) &&
    !(el.textContent || '').trim() && !el.getAttribute('aria-label') && !el.getAttribute('title') &&
    !el.getAttribute('aria-labelledby') && !el.querySelector('img[alt]:not([alt=""])')).map(describe).slice(0, 10);
  const links = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
  const fonts = [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')))];
  const clipped = [...document.querySelectorAll('h1,h2,h3,button,a')].filter((el) => visible(el) &&
    el.scrollWidth > el.clientWidth + 2 && ['hidden', 'clip'].includes(getComputedStyle(el).overflowX)).map(describe).slice(0, 6);
  const emptyIcons = [...document.querySelectorAll('svg:has(use)')].filter((icon) => visible(icon) && !icon.getBBox().width)
    .map((icon) => icon.querySelector('use').getAttribute('href'));
  return { title: document.title, overflow, brokenImages, imageCount, noAlt, unnamed, links, fonts, clipped,
           emptyIcons, headings: document.querySelectorAll('main h1').length,
           height: document.documentElement.scrollHeight };
})()`;

async function openTarget(cdp) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => cdp.send(m, p, sessionId);
  await s('Page.enable');
  await s('Runtime.enable');
  await s('Log.enable');
  await s('Network.enable');
  if (axeScript) await s('Page.addScriptToEvaluateOnNewDocument', { source: axeScript });
  await s('Page.addScriptToEvaluateOnNewDocument', { source: `(() => {
    window.auditVitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.auditVitals.lcp = Math.round(entry.startTime);
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.auditVitals.cls += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  })()` });
  if (THEME) await s('Page.addScriptToEvaluateOnNewDocument', { source: `try { localStorage.setItem('tsa_theme', '${THEME}'); } catch (e) {}` });
  return { s, sessionId, targetId };
}

async function navigate(s, url, quick = false) {
  await s('Page.navigate', { url });
  await sleep(quick ? 220 : 420);
  // Défilement jusqu'en bas : les images en chargement différé (loading="lazy") sont chargées puis contrôlées
  await s('Runtime.evaluate', { awaitPromise: true, expression: `(async () => {
    const step = Math.max(300, innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 45)); }
    await Promise.all([...document.images].map((i) => i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 1800); })));
    scrollTo({ top: 0, behavior: 'instant' });
  })()` });
  await sleep(quick ? 60 : 300);
}

async function evaluate(s, expr) {
  const r = await s('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result.value;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const { proc, cdp } = await launch();
  const problems = [];
  const report = [];
  const events = [];
  cdp.on((msg) => events.push(msg));
  try {
    const { s, sessionId } = await openTarget(cdp);
    for (const size of SIZES) {
      await s('Emulation.setDeviceMetricsOverride', { width: size.width, height: size.height, deviceScaleFactor: 1, mobile: size.mobile });
      await s('Emulation.setTouchEmulationEnabled', { enabled: size.mobile });
      for (const page of PAGES) {
        events.length = 0;
        await navigate(s, BASE + page, allRoutes);
        const probe = await evaluate(s, PAGE_PROBE);
        const mine = events.filter((e) => e.sessionId === sessionId);
        const consoleErrors = mine.filter((e) => (e.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(e.params.type)))
          .map((e) => `${e.params.type} : ${e.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 160)}`);
        const exceptions = mine.filter((e) => e.method === 'Runtime.exceptionThrown').map((e) => e.params.exceptionDetails.exception?.description?.slice(0, 160) ?? e.params.exceptionDetails.text);
        const logErrors = mine.filter((e) => e.method === 'Log.entryAdded' && e.params.entry.level === 'error').map((e) => `${e.params.entry.text} ${e.params.entry.url ?? ''}`.slice(0, 180));
        const failed = mine.filter((e) => e.method === 'Network.loadingFailed' && !e.params.canceled).map((e) => e.params.errorText);
        const http = mine.filter((e) => e.method === 'Network.responseReceived' && e.params.response.status >= 400)
          .map((e) => `${e.params.response.status} ${e.params.response.url}`);
        const badLinks = probe.links.filter((h) => h.startsWith('/') && !h.startsWith('//'))
          .map((h) => (BASE_PATH && (h === BASE_PATH || h.startsWith(`${BASE_PATH}/`)) ? h.slice(BASE_PATH.length) : h))
          .map((h) => h.split(/[?#]/)[0].replace(/^\/fr(?=\/|$)/, '').replace(/\/+$/, '') || '/')
          .filter((h) => !knownRoutes.has(h) && !/\.\w{2,5}$/.test(h));
        const vitals = await evaluate(s, 'window.auditVitals');
        const wcag = axeScript ? await evaluate(s, `axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })
          .then(({ violations }) => violations.map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.map(({ target }) => target) })))`) : [];
        const entry = { page, size: size.name, ...probe, vitals, wcag, consoleErrors, exceptions, logErrors, failed, http, badLinks: [...new Set(badLinks)] };
        delete entry.links;
        report.push(entry);
        const issues = [];
        if (consoleErrors.length) issues.push(`console : ${consoleErrors.join(' | ')}`);
        if (exceptions.length) issues.push(`exception : ${exceptions.join(' | ')}`);
        const expected404 = page === '/page-inexistante';
        if (logErrors.length && !expected404) issues.push(`journal : ${logErrors.join(' | ')}`);
        if (http.length && page !== '/page-inexistante') issues.push(`HTTP : ${http.join(' | ')}`);
        if (failed.length) issues.push(`réseau : ${failed.join(' | ')}`);
        if (probe.brokenImages.length) issues.push(`images cassées : ${probe.brokenImages.join(', ')}`);
        if (probe.noAlt.length) issues.push(`images sans alt : ${probe.noAlt.join(', ')}`);
        if (probe.emptyIcons.length) issues.push(`icônes non rendues : ${probe.emptyIcons.join(', ')}`);
        if (probe.headings !== 1) issues.push(`titres principaux : ${probe.headings}`);
        if (probe.overflow.length) issues.push(`débordement horizontal : ${probe.overflow.join(' ; ')}`);
        if (probe.unnamed.length) issues.push(`sans nom accessible : ${probe.unnamed.join(' ; ')}`);
        if (probe.clipped.length) issues.push(`texte coupé : ${probe.clipped.join(' ; ')}`);
        if (entry.badLinks.length) issues.push(`liens internes inconnus : ${entry.badLinks.join(', ')}`);
        for (const violation of wcag) issues.push(`axe-core : ${violation.id} (${violation.nodes.join(' | ')})`);
        for (const i of issues) problems.push(`${page} @${size.name} — ${i}`);
        // Capture pleine page (hauteur bornée)
        if (!allRoutes) {
          const h = Math.min(probe.height, 7000);
          const shot = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true,
            clip: { x: 0, y: 0, width: size.width, height: h, scale: 1 } });
          writeFileSync(join(OUT, `${(page.replace(/\//g, '_') || '_').replace(/^_/, '') || 'home'}_${size.name}.png`), Buffer.from(shot.data, 'base64'));
        }
      }
    }

    // --- Interactions ---------------------------------------------------------------------------------
    const interactions = [];
    // Menu mobile
    await s('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await navigate(s, BASE + '/');
    const mobile = await evaluate(s, `(() => {
      const b = [...document.querySelectorAll('header button[aria-controls]')].find((x) => x.offsetParent !== null && x.getAttribute('aria-controls') !== 'nav-more-menu');
      if (!b) return { ok: false, why: 'bouton du menu introuvable' };
      const name = b.getAttribute('aria-label') || '';
      b.click();
      return new Promise((r) => setTimeout(() => {
        const drawer = document.getElementById(b.getAttribute('aria-controls') || '') || document.querySelector('header nav[aria-label]');
        const links = drawer ? drawer.querySelectorAll('a[href]').length : 0;
        r({ ok: links >= 5 && drawer.offsetParent !== null, name, expanded: b.getAttribute('aria-expanded'), links });
      }, 400));
    })()`);
    interactions.push(['menu mobile', mobile]);
    if (!mobile.ok) problems.push(`menu mobile : ${JSON.stringify(mobile)}`);
    await s('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const mobileShot = await s('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(OUT, 'interaction_menu_mobile.png'), Buffer.from(mobileShot.data, 'base64'));

    // Recherche globale et interactions.
    await s('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false });
    await s('Emulation.setTouchEmulationEnabled', { enabled: false });
    const interaction = async (label, expression) => {
      const result = await evaluate(s, expression);
      interactions.push([label, result]);
      if (!result) problems.push(label);
    };
    const escape = async () => {
      await s('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await s('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await sleep(120);
    };
    await navigate(s, BASE + '/');
    await interaction('menu Produit', `(() => {
      const summary = document.querySelector('.product-menu summary');
      summary.focus();
      summary.click();
      return summary.parentElement.open && summary.parentElement.querySelectorAll('a[href]').length === 3;
    })()`);
    await escape();
    await interaction('Échap ferme le menu Produit', 'document.activeElement === document.querySelector(".product-menu summary") && !document.querySelector(".product-menu").open');
    await interaction('aperçu interactif de l’accueil', `(async () => {
      const button = document.querySelectorAll('.preview-tabs button')[1];
      button.click();
      await new Promise((resolve) => setTimeout(resolve, 120));
      const image = document.querySelector('#hero-capture img');
      if (!image.src.includes('hangar-perspective') || button.getAttribute('aria-pressed') !== 'true') return false;
      const expand = document.querySelector('.preview-expand');
      expand.focus();
      expand.click();
      await new Promise((resolve) => setTimeout(resolve, 100));
      return Boolean(document.querySelector('dialog[open] img')?.src.includes('hangar-perspective'));
    })()`);
    await escape();
    await interaction('retour du focus après la visionneuse de l’accueil',
      'document.querySelector("dialog[open]") === null && document.activeElement === document.querySelector(".preview-expand")');
    await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await interaction('préférence de mouvement réduit', `(() => {
      const nodes = ['.hero-copy', '.hero-preview', '.hero-metal', '.reveal-section'].map((selector) => document.querySelector(selector));
      return matchMedia('(prefers-reduced-motion: reduce)').matches && nodes.every((node) => getComputedStyle(node).animationName === 'none');
    })()`);
    await s('Emulation.setEmulatedMedia', { features: [] });
    const transitionMarker = await s('Page.addScriptToEvaluateOnNewDocument', { source: `addEventListener('pagereveal', (event) => {
      window.auditViewTransition = Boolean(event.viewTransition);
    });` });
    await navigate(s, BASE + '/');
    await evaluate(s, 'document.querySelector(".hero-copy a[href$=\'/features/\']").click()');
    await sleep(620);
    await interaction('transition native vers les fonctionnalités', `location.pathname.endsWith('/features/') &&
      (!('PageRevealEvent' in window) || window.auditViewTransition === true)`);
    await s('Page.removeScriptToEvaluateOnNewDocument', { identifier: transitionMarker.identifier });
    await navigate(s, BASE + '/');
    await interaction('recherche globale IFC', `(async () => {
      const b = document.querySelector('header [aria-keyshortcuts]');
      b.focus();
      b.click();
      await new Promise((done) => setTimeout(done, 570));
      const input = document.querySelector('dialog[open] input');
      if (!input || input !== document.activeElement) return false;
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'IFC');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((done) => setTimeout(done, 135));
      return Boolean(document.querySelector('dialog[open] a[href*="/docs/bim/ifc/"]'));
    })()`);
    await escape();
    await interaction('Échap ferme la recherche et rétablit le focus',
      'document.querySelector("dialog[open]") === null && document.activeElement === document.querySelector("header [aria-keyshortcuts]")');
    await interaction('mise à jour de l’aperçu', `(async () => {
      document.querySelectorAll('.workflow-switch button')[2].click();
      await new Promise((done) => setTimeout(done, 100));
      return document.querySelector('#workflow-detail img').src.includes('haubans-resultats');
    })()`);
    await navigate(s, BASE + '/gallery/');
    await interaction('filtres et visionneuse', `(async () => {
      document.querySelectorAll('.workflow-switch button')[2].click();
      await new Promise((done) => setTimeout(done, 80));
      const shot = document.querySelector('#haubans figure button');
      if (!shot || document.querySelector('#hangar')) return false;
      shot.focus();
      shot.click();
      await new Promise((done) => setTimeout(done, 80));
      const dialog = document.querySelector('dialog[open]');
      if (!dialog) return false;
      const old = dialog.querySelector('img').src;
      dialog.querySelector('[aria-label="Next screenshot"]').click();
      await new Promise((done) => setTimeout(done, 80));
      return dialog.querySelector('img').src !== old;
    })()`);
    await escape();
    await interaction('visionneuse fermée et focus restauré', 'document.querySelector("dialog[open]") === null && document.activeElement === document.querySelector("#haubans figure button")');
    await interaction('filtre de la galerie par projet', `(async () => {
      const select = document.querySelector('.gallery-project-filter select');
      select.value = 'haubans';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise((resolve) => setTimeout(resolve, 100));
      return document.querySelectorAll('#gallery-results .gallery-project').length === 1 && Boolean(document.querySelector('#haubans'));
    })()`);
    await navigate(s, BASE + '/support/');
    await interaction('validité et brouillon de support sans publication', `(async () => {
      const form = document.querySelector('form');
      if (form.checkValidity()) return false;
      form.elements.topic.value = 'bug';
      form.elements.topic.dispatchEvent(new Event('change', { bubbles: true }));
      form.elements.subject.value = 'Audit local';
      form.elements.message.value = 'Description du test';
      if (!form.checkValidity()) return false;
      form.requestSubmit();
      await new Promise((done) => setTimeout(done, 80));
      const draft = form.querySelector('a[href*="/issues/new"]');
      return Boolean(draft && draft.href.includes('Audit+local') && draft.href.includes('Description+du+test'));
    })()`);
    await navigate(s, BASE + '/downloads/');
    await interaction('lien installateur et empreinte', `(() => {
      const asset = document.querySelector('.asset-details a');
      const checksum = document.querySelector('.checksum code');
      const history = document.querySelector('.release-entry');
      history.querySelector('summary').click();
      return asset?.href.endsWith('TSA-0.1.0-windows-x64-setup.exe') && checksum?.textContent.length === 64 && history.open;
    })()`);
    await cdp.send('Browser.grantPermissions', { origin: new URL(BASE).origin, permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] });
    await interaction('copie de l’empreinte SHA-256', `(async () => {
      const checksum = document.querySelector('.checksum code').textContent;
      document.querySelector('.checksum button').click();
      await new Promise((resolve) => setTimeout(resolve, 180));
      return await navigator.clipboard.readText() === checksum;
    })()`);
    await navigate(s, BASE + '/docs/modeling/sections-materials/?v=0.1.0');
    await evaluate(s, 'document.querySelector(".locale-control").click()');
    await sleep(480);
    await interaction('changement de langue avec article et version conservés',
      'document.documentElement.lang === "fr" && location.pathname.endsWith("/fr/docs/modeling/sections-materials/") && location.search === "?v=0.1.0"');
    await navigate(s, BASE + '/docs/');
    await interaction('recherche dans la documentation', `(async () => {
      const input = document.querySelector('#docs-sidebar input');
      if (!input) return false;
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'distributed loads');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((done) => setTimeout(done, 160));
      return Boolean(document.querySelector('#docs-sidebar a[href*="/docs/loading/distributed-loads/"]') ||
        document.querySelector('#docs-sidebar [role="option"]')?.textContent.toLowerCase().includes('distributed'));
    })()`);
    await s('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await navigate(s, BASE + '/docs/');
    await interaction('recherche documentaire et chapitres sur mobile', `(async () => {
      const input = document.querySelector('#docs-sidebar input');
      const toggle = document.querySelector('.docs-menu-toggle');
      const chapters = document.querySelector('#docs-chapters');
      if (!input?.getClientRects().length || chapters.getClientRects().length) return false;
      toggle.click();
      await new Promise((resolve) => setTimeout(resolve, 100));
      return toggle.getAttribute('aria-expanded') === 'true' && Boolean(chapters.getClientRects().length);
    })()`);
    await s('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false });

    // Navigation au clavier : 14 tabulations depuis le haut de la page d'accueil
    await navigate(s, BASE + '/');
    const focusTrail = [];
    for (let i = 0; i < 14; i++) {
      await s('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      await s('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      await sleep(60);
      focusTrail.push(await evaluate(s, `(() => { const el = document.activeElement; if (!el || el === document.body) return null;
        const st = getComputedStyle(el); const ring = st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) > 0 || st.boxShadow !== 'none';
        return { el: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\\s+/g, ' ').slice(0, 30), ring }; })()`));
    }
    const noRing = focusTrail.filter((f) => f && !f.ring).map((f) => f.el);
    interactions.push(['clavier', focusTrail]);
    if (focusTrail.every((f) => !f)) problems.push('clavier : aucun élément ne reçoit le focus');
    if (noRing.length) problems.push(`clavier : focus non visible sur ${noRing.join(', ')}`);

    writeFileSync(join(OUT, 'report.json'), JSON.stringify({ base: BASE, report, interactions }, null, 2));
    const fonts = [...new Set(report.flatMap((r) => r.fonts))];
    console.log(`${PAGES.length} pages × ${SIZES.length} résolutions ; polices chargées : ${fonts.join(', ') || 'aucune'}`);
    const images = report.filter((r) => r.size === SIZES[0].name).map((r) => `${r.page} ${r.imageCount}`).join(', ');
    console.log(`images chargées et visibles (${SIZES[0].name} px) : ${images}`);
    for (const [name, value] of interactions) console.log(`${name} : ${JSON.stringify(value)}`);
    if (problems.length) {
      console.log(`\n${problems.length} problème(s) :`);
      for (const p of problems) console.log(' - ' + p);
    } else console.log('\nAucun problème détecté.');
    console.log(`Captures et rapport : ${OUT}`);
    process.exitCode = problems.length ? 1 : 0;
  } finally {
    proc.kill();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});

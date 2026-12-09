import { useState } from 'react';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Clipboard, Monitor, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageIntro } from '../components/PageIntro';
import { Link } from '../router/RouterContext';
import { distribution, latestStable, productById, releasesOf } from '../config/downloads';
import type { Release, ReleaseAsset, ProductId } from '../config/downloads';
import { releaseRepo } from '../config/platform';
import type { Language } from '../types';

function releaseDate(date: string, language: Language) {
  return new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}

function sizeLabel(size: number, language: Language) {
  return new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(size / 1048576) + (language === 'fr' ? ' Mio' : ' MiB');
}

function AssetDetails({ asset }: { asset: ReleaseAsset }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [feedback, setFeedback] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(asset.sha256);
      setFeedback(fr ? 'Empreinte copiée.' : 'Checksum copied.');
    } catch {
      setFeedback(fr ? 'Sélectionnez et copiez l’empreinte affichée.' : 'Select and copy the displayed checksum.');
    }
  }

  return <div className="asset-details">
    <p className="asset-name">{asset.name}</p>
    <p>{distribution.formats[asset.format][language]}</p>
    <a className="site-button button-dark" href={asset.url}><ArrowDownToLine size={18} aria-hidden="true" />{fr ? 'Télécharger' : 'Download'} · {sizeLabel(asset.size, language)}</a>
    {asset.sha256 && <div className="checksum">
      <span><ShieldCheck size={17} aria-hidden="true" />SHA-256</span><code>{asset.sha256}</code>
      <button type="button" className="icon-control" aria-label={fr ? 'Copier l’empreinte SHA-256' : 'Copy SHA-256 checksum'} onClick={copy}><Clipboard size={18} aria-hidden="true" /></button>
      <p role="status">{feedback}</p>
    </div>}
  </div>;
}

function notesUrl(release: Release) {
  return release.pageUrl.startsWith('https://github.com/') ? release.pageUrl
    : releaseRepo + '/releases/tag/' + encodeURIComponent(release.tag);
}

export function ProductDownloadsPage({ productId }: { productId: ProductId }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const product = productById(productId);
  const data = releasesOf(productId);
  const latest = latestStable(productId);
  const title = fr ? 'Télécharger ' + product.name : 'Download ' + product.name;
  return (
    <>
      <PageIntro label="Distribution" title={title} icon="box-model-2"
        intro={fr ? 'Retrouvez les fichiers publiés, leurs empreintes et les instructions d’installation.' : 'Find published files, checksums and installation instructions.'}
        actions={<><a className="site-button button-cyan" href="#current-release"><ArrowDownToLine size={17} aria-hidden="true" />{fr ? 'Versions disponibles' : 'Available releases'}</a>
          <a className="site-button button-ghost" href="#releases">{fr ? 'Historique des versions' : 'Release history'}<ArrowRight size={17} aria-hidden="true" /></a></>} />
      <div className="site-width interior-content">
        <div className="download-layout">
          <section className="surface-card download-primary" aria-labelledby="current-release">
            <div className="release-card-top"><span className="workflow-icon"><Monitor size={24} aria-hidden="true" /></span>
              {latest && <span className="release-badge">{fr ? 'Version stable' : 'Stable release'}</span>}</div>
            <h2 id="current-release">{latest ? product.name + ' ' + latest.version : (fr ? 'Version stable' : 'Stable release')}</h2>
            {latest ? <>
              <p>{fr ? 'Publication du ' : 'Released '}{releaseDate(latest.publishedAt, language)}</p>
              {latest.assets.map((asset) => <AssetDetails key={asset.name} asset={asset} />)}
              <div className="action-row">
                <Link to={notesUrl(latest)} className="text-link">{fr ? 'Notes de publication GitHub' : 'GitHub release notes'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                {latest.checksumsUrl && <a className="text-link" href={latest.checksumsUrl}>SHA256SUMS.txt <ArrowDownToLine size={16} aria-hidden="true" /></a>}
              </div>
            </> : <p>{fr ? 'Aucun fichier stable publié dans le catalogue.' : 'There are no published stable files in the catalog.'}</p>}
          </section>
          <aside className="surface-card requirements-card" aria-labelledby="requirements">
            <h2 id="requirements">{fr ? 'Configuration système' : 'System requirements'}</h2>
            <dl>
              <div><dt>{fr ? 'Systèmes documentés' : 'Documented systems'}</dt><dd>Windows 10 / 11 · x64</dd></div>
              <div><dt>{fr ? 'Affichage 3D' : '3D graphics'}</dt><dd>{distribution.graphics[language]}</dd></div>
              <div><dt>{fr ? 'Minimum et configuration recommandée' : 'Minimum and recommended hardware'}</dt><dd>{distribution.notMeasured[language]}</dd></div>
            </dl>
            <Link to="/docs/getting-started/system-requirements" className="text-link">{fr ? 'Voir les prérequis' : 'Read system requirements'} <ArrowRight size={16} aria-hidden="true" /></Link>
          </aside>
        </div>

        <section className="download-section surface-card install-card detail-copy" aria-labelledby="installation-heading">
          <h2 id="installation-heading">{fr ? 'Installation' : 'Installation'}</h2>
          <ol>
            <li>{fr ? 'Téléchargez un paquet compatible affiché dans le catalogue.' : 'Download a compatible package shown in the catalog.'}</li>
            <li>{fr ? 'Calculez l’empreinte SHA-256 dans PowerShell et comparez-la à celle indiquée pour le fichier.' : 'Calculate the SHA-256 checksum in PowerShell and compare it with the checksum shown for the file.'}</li>
            <li>{fr ? 'Ouvrez l’installateur et suivez l’assistant. Pour une archive portable, extrayez le dossier puis lancez l’application.' : 'Run the installer and follow the wizard. For a portable archive, extract the folder and start the application.'}</li>
          </ol>
          <pre className="install-command"><code>Get-FileHash -Algorithm SHA256 -LiteralPath .\{latest?.assets[0]?.name ?? '<file>'}</code></pre>
          <Link to="/docs/getting-started/installation" className="text-link">{fr ? 'Guide d’installation' : 'Installation guide'} <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>

        <section id="releases" className="download-section" aria-labelledby="release-history">
          <h2 id="release-history">{fr ? 'Historique des versions' : 'Release history'}</h2>
          {data.releases.length === 0 && <p>{fr ? 'Le catalogue ne contient aucune version pour ce produit.' : 'The catalog contains no releases for this product.'}</p>}
          {data.releases.map((release) => <details key={release.tag} className="release-entry">
            <summary><strong>{product.name} {release.version}</strong><span>{releaseDate(release.publishedAt, language)} · {release.channel === 'stable' ? 'Stable' : (fr ? 'Préversion' : 'Preview')}</span></summary>
            <div className="release-body">
              <p>{fr ? 'Fichiers et notes de cette publication.' : 'Files and notes for this release.'}</p>
              <Link to={notesUrl(release)} className="text-link">{fr ? 'Lire les notes de version' : 'Read release notes'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <ul>{release.assets.map((asset) => <li key={asset.name}><a href={asset.url}>{asset.name} · {sizeLabel(asset.size, language)}</a></li>)}</ul>
            </div>
          </details>)}
          <Link to={releaseRepo + '/releases'} className="text-link">{fr ? 'Toutes les publications GitHub' : 'All GitHub releases'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>
    </>
  );
}

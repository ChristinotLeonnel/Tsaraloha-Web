import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Bug, LifeBuoy, MessageSquarePlus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageIntro } from '../components/PageIntro';
import { Link } from '../router/RouterContext';
import { releaseRepo, sourceRepo } from '../config/platform';

const topics = [
  { id: 'support', en: 'Assistance', fr: 'Assistance', prefix: '[Support]' },
  { id: 'bug', en: 'Bug report', fr: 'Signalement de bug', prefix: '[Bug]' },
  { id: 'feature', en: 'Feature suggestion', fr: 'Suggestion de fonctionnalité', prefix: '[Feature]' },
] as const;

export function SupportPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [topic, setTopic] = useState<string>('support');
  const [draft, setDraft] = useState('');
  const [invalid, setInvalid] = useState(false);
  const destination = releaseRepo + '/issues';
  const cards = [
    { icon: BookOpen, label: fr ? 'Guides d’utilisation' : 'User guides', to: '/docs' },
    { icon: LifeBuoy, label: fr ? 'Dépannage' : 'Troubleshooting', to: '/docs/troubleshooting' },
    { icon: Bug, label: fr ? 'Tickets GitHub' : 'GitHub issues', to: destination },
  ];

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!subject || !message) {
      setInvalid(true);
      return;
    }
    const selected = topics.find(({ id }) => id === topic) ?? topics[0];
    const version = String(data.get('version') ?? '').trim();
    const body = version ? 'TSA version: ' + version + '\n\n' + message : message;
    setDraft(destination + '/new?' + new URLSearchParams({ title: selected.prefix + ' ' + subject, body }));
    setInvalid(false);
  }

  return (
    <>
      <PageIntro label={fr ? 'AIDE ET CONTACT' : 'HELP AND CONTACT'} title={fr ? 'Support' : 'Support'}
        intro={fr ? 'Trouvez un guide, signalez un problème ou proposez une amélioration à l’équipe TSA.' : 'Find a guide, report a problem or suggest an improvement to the TSA team.'} />
      <div className="site-width interior-content">
        <div className="support-links">{cards.map(({ icon: Icon, label, to }) => <Link key={to} to={to} className="surface-card support-link"><Icon size={21} aria-hidden="true" />{label}<ArrowRight size={17} aria-hidden="true" /></Link>)}</div>
        <div className="detail-layout support-layout">
          <section className="surface-card support-form-card" aria-labelledby="contact-heading">
            <h2 id="contact-heading"><MessageSquarePlus size={24} aria-hidden="true" />{fr ? 'Contacter le projet' : 'Contact the project'}</h2>
            <p id="contact-privacy">{fr ? 'Préparez un brouillon de ticket public GitHub. Évitez les informations confidentielles. Vous pourrez le relire et choisir de le publier après connexion.' : 'Prepare a public GitHub issue draft. Leave out confidential information. You can review the draft and choose whether to publish it after signing in.'}</p>
            <form onSubmit={prepare} onInput={() => { setDraft(''); setInvalid(false); }} aria-describedby="contact-privacy">
              <div className="form-pair">
                <label>{fr ? 'Type de demande' : 'Request type'}<select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)}>{topics.map((item) => <option key={item.id} value={item.id}>{item[language]}</option>)}</select></label>
                <label>{fr ? 'Version de TSA (facultatif)' : 'TSA version (optional)'}<input name="version" maxLength={35} placeholder="0.1.0" /></label>
              </div>
              <label>{fr ? 'Sujet' : 'Subject'}<input name="subject" required maxLength={100} /></label>
              <label>{fr ? 'Description' : 'Description'}<textarea name="message" required maxLength={1200} rows={5} /></label>
              {invalid && <p role="alert">{fr ? 'Saisissez un sujet et une description.' : 'Enter a subject and a description.'}</p>}
              <div className="action-row"><button type="submit" className="site-button button-dark">{fr ? 'Préparer le brouillon' : 'Prepare draft'} <ArrowRight size={17} aria-hidden="true" /></button>
                {draft && <Link to={draft} className="text-link">{fr ? 'Ouvrir le brouillon sur GitHub' : 'Open draft on GitHub'} <ArrowUpRight size={17} aria-hidden="true" /></Link>}
              </div>
              <p role="status" className="sr-only">{draft ? (fr ? 'Brouillon prêt.' : 'Draft ready.') : ''}</p>
            </form>
          </section>
          <aside className="detail-copy faq">
            <h2>{fr ? 'Questions fréquentes' : 'Frequently asked questions'}</h2>
            <details><summary>{fr ? 'Où trouver l’installateur ?' : 'Where is the installer?'}</summary><p><Link to="/downloads">{fr ? 'Télécharger la version Windows publiée' : 'Download the published Windows release'}</Link></p></details>
            <details><summary>{fr ? 'Comment signaler un bug ?' : 'How do I report a bug?'}</summary><p>{fr ? 'Indiquez les étapes de reproduction, la version, et les résultats attendus et observés.' : 'Provide reproduction steps, the version, and the expected and actual outcomes.'}</p><Link to="/docs/troubleshooting/reporting-bugs" className="text-link">{fr ? 'Guide de signalement' : 'Bug reporting guide'}</Link></details>
            <details><summary>{fr ? 'Quelles analyses sont disponibles ?' : 'Which analyses are available?'}</summary><p><Link to="/analysis">{fr ? 'Voir le périmètre du calcul' : 'Review the analysis scope'}</Link></p></details>
            <h2>{fr ? 'Contribuer sur GitHub' : 'Contribute on GitHub'}</h2>
            <ul>
              <li><Link to={destination + '/new?title=%5BBug%5D%20'} className="text-link">{fr ? 'Ouvrir un rapport de bug' : 'Open a bug report'} <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
              <li><Link to={destination + '/new?title=%5BFeature%5D%20'} className="text-link">{fr ? 'Proposer une fonctionnalité' : 'Request a feature'} <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
            </ul>
            <Link to={sourceRepo} className="text-link">{fr ? 'Dépôt source TSA' : 'TSA source repository'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </aside>
        </div>
      </div>
    </>
  );
}

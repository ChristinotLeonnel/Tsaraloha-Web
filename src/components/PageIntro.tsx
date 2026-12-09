import { SEOHead } from './SEOHead';

export function PageIntro({ label, title, intro }: { label: string; title: string; intro: string }) {
  return (
    <div className="page-intro">
      <SEOHead title={title} description={intro} />
      <div className="site-width">
        <p className="section-label"><span />{label}</p>
        <h1>{title}</h1>
        <p className="page-description">{intro}</p>
      </div>
    </div>
  );
}

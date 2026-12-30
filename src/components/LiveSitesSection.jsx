import Link from './Link.jsx';
import liveSites from '../data/liveSites.js';

// Live Sites: the three sites that are actually running.
export default function LiveSitesSection() {
  return (
    <section className="pf-sec" id="websites">
      <header className="pf-sec-head">
        <span className="pf-num">06</span>
        <div className="pf-sec-title">
          <h2 className="pf-h2">Live Sites</h2>
          <p className="pf-line">
            Sites running right now, each one opens from its link. Behance holds nine more
            projects, linked in the contact block.
          </p>
        </div>
        <span className="pf-count">{liveSites.length} Website Design</span>
      </header>
      <div className="pf-sites">
        {liveSites.map((site) => (
          <article className="pf-site" key={site.title}>
            <div className="pf-site-shot">
              <img src={site.img} alt={site.title} loading="lazy" />
            </div>
            <h3 className="pf-site-t">{site.title}</h3>
            <p className="pf-site-l">{site.line}</p>
            <Link href={site.href}>{site.label}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

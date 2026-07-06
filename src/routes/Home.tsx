import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';
import { subdomains } from '../data/subdomains';

function Home() {
  const [activeSubdomain, setActiveSubdomain] = useState(subdomains[0].id);
  const selected = useMemo(
    () => subdomains.find((entry) => entry.id === activeSubdomain) ?? subdomains[0],
    [activeSubdomain],
  );

  return (
    <>
      <section className="container hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">FaviTech</span>
          <h1 className="page-title">Build a reactive company website that adapts to every audience.</h1>
          <p className="text-lead">
            Launch marketing, blog, and portal experiences on one modern React platform with
            interactive page previews and clear multi-subdomain structure.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="button button-primary">
              Start your project
            </Link>
            <Link to="/services" className="button button-secondary">
              Explore services
            </Link>
          </div>
        </div>
        <aside className="hero-summary">
          <div className="card hero-card">
            <h2>Live preview panel</h2>
            <p className="text-lead">Select a subdomain below to see how FaviTech presents each section clearly and dynamically.</p>
          </div>
          <div className="hero-stat">
            <strong>{selected.title}</strong>
            <p>{selected.description}</p>
          </div>
          <div className="pill-list">
            {selected.highlights.map((highlight) => (
              <span key={highlight} className="pill-item">
                {highlight}
              </span>
            ))}
          </div>
          <Link to={`/subdomain/${selected.id}`} className="button button-primary">
            View sample page
          </Link>
        </aside>
      </section>

      <section className="container">
        <div className="section-header">
          <h2>Choose your subdomain strategy</h2>
          <p className="text-lead">
            Tap through a sample experience to see how each dedicated site section supports your overall brand.
          </p>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {subdomains.map((subdomain) => (
            <FeatureCard
              key={subdomain.id}
              title={subdomain.title}
              description={subdomain.description}
              active={subdomain.id === activeSubdomain}
              onClick={() => setActiveSubdomain(subdomain.id)}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;

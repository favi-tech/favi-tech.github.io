import { useParams, Link } from 'react-router-dom';
import { subdomains } from '../data/subdomains';

function SubdomainPage() {
  const { subdomain } = useParams<{ subdomain: string }>();
  const current = subdomains.find((entry) => entry.id === subdomain);

  if (!current) {
    return (
      <section className="container">
        <h1 className="page-title">Subdomain not found</h1>
        <p className="text-lead">The requested FaviTech subdomain page does not exist.</p>
        <Link to="/" className="button button-secondary">
          Return to home
        </Link>
      </section>
    );
  }

  const related = subdomains.filter((entry) => entry.id !== current.id);

  return (
    <section className="container">
      <div className="section-header">
        <h1 className="page-title">{current.title}</h1>
        <p className="text-lead">{current.description}</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {current.highlights.map((item) => (
          <div key={item} className="card feature-card feature-highlight">
            <h2>{item}</h2>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Why this subdomain works</h2>
        <p className="text-lead">
          FaviTech helps every subdomain feel part of one cohesive brand, while giving each audience a
          focused place to explore marketing content, blog entries, or secure portal workflows.
        </p>
      </div>

      <div className="section-header">
        <h2>Other FaviTech segments</h2>
        <p className="text-lead">Explore the remaining sections of the website to see your full multi-domain architecture.</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {related.map((item) => (
          <Link key={item.id} to={`/subdomain/${item.id}`} className="card subdomain-card">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>

      <Link to="/contact" className="button button-primary">
        Talk to FaviTech
      </Link>
    </section>
  );
}

export default SubdomainPage;

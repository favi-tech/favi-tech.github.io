import { useState } from 'react';
import Button from '../components/Button';

const services = [
  {
    id: 'marketing',
    title: 'Marketing Website',
    description:
      'Create high-converting landing pages, campaign experiences, and product storytelling for your audience.',
    highlights: ['Responsive design systems', 'Conversion-oriented page layouts', 'SEO-friendly content structure'],
  },
  {
    id: 'blog',
    title: 'Content & Blog',
    description: 'Publish company updates, technical articles, and industry insights on a dedicated editorial subdomain.',
    highlights: ['Article series setup', 'Author and category structure', 'Featured content promotion'],
  },
  {
    id: 'portal',
    title: 'Client Portal',
    description: 'Build a secure client portal for account access, support, and user-specific workflows.',
    highlights: ['Dashboard experiences', 'Customer support tools', 'Secure login flows'],
  },
];

function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section className="container">
      <div className="section-header">
        <h1 className="page-title">FaviTech Services</h1>
        <p className="text-lead">
          Explore the exact service path that matches your business goals, from marketing launch pages to secure client portals.
        </p>
      </div>
      <div className="tab-list">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            className={`tab-button ${service.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(service.id)}
          >
            {service.title}
          </button>
        ))}
      </div>
      <div className="service-detail card">
        <h2>{activeService.title}</h2>
        <p className="text-lead">{activeService.description}</p>
        <div className="pill-list">
          {activeService.highlights.map((point) => (
            <span key={point} className="pill-item">
              {point}
            </span>
          ))}
        </div>
        <Button variant="secondary">Schedule a discovery call</Button>
      </div>
    </section>
  );
}

export default Services;

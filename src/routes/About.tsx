function About() {
  return (
    <section className="container">
      <h1 className="page-title">About FaviTech</h1>
      <p className="text-lead">
        FaviTech is a digital solutions company that creates websites, SaaS portals, and
        communication platforms for modern enterprises. Our focus is on user experience,
        brand clarity, and flexible deployment across marketing, blog, and portal subdomains.
      </p>
      <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="card">
          <h2>Brand-first design</h2>
          <p>We help teams tell their story clearly through polished design systems and digital products.</p>
        </div>
        <div className="card">
          <h2>Subdomain architecture</h2>
          <p>
            Each section of your company website can live on its own subdomain, for cleaner routing and easier
            hosting management.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;

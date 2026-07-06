import { useState, type FormEvent } from 'react';
import Button from '../components/Button';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field: 'name' | 'email' | 'message', value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError('Please complete every field before submitting.');
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <section className="container contact-page">
      <div className="section-header">
        <h1 className="page-title">Contact FaviTech</h1>
        <p className="text-lead">
          Ready to launch your multi-subdomain company website? Reach out and we’ll build the right
          experience for your business.
        </p>
      </div>
      <div className="grid contact-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <div className="card contact-info">
          <h2>Get in touch</h2>
          <p>Email: hello@favitech.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <p>We’ll respond within one business day with a tailored proposal.</p>
        </div>
        <form className="card form-card" onSubmit={handleSubmit}>
          {submitted && (
            <div className="status-card status-success">
              Thank you! Your message has been received and a FaviTech team member will contact you soon.
            </div>
          )}
          {error && <div className="status-card status-error">{error}</div>}

          <label className="form-field">
            <span>Name</span>
            <input
              className="input-field"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Your name"
            />
          </label>
          <label className="form-field">
            <span>Email</span>
            <input
              className="input-field"
              type="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="hello@company.com"
            />
          </label>
          <label className="form-field">
            <span>Message</span>
            <textarea
              className="textarea-field"
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              placeholder="Tell us about your project goals"
              rows={6}
            />
          </label>
          <Button type="submit">Send message</Button>
        </form>
      </div>
    </section>
  );
}

export default Contact;

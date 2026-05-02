import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './PublicPage.css';

const DEMO_BIZ = {
  slug: 'demo-clinic',
  name: 'HealthFirst Clinic',
  tagline: 'Your health is our priority',
  description: 'A trusted multi-specialty clinic offering quality healthcare for the whole family. Our experienced doctors and staff are committed to providing personalized, compassionate care.',
  category: 'clinic',
  phone: '+91 98765 43210',
  email: 'care@healthfirst.com',
  address: '12, Anna Salai, T. Nagar, Chennai – 600017',
  whatsapp: '+919876543210',
  instagram: '@healthfirstclinic',
  hours: 'Mon–Sat: 9am–8pm | Sun: 10am–2pm',
  primaryColor: '#0ea5e9',
  isDemo: true,
  services: [
    { name: 'General Consultation', price: '₹300', description: 'Expert consultation with our experienced general physicians.' },
    { name: 'Blood Tests', price: 'From ₹199', description: 'Complete blood count, sugar, thyroid, and more.' },
    { name: 'Pediatric Care', price: '₹350', description: 'Specialized care for infants, children, and teenagers.' },
    { name: 'ECG / Heart Check', price: '₹500', description: 'Electrocardiogram and basic cardiac screening.' },
    { name: 'Vaccination', price: 'Varies', description: 'All standard adult and child vaccinations available.' },
    { name: 'Home Visit', price: '₹800', description: "Doctor visit at your doorstep for elderly or immobile patients." },
  ]
};

export default function PublicPage() {
  const { slug } = useParams();
  const [biz, setBiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    api.get(`/public/${slug}`)
      .then(({ data }) => setBiz(data))
      .catch(() => {
        // Fall back to demo data if slug matches
        if (slug === 'demo-clinic') {
          setBiz(DEMO_BIZ);
        } else {
          setNotFound(true);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { toast.error('Name and phone are required'); return; }
    setSubmitting(true);
    try {
      if (biz?.isDemo) {
        await new Promise(r => setTimeout(r, 800));
        setSubmitted(true);
        setForm({ name: '', phone: '', email: '', service: '', message: '' });
        return;
      }
      await api.post(`/public/${slug}/leads`, form);
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', service: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="pub-loading">Loading...</div>;
  if (notFound) return (
    <div className="pub-notfound">
      <div>🔍</div>
      <h2>Page not found</h2>
      <p>This business page doesn't exist or has been unpublished.</p>
    </div>
  );

  const color = biz.primaryColor || '#f97316';

  return (
    <div className="pub-page" style={{ '--biz-color': color }}>
      {biz.isDemo && (
        <div className="demo-banner">
          ✨ This is a <strong>demo page</strong> — your real page will look just like this!
          &nbsp;<a href="/register">Create yours free →</a>
        </div>
      )}
      {/* Hero */}
      <header className="pub-hero" style={{ background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)` }}>
        <div className="pub-container">
          <div className="pub-logo" style={{ background: color }}>{biz.name[0]}</div>
          <h1 className="pub-name">{biz.name}</h1>
          {biz.tagline && <p className="pub-tagline">{biz.tagline}</p>}
          <div className="pub-meta">
            <span className="pub-category">{biz.category}</span>
            {biz.hours && <span className="pub-hours">⏰ {biz.hours}</span>}
          </div>
          {biz.description && <p className="pub-desc">{biz.description}</p>}
        </div>
      </header>

      <div className="pub-container pub-body">
        {/* Services */}
        {biz.services?.length > 0 && (
          <section className="pub-section">
            <h2 className="pub-section-title">Our Services</h2>
            <div className="services-grid">
              {biz.services.map((s, i) => (
                <div key={i} className="service-card" style={{ borderTop: `3px solid ${color}` }}>
                  <div className="service-name">{s.name}</div>
                  {s.price && <div className="service-price" style={{ color }}>{s.price}</div>}
                  {s.description && <div className="service-desc">{s.description}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact + Form */}
        <div className="pub-two-col">
          {/* Contact */}
          <section className="pub-contact">
            <h2 className="pub-section-title">Contact Us</h2>
            <div className="contact-items">
              {biz.phone && (
                <a href={`tel:${biz.phone}`} className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>{biz.phone}</span>
                </a>
              )}
              {biz.whatsapp && (
                <a href={`https://wa.me/${biz.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="contact-item">
                  <span className="contact-icon">💬</span>
                  <span>WhatsApp: {biz.whatsapp}</span>
                </a>
              )}
              {biz.email && (
                <a href={`mailto:${biz.email}`} className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span>{biz.email}</span>
                </a>
              )}
              {biz.address && (
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>{biz.address}</span>
                </div>
              )}
              {biz.instagram && (
                <a href={`https://instagram.com/${biz.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="contact-item">
                  <span className="contact-icon">📸</span>
                  <span>{biz.instagram}</span>
                </a>
              )}
            </div>
          </section>

          {/* Inquiry form */}
          <section className="pub-form-section">
            <h2 className="pub-section-title">Send an Inquiry</h2>
            {submitted ? (
              <div className="success-msg" style={{ borderColor: color }}>
                <div className="success-icon" style={{ background: color }}>✓</div>
                <h3>We'll be in touch!</h3>
                <p>Thank you for your inquiry. We'll contact you shortly.</p>
                <button className="btn btn-outline btn-sm" onClick={() => setSubmitted(false)}>
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pub-form">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input className="form-input" placeholder="John Doe"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone *</label>
                  <input className="form-input" placeholder="+91 98765 43210"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="you@email.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                {biz.services?.length > 0 && (
                  <div className="form-group">
                    <label className="form-label">Service Interested In</label>
                    <select className="form-input" value={form.service}
                      onChange={e => setForm({ ...form, service: e.target.value })}>
                      <option value="">Select a service</option>
                      {biz.services.map((s, i) => <option key={i} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                )}
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-input" rows={3} placeholder="Any details or questions..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-lg pub-submit" disabled={submitting}
                  style={{ background: color, color: 'white' }}>
                  {submitting ? 'Sending...' : 'Send Inquiry →'}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>

      <footer className="pub-footer">
        <span>Powered by <strong>BizLaunch</strong></span>
      </footer>
    </div>
  );
}

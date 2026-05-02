import { Link } from 'react-router-dom';
import './Landing.css';

const features = [
  { icon: '🌐', title: 'Instant Landing Page', desc: 'Auto-generated page with your business info, services, and contact details.' },
  { icon: '📩', title: 'Lead Collection', desc: 'Customers submit inquiries directly from your page, right into your dashboard.' },
  { icon: '📊', title: 'Lead Dashboard', desc: 'Track, manage, and convert inquiries into paying customers.' },
  { icon: '⚡', title: 'Live in Minutes', desc: 'No coding. No designers. Set up your page and start getting leads today.' },
];

const categories = ['🏥 Clinics', '💇 Salons', '🍽️ Restaurants', '🛍️ Retail', '📚 Coaching', '💪 Gyms'];

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="container nav-inner">
          <div className="nav-logo">⬡ BizLaunch</div>
          <div className="nav-links">
            <Link to="/login" className="btn btn-ghost">Log in</Link>
            <Link to="/register" className="btn btn-primary">Get Started Free</Link>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-badge">🚀 Built for local businesses</div>
          <h1 className="hero-title">
            Your business,<br />
            <span className="hero-accent">online in minutes.</span>
          </h1>
          <p className="hero-subtitle">
            Create a beautiful landing page, collect leads, and manage customer inquiries — no coding required.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary btn-lg">Start for Free →</Link>
            <Link to="/biz/demo-clinic" className="btn btn-outline btn-lg">See Demo Page</Link>
          </div>
          <div className="hero-categories">
            {categories.map(c => (
              <span key={c} className="category-chip">{c}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Everything you need to grow</h2>
          <div className="features-grid">
            {features.map(f => (
              <div key={f.title} className="feature-card card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready to get your first customer online?</h2>
          <p>Join hundreds of local businesses growing with BizLaunch.</p>
          <Link to="/register" className="btn btn-primary btn-lg">Create Your Page — Free</Link>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container">
          <span>⬡ BizLaunch</span>
          <span>Built for local businesses everywhere.</span>
        </div>
      </footer>
    </div>
  );
}

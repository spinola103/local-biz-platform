import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './BusinessForm.css';

const CATEGORIES = ['clinic', 'salon', 'restaurant', 'retail', 'education', 'gym', 'other'];

export default function BusinessSetup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', tagline: '', description: '', category: 'other',
    phone: '', email: '', address: '', whatsapp: '', instagram: '',
    hours: 'Mon–Sat: 9am–6pm', primaryColor: '#f97316',
    services: [{ name: '', price: '', description: '' }]
  });

  const updateService = (i, field, val) => {
    const s = [...form.services];
    s[i] = { ...s[i], [field]: val };
    setForm({ ...form, services: s });
  };

  const addService = () => {
    setForm({ ...form, services: [...form.services, { name: '', price: '', description: '' }] });
  };

  const removeService = (i) => {
    setForm({ ...form, services: form.services.filter((_, idx) => idx !== i) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        services: form.services.filter(s => s.name.trim())
      };
      await api.post('/business', payload);
      toast.success('Business page created!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create business');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="biz-form-page fade-in">
      <div className="biz-form-header">
        <h1>Create Your Business Page</h1>
        <p>Fill in your details to generate your free landing page.</p>
      </div>

      <form onSubmit={handleSubmit} className="biz-form">
        {/* Basic Info */}
        <div className="form-section card">
          <h3 className="form-section-title">Basic Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Business Name *</label>
              <input className="form-input" placeholder="Dr. Priya's Wellness Clinic"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input className="form-input" placeholder="Your health is our priority"
              value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" rows={3} placeholder="Tell customers about your business..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
        </div>

        {/* Contact */}
        <div className="form-section card">
          <h3 className="form-section-title">Contact Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Phone *</label>
              <input className="form-input" placeholder="+91 98765 43210"
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="info@yourbiz.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp</label>
              <input className="form-input" placeholder="+91 98765 43210"
                value={form.whatsapp} onChange={e => setForm({ ...form, whatsapp: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Instagram Handle</label>
              <input className="form-input" placeholder="@yourbusiness"
                value={form.instagram} onChange={e => setForm({ ...form, instagram: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Address</label>
            <input className="form-input" placeholder="123 Main St, Chennai, TN"
              value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Business Hours</label>
            <input className="form-input" placeholder="Mon–Sat: 9am–6pm"
              value={form.hours} onChange={e => setForm({ ...form, hours: e.target.value })} />
          </div>
        </div>

        {/* Services */}
        <div className="form-section card">
          <h3 className="form-section-title">Services</h3>
          <div className="services-list">
            {form.services.map((s, i) => (
              <div key={i} className="service-row">
                <div className="form-grid service-grid">
                  <div className="form-group">
                    <label className="form-label">Service Name</label>
                    <input className="form-input" placeholder="General Consultation"
                      value={s.name} onChange={e => updateService(i, 'name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Price</label>
                    <input className="form-input" placeholder="₹500"
                      value={s.price} onChange={e => updateService(i, 'price', e.target.value)} />
                  </div>
                </div>
                <div className="service-row-footer">
                  <input className="form-input" placeholder="Brief description (optional)"
                    value={s.description} onChange={e => updateService(i, 'description', e.target.value)} />
                  {form.services.length > 1 && (
                    <button type="button" className="btn btn-ghost btn-sm remove-btn"
                      onClick={() => removeService(i)}>✕</button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={addService}>
            + Add Service
          </button>
        </div>

        {/* Appearance */}
        <div className="form-section card">
          <h3 className="form-section-title">Appearance</h3>
          <div className="form-group color-group">
            <label className="form-label">Brand Color</label>
            <div className="color-picker-row">
              <input type="color" className="color-input" value={form.primaryColor}
                onChange={e => setForm({ ...form, primaryColor: e.target.value })} />
              <span className="color-value">{form.primaryColor}</span>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg submit-btn" disabled={loading}>
          {loading ? 'Creating...' : 'Create My Page →'}
        </button>
      </form>
    </div>
  );
}

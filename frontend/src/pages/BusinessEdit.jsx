import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './BusinessForm.css';

const CATEGORIES = ['clinic', 'salon', 'restaurant', 'retail', 'education', 'gym', 'other'];

export default function BusinessEdit() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState(null);

  useEffect(() => {
    api.get('/business/me').then(({ data }) => {
      if (data) {
        setForm({
          name: data.name || '',
          tagline: data.tagline || '',
          description: data.description || '',
          category: data.category || 'other',
          phone: data.phone || '',
          email: data.email || '',
          address: data.address || '',
          whatsapp: data.whatsapp || '',
          instagram: data.instagram || '',
          hours: data.hours || 'Mon–Sat: 9am–6pm',
          primaryColor: data.primaryColor || '#f97316',
          services: data.services?.length ? data.services : [{ name: '', price: '', description: '' }]
        });
      }
      setFetching(false);
    }).catch(() => setFetching(false));
  }, []);

  const updateService = (i, field, val) => {
    const s = [...form.services];
    s[i] = { ...s[i], [field]: val };
    setForm({ ...form, services: s });
  };

  const addService = () => setForm({ ...form, services: [...form.services, { name: '', price: '', description: '' }] });
  const removeService = (i) => setForm({ ...form, services: form.services.filter((_, idx) => idx !== i) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, services: form.services.filter(s => s.name.trim()) };
      await api.put('/business/me', payload);
      toast.success('Business page updated!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading">Loading...</div>;
  if (!form) return <div className="loading">Business not found. <a href="/setup">Create one</a></div>;

  return (
    <div className="biz-form-page fade-in">
      <div className="biz-form-header">
        <h1>Edit Business Page</h1>
        <p>Update your information — changes go live instantly.</p>
      </div>

      <form onSubmit={handleSubmit} className="biz-form">
        <div className="form-section card">
          <h3 className="form-section-title">Basic Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Business Name *</label>
              <input className="form-input" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} required />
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
            <input className="form-input" value={form.tagline}
              onChange={e => setForm({ ...form, tagline: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" rows={3} value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
        </div>

        <div className="form-section card">
          <h3 className="form-section-title">Contact Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp</label>
              <input className="form-input" value={form.whatsapp}
                onChange={e => setForm({ ...form, whatsapp: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Instagram</label>
              <input className="form-input" value={form.instagram}
                onChange={e => setForm({ ...form, instagram: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Address</label>
            <input className="form-input" value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Business Hours</label>
            <input className="form-input" value={form.hours}
              onChange={e => setForm({ ...form, hours: e.target.value })} />
          </div>
        </div>

        <div className="form-section card">
          <h3 className="form-section-title">Services</h3>
          <div className="services-list">
            {form.services.map((s, i) => (
              <div key={i} className="service-row">
                <div className="form-grid service-grid">
                  <div className="form-group">
                    <label className="form-label">Service Name</label>
                    <input className="form-input" value={s.name}
                      onChange={e => updateService(i, 'name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Price</label>
                    <input className="form-input" value={s.price}
                      onChange={e => updateService(i, 'price', e.target.value)} />
                  </div>
                </div>
                <div className="service-row-footer">
                  <input className="form-input" placeholder="Brief description"
                    value={s.description} onChange={e => updateService(i, 'description', e.target.value)} />
                  {form.services.length > 1 && (
                    <button type="button" className="btn btn-ghost btn-sm remove-btn"
                      onClick={() => removeService(i)}>✕</button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={addService}>+ Add Service</button>
        </div>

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
          {loading ? 'Saving...' : 'Save Changes →'}
        </button>
      </form>
    </div>
  );
}

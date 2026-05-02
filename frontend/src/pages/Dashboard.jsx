import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [stats, setStats] = useState({ total: 0, newLeads: 0, converted: 0 });
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const APP_URL = import.meta.env.VITE_APP_URL || window.location.origin;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bizRes, statsRes, leadsRes] = await Promise.all([
          api.get('/business/me'),
          api.get('/business/stats'),
          api.get('/leads')
        ]);
        setBusiness(bizRes.data);
        setStats(statsRes.data);
        setRecentLeads(leadsRes.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const copyLink = () => {
    if (!business) return;
    navigator.clipboard.writeText(`${APP_URL}/biz/${business.slug}`);
    toast.success('Link copied!');
  };

  if (loading) return <div className="loading">Loading...</div>;

  if (!business) {
    return (
      <div className="no-business fade-in">
        <div className="no-biz-icon">🏪</div>
        <h2>Set up your business page</h2>
        <p>Create your free landing page and start collecting leads today.</p>
        <Link to="/setup" className="btn btn-primary btn-lg">Create Business Page →</Link>
      </div>
    );
  }

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p className="text-muted">Welcome back, {user?.name?.split(' ')[0]}!</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline btn-sm" onClick={copyLink}>
            🔗 Copy Page Link
          </button>
          <a
            href={`/biz/${business.slug}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark btn-sm"
          >
            ↗ View Page
          </a>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-label">Total Leads</div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-hint">All time inquiries</div>
        </div>
        <div className="stat-card card">
          <div className="stat-label">New Leads</div>
          <div className="stat-value new">{stats.newLeads}</div>
          <div className="stat-hint">Needs follow-up</div>
        </div>
        <div className="stat-card card">
          <div className="stat-label">Converted</div>
          <div className="stat-value converted">{stats.converted}</div>
          <div className="stat-hint">Turned into customers</div>
        </div>
      </div>

      {/* Business info */}
      <div className="biz-info-card card">
        <div className="biz-info-header">
          <div>
            <h3>{business.name}</h3>
            <span className="biz-category">{business.category}</span>
          </div>
          <Link to="/edit" className="btn btn-outline btn-sm">Edit Page</Link>
        </div>
        <div className="biz-link">
          <span className="link-label">Your page:</span>
          <a href={`/biz/${business.slug}`} target="_blank" rel="noreferrer" className="page-link">
            {APP_URL}/biz/{business.slug}
          </a>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="recent-leads">
        <div className="section-header">
          <h2>Recent Leads</h2>
          <Link to="/leads" className="btn btn-ghost btn-sm">View all →</Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="empty-leads card">
            <div>📭</div>
            <p>No leads yet. Share your page link to start collecting inquiries!</p>
          </div>
        ) : (
          <div className="leads-list">
            {recentLeads.map(lead => (
              <div key={lead._id} className="lead-item card">
                <div className="lead-avatar">{lead.name[0].toUpperCase()}</div>
                <div className="lead-info">
                  <div className="lead-name">{lead.name}</div>
                  <div className="lead-meta">{lead.phone} {lead.service ? `· ${lead.service}` : ''}</div>
                </div>
                <span className={`badge badge-${lead.status}`}>{lead.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

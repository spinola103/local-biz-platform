import { useEffect, useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './LeadsPage.css';

const STATUSES = ['new', 'contacted', 'converted', 'closed'];

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/leads')
      .then(({ data }) => setLeads(data))
      .catch(() => toast.error('Failed to load leads'))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.patch(`/leads/${id}`, { status });
      setLeads(leads.map(l => l._id === id ? data : l));
      toast.success('Status updated');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const deleteLead = async (id) => {
    if (!confirm('Delete this lead?')) return;
    try {
      await api.delete(`/leads/${id}`);
      setLeads(leads.filter(l => l._id !== id));
      toast.success('Lead deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const filtered = filter === 'all' ? leads : leads.filter(l => l.status === filter);

  if (loading) return <div className="loading">Loading leads...</div>;

  return (
    <div className="leads-page fade-in">
      <div className="leads-header">
        <div>
          <h1>Leads</h1>
          <p className="leads-count">{leads.length} total inquiry{leads.length !== 1 ? 'ies' : 'y'}</p>
        </div>
      </div>

      <div className="filter-tabs">
        {['all', ...STATUSES].map(s => (
          <button
            key={s}
            className={`filter-tab ${filter === s ? 'active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
            {s === 'all' ? ` (${leads.length})` : ` (${leads.filter(l => l.status === s).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state card">
          <div>📭</div>
          <p>No {filter === 'all' ? '' : filter} leads yet.</p>
        </div>
      ) : (
        <div className="leads-table-wrap card">
          <table className="leads-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Service</th>
                <th>Message</th>
                <th>Status</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(lead => (
                <tr key={lead._id}>
                  <td>
                    <div className="lead-name-cell">
                      <div className="lead-av">{lead.name[0].toUpperCase()}</div>
                      <span>{lead.name}</span>
                    </div>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <span>{lead.phone}</span>
                      {lead.email && <span className="email">{lead.email}</span>}
                    </div>
                  </td>
                  <td>{lead.service || '—'}</td>
                  <td className="message-cell">{lead.message || '—'}</td>
                  <td>
                    <select
                      className={`status-select status-${lead.status}`}
                      value={lead.status}
                      onChange={e => updateStatus(lead._id, e.target.value)}
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                  <td className="date-cell">
                    {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </td>
                  <td>
                    <button className="btn btn-ghost btn-sm delete-btn" onClick={() => deleteLead(lead._id)}>
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Plus, Clock, CheckCircle, AlertCircle, Eye, Search, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';

const ClientDashboard = () => {
  const { user } = useAuth();
  const [firs, setFirs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ status: '', type: '' });
  const navigate = useNavigate();

  const fetchFIRs = async () => {
    try {
      const params = {};
      if (filter.status) params.status = filter.status;
      if (filter.type) params.type = filter.type;
      const { data } = await api.get('/fir/mine', { params });
      setFirs(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFIRs(); }, [filter]);

  const stats = {
    total: firs.length,
    pending: firs.filter(f => f.currentStatus === 'Pending').length,
    active: firs.filter(f => !['Pending', 'Resolved', 'Rejected'].includes(f.currentStatus)).length,
    resolved: firs.filter(f => f.currentStatus === 'Resolved').length,
  };

  return (
    <div style={{ minHeight: '100vh', padding: '88px 24px 40px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '6px' }}>
            My Reports
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Welcome back, <span style={{ color: '#818cf8' }}>{user?.name}</span>. Track all your filed FIRs and complaints.
          </p>
        </div>
        <Link to="/file-fir" style={{ textDecoration: 'none' }}>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '11px 20px' }}>
            <Plus size={16} /> File New Report
          </button>
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Total Filed', value: stats.total, icon: <FileText size={18} />, color: '#6366f1' },
          { label: 'Pending', value: stats.pending, icon: <Clock size={18} />, color: '#f59e0b' },
          { label: 'In Progress', value: stats.active, icon: <AlertCircle size={18} />, color: '#06b6d4' },
          { label: 'Resolved', value: stats.resolved, icon: <CheckCircle size={18} />, color: '#10b981' },
        ].map((stat, i) => (
          <div key={i} className="card" style={{ padding: '20px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: `${stat.color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: stat.color,
              }}>
                {stat.icon}
              </div>
            </div>
            <div style={{ fontSize: '28px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", color: stat.color }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <select
          value={filter.type}
          onChange={(e) => setFilter({ ...filter, type: e.target.value })}
          className="input-field"
          style={{ width: 'auto', padding: '8px 14px', fontSize: '13px' }}
        >
          <option value="">All Types</option>
          <option value="FIR">FIR</option>
          <option value="Complaint">Complaint</option>
        </select>
        <select
          value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
          className="input-field"
          style={{ width: 'auto', padding: '8px 14px', fontSize: '13px' }}
        >
          <option value="">All Statuses</option>
          {['Pending','Under Review','On Hold','Accepted','Rejected','Inspector Assigned','Investigation Started','Action Taken','Evidence Collected','In Progress','Resolved'].map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* FIR List */}
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}>
          <div className="spinner" />
        </div>
      ) : firs.length === 0 ? (
        <div className="card" style={{ padding: '60px', textAlign: 'center' }}>
          <div style={{
            width: '60px', height: '60px', borderRadius: '16px',
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', color: '#6366f1',
          }}>
            <FileText size={24} />
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>No Reports Filed</h3>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
            You have not filed any FIRs or complaints yet.
          </p>
          <Link to="/file-fir" style={{ textDecoration: 'none' }}>
            <button className="btn-primary">File Your First Report</button>
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {firs.map((fir) => (
            <div key={fir._id} className="card" style={{
              padding: '20px 24px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexWrap: 'wrap', gap: '12px', cursor: 'pointer',
            }}
              onClick={() => navigate(`/track/${fir._id}`)}
            >
              <div style={{ flex: 1, minWidth: '200px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <span style={{
                    fontSize: '11px', padding: '2px 8px', borderRadius: '4px', fontWeight: '600',
                    background: fir.type === 'FIR' ? 'rgba(99,102,241,0.15)' : 'rgba(6,182,212,0.15)',
                    color: fir.type === 'FIR' ? '#818cf8' : '#22d3ee',
                    border: `1px solid ${fir.type === 'FIR' ? 'rgba(99,102,241,0.3)' : 'rgba(6,182,212,0.3)'}`,
                  }}>
                    {fir.type}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', fontFamily: "'Space Grotesk', sans-serif" }}>
                    {fir.firNumber}
                  </span>
                </div>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', marginBottom: '4px' }}>
                  {fir.title}
                </h3>
                <p style={{ fontSize: '12px', color: '#475569' }}>
                  {fir.station} &bull; Filed {format(new Date(fir.createdAt), 'MMM d, yyyy')}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <StatusBadge status={fir.currentStatus} />
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/track/${fir._id}`); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '8px 14px', borderRadius: '8px',
                    background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                    color: '#818cf8', fontSize: '13px', cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  <Eye size={14} /> Track
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;

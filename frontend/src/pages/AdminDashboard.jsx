import { useState, useEffect } from 'react';
import {
  FileText, CheckCircle, XCircle, Clock, AlertTriangle,
  Search, Eye, User2, Bell, RefreshCw, X, MapPin, Calendar,
  Shield, ArrowRight
} from 'lucide-react';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const STATUSES = ['Pending','Under Review','On Hold','Accepted','Rejected','Inspector Assigned','Investigation Started','Action Taken','Evidence Collected','In Progress','Resolved'];

/* ─── FIR Detail View Modal ─────────────────────────────────────── */
const FIRDetailModal = ({ firId, onClose, onManage }) => {
  const [fir, setFir] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/fir/${firId}`)
      .then(({ data }) => setFir(data.fir))
      .catch(() => toast.error('Could not load FIR details.'))
      .finally(() => setLoading(false));
  }, [firId]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 2000,
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', maxWidth: '680px', maxHeight: '90vh',
        background: 'linear-gradient(145deg, #0f172a, #111827)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '10px',
              background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Eye size={16} color="#818cf8" />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif" }}>FIR Details</div>
              {fir && <div style={{ fontSize: '11px', color: '#64748b' }}>{fir.firNumber}</div>}
            </div>
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '8px', padding: '6px', cursor: 'pointer', color: '#64748b',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ overflowY: 'auto', padding: '24px', flex: 1 }}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
              <div className="spinner" />
            </div>
          ) : !fir ? (
            <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
              <AlertTriangle size={32} style={{ marginBottom: '12px', color: '#ef4444' }} />
              <p>Could not load FIR details.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Top info */}
              <div style={{
                padding: '18px 20px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{
                        fontSize: '10px', padding: '2px 8px', borderRadius: '4px', fontWeight: '700',
                        background: fir.type === 'FIR' ? 'rgba(99,102,241,0.15)' : 'rgba(6,182,212,0.15)',
                        color: fir.type === 'FIR' ? '#818cf8' : '#22d3ee',
                        border: `1px solid ${fir.type === 'FIR' ? 'rgba(99,102,241,0.3)' : 'rgba(6,182,212,0.3)'}`,
                      }}>{fir.type}</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#818cf8', fontFamily: "'Space Grotesk', sans-serif" }}>
                        {fir.firNumber}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '8px' }}>
                      {fir.title}
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '12px', color: '#475569' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <User2 size={12} /> {fir.client?.name || 'Unknown'}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <MapPin size={12} /> {fir.station}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <Calendar size={12} /> Filed {format(new Date(fir.createdAt), 'MMM d, yyyy')}
                      </span>
                    </div>
                  </div>
                  <StatusBadge status={fir.currentStatus} size="lg" />
                </div>

                {fir.assignedInspector && (
                  <div style={{
                    padding: '8px 12px', borderRadius: '8px',
                    background: 'rgba(6,182,212,0.07)', border: '1px solid rgba(6,182,212,0.15)',
                    fontSize: '12px', color: '#22d3ee',
                    display: 'flex', alignItems: 'center', gap: '6px',
                  }}>
                    <Shield size={12} /> Inspector Assigned: <strong>{fir.assignedInspector}</strong>
                  </div>
                )}
              </div>

              {/* Incident details grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {[
                  { label: 'Incident Date', value: format(new Date(fir.incidentDate), 'MMMM d, yyyy') },
                  { label: 'Incident Location', value: fir.incidentLocation },
                ].map(({ label, value }) => (
                  <div key={label} style={{
                    padding: '12px 14px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                  }}>
                    <div style={{ fontSize: '10px', color: '#475569', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '13px', color: '#f1f5f9' }}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div style={{
                padding: '14px 16px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{ fontSize: '11px', color: '#475569', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Description</div>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.7' }}>{fir.description}</p>
              </div>

              {/* Suspect / Witness */}
              {(fir.suspectDetails || fir.witnessDetails) && (
                <div style={{ display: 'grid', gridTemplateColumns: fir.suspectDetails && fir.witnessDetails ? '1fr 1fr' : '1fr', gap: '10px' }}>
                  {fir.suspectDetails && (
                    <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.1)' }}>
                      <div style={{ fontSize: '10px', color: '#f87171', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Suspect Details</div>
                      <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.6' }}>{fir.suspectDetails}</p>
                    </div>
                  )}
                  {fir.witnessDetails && (
                    <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'rgba(16,185,129,0.04)', border: '1px solid rgba(16,185,129,0.1)' }}>
                      <div style={{ fontSize: '10px', color: '#34d399', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Witness Details</div>
                      <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.6' }}>{fir.witnessDetails}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Admin notes */}
              {fir.adminNotes && (
                <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.12)' }}>
                  <div style={{ fontSize: '10px', color: '#818cf8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Note from Police</div>
                  <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.6' }}>{fir.adminNotes}</p>
                </div>
              )}

              {/* Status Timeline */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Shield size={13} color="#6366f1" /> Status Timeline
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[...fir.statusLog].reverse().map((log, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <div style={{
                        width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0, marginTop: '5px',
                        background: i === 0 ? '#6366f1' : 'rgba(255,255,255,0.15)',
                        boxShadow: i === 0 ? '0 0 8px rgba(99,102,241,0.6)' : 'none',
                      }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '2px' }}>
                          <StatusBadge status={log.status} />
                          <span style={{ fontSize: '10px', color: '#475569' }}>
                            {format(new Date(log.createdAt), 'MMM d, yyyy • h:mm a')}
                          </span>
                        </div>
                        {log.note && <p style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5', marginTop: '3px' }}>{log.note}</p>}
                        <div style={{ fontSize: '10px', color: '#334155', marginTop: '2px' }}>by {log.updatedBy}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {fir && (
          <div style={{
            padding: '16px 24px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', gap: '10px', flexShrink: 0,
          }}>
            <button className="btn-secondary" onClick={onClose} style={{ flex: 1 }}>Close</button>
            <button className="btn-primary" onClick={() => { onClose(); onManage(fir); }}
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <User2 size={14} /> Manage This FIR
            </button>
          </div>
        )}
      </div>
    </div>
  );
};



const StatusModal = ({ fir, onClose, onSave }) => {
  const [mode, setMode] = useState('decide'); // 'decide' | 'status'
  const [decision, setDecision] = useState('');
  const [status, setStatus] = useState('');
  const [note, setNote] = useState('');
  const [inspector, setInspector] = useState(fir.assignedInspector || '');
  const [requiresVisit, setRequiresVisit] = useState(fir.requiresVisit || false);
  const [loading, setLoading] = useState(false);

  const handleDecide = async () => {
    if (!decision) return toast.error('Select a decision.');
    setLoading(true);
    try {
      await api.patch(`/fir/${fir._id}/decide`, { decision, note, requiresVisit });
      toast.success(`${fir.type} ${decision}.`);
      onSave();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed.');
    } finally { setLoading(false); }
  };

  const handleStatus = async () => {
    if (!status) return toast.error('Select a status.');
    setLoading(true);
    try {
      await api.patch(`/fir/${fir._id}/status`, { status, note, assignedInspector: inspector });
      toast.success('Status updated.');
      onSave();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 2000,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', maxWidth: '500px',
        background: '#111827',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: '32px',
        boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
      }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '4px' }}>
            Manage Report
          </h2>
          <p style={{ fontSize: '12px', color: '#64748b' }}>{fir.firNumber} — {fir.title}</p>
        </div>

        {/* Mode tabs */}
        <div style={{
          display: 'flex', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '4px', marginBottom: '20px',
        }}>
          {[{ id: 'decide', label: 'Accept / Reject' }, { id: 'status', label: 'Update Status' }].map(m => (
            <button key={m.id} onClick={() => setMode(m.id)} style={{
              flex: 1, padding: '8px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              fontSize: '12px', fontWeight: '600', fontFamily: "'Inter', sans-serif",
              background: mode === m.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
              color: mode === m.id ? 'white' : '#64748b',
              transition: 'all 0.2s',
            }}>{m.label}</button>
          ))}
        </div>

        {mode === 'decide' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              {[
                { val: 'Accepted', color: '#10b981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
                { val: 'On Hold', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
                { val: 'Rejected', color: '#ef4444', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' },
              ].map(({ val, color, bg, border }) => (
                <button key={val} onClick={() => setDecision(val)} style={{
                  padding: '12px 8px', borderRadius: '10px', border: `2px solid ${decision === val ? color : border}`,
                  background: decision === val ? bg : 'rgba(255,255,255,0.03)',
                  color: decision === val ? color : '#64748b',
                  fontSize: '12px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s',
                  fontFamily: "'Inter', sans-serif",
                }}>{val}</button>
              ))}
            </div>

            {decision === 'On Hold' && (
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input type="checkbox" checked={requiresVisit} onChange={(e) => setRequiresVisit(e.target.checked)} />
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>Requires physical station visit</span>
              </label>
            )}

            <textarea
              className="input-field" placeholder="Note for the complainant (optional)"
              rows={3} value={note} onChange={(e) => setNote(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
        )}

        {mode === 'status' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <select className="input-field" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">-- Select new status --</option>
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <input className="input-field" placeholder="Assigned Inspector name (optional)"
              value={inspector} onChange={(e) => setInspector(e.target.value)} />
            <textarea className="input-field" placeholder="Status update note (optional)"
              rows={3} value={note} onChange={(e) => setNote(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button className="btn-secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          <button
            className="btn-primary"
            onClick={mode === 'decide' ? handleDecide : handleStatus}
            disabled={loading}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            {loading ? <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }} /> : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { socket } = useSocket();
  const [firs, setFirs] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ status: '', type: '' });
  const [selectedFIR, setSelectedFIR] = useState(null);
  const [viewFIRId, setViewFIRId] = useState(null);
  const [newFIRAlert, setNewFIRAlert] = useState(0);

  const fetchData = async () => {
    try {
      const [firsRes, statsRes] = await Promise.all([
        api.get('/fir', { params: { search, ...filter } }),
        api.get('/fir/stats'),
      ]);
      setFirs(firsRes.data.data);
      setStats(statsRes.data.stats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [search, filter]);

  useEffect(() => {
    if (!socket) return;
    socket.emit('join_admin');

    const onNewFIR = () => {
      setNewFIRAlert(prev => prev + 1);
      fetchData();
    };
    const onUpdated = () => fetchData();

    socket.on('new_fir', onNewFIR);
    socket.on('fir_updated', onUpdated);
    return () => {
      socket.off('new_fir', onNewFIR);
      socket.off('fir_updated', onUpdated);
    };
  }, [socket]);

  return (
    <div style={{ minHeight: '100vh', padding: '88px 24px 60px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* View FIR Detail Modal */}
      {viewFIRId && (
        <FIRDetailModal
          firId={viewFIRId}
          onClose={() => setViewFIRId(null)}
          onManage={(fir) => setSelectedFIR(fir)}
        />
      )}
      {/* Status / Manage Modal */}
      {selectedFIR && (
        <StatusModal fir={selectedFIR} onClose={() => setSelectedFIR(null)} onSave={fetchData} />
      )}

      {/* Header */}
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '6px' }}>
            Admin Dashboard
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Bhopal Police Department — FIR Management Portal</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {newFIRAlert > 0 && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '8px 14px', borderRadius: '8px',
              background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)',
              color: '#fbbf24', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
            }} onClick={() => { setNewFIRAlert(0); setFilter({ status: 'Pending', type: '' }); }}>
              <Bell size={14} /> {newFIRAlert} new report{newFIRAlert > 1 ? 's' : ''}
            </div>
          )}
          <button onClick={fetchData} style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '9px 16px', borderRadius: '8px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
            color: '#94a3b8', fontSize: '13px', cursor: 'pointer',
            fontFamily: "'Inter', sans-serif",
          }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px', marginBottom: '28px' }}>
        {[
          { label: 'Total Reports', value: stats.total || 0, color: '#6366f1', icon: <FileText size={16} /> },
          { label: 'Pending', value: stats.pending || 0, color: '#f59e0b', icon: <Clock size={16} /> },
          { label: 'Resolved', value: stats.resolved || 0, color: '#10b981', icon: <CheckCircle size={16} /> },
          { label: 'Rejected', value: stats.rejected || 0, color: '#ef4444', icon: <XCircle size={16} /> },
          { label: 'FIRs', value: stats.firCount || 0, color: '#8b5cf6', icon: <AlertTriangle size={16} /> },
          { label: 'Complaints', value: stats.complaintCount || 0, color: '#06b6d4', icon: <FileText size={16} /> },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: s.color, marginBottom: '8px' }}>
              {s.icon}
            </div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>
              {s.value}
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
          <input className="input-field" placeholder="Search by FIR number or title..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '36px', fontSize: '13px' }}
          />
        </div>
        <select className="input-field" value={filter.type}
          onChange={(e) => setFilter({ ...filter, type: e.target.value })}
          style={{ width: 'auto', padding: '10px 14px', fontSize: '13px' }}>
          <option value="">All Types</option>
          <option value="FIR">FIR</option>
          <option value="Complaint">Complaint</option>
        </select>
        <select className="input-field" value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
          style={{ width: 'auto', padding: '10px 14px', fontSize: '13px' }}>
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}>
          <div className="spinner" />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {firs.length === 0 ? (
            <div className="card" style={{ padding: '48px', textAlign: 'center', color: '#475569' }}>
              No reports found matching your filters.
            </div>
          ) : firs.map((fir) => (
            <div key={fir._id} className="card" style={{
              padding: '18px 22px',
              display: 'flex', alignItems: 'center', gap: '16px',
              flexWrap: 'wrap',
            }}>
              {/* Type badge */}
              <span style={{
                fontSize: '10px', padding: '3px 8px', borderRadius: '4px', fontWeight: '700',
                background: fir.type === 'FIR' ? 'rgba(99,102,241,0.15)' : 'rgba(6,182,212,0.15)',
                color: fir.type === 'FIR' ? '#818cf8' : '#22d3ee',
                border: `1px solid ${fir.type === 'FIR' ? 'rgba(99,102,241,0.3)' : 'rgba(6,182,212,0.3)'}`,
                flexShrink: 0,
              }}>
                {fir.type}
              </span>

              {/* Info */}
              <div style={{ flex: 1, minWidth: '180px' }}>
                <div style={{ fontSize: '11px', color: '#6366f1', fontFamily: "'Space Grotesk', sans-serif", fontWeight: '600', marginBottom: '2px' }}>
                  {fir.firNumber}
                </div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#f1f5f9', marginBottom: '2px' }}>
                  {fir.title}
                </div>
                <div style={{ fontSize: '11px', color: '#475569' }}>
                  {fir.client?.name} &bull; {fir.station} &bull; {format(new Date(fir.createdAt), 'MMM d, yyyy')}
                </div>
              </div>

              <StatusBadge status={fir.currentStatus} />

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                <button onClick={() => setViewFIRId(fir._id)} style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '7px 12px', borderRadius: '7px',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  color: '#94a3b8', fontSize: '12px', cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  <Eye size={13} /> View
                </button>
                <button onClick={() => setSelectedFIR(fir)} style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '7px 12px', borderRadius: '7px',
                  background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                  color: '#818cf8', fontSize: '12px', cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  <User2 size={13} /> Manage
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

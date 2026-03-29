import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User2, FileText, CheckCircle, Clock, AlertTriangle, Shield, RefreshCw } from 'lucide-react';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';

const STATUS_ICONS = {
  'Pending': <Clock size={14} />,
  'Under Review': <FileText size={14} />,
  'On Hold': <AlertTriangle size={14} />,
  'Accepted': <CheckCircle size={14} />,
  'Rejected': <AlertTriangle size={14} />,
  'Inspector Assigned': <User2 size={14} />,
  'Investigation Started': <Shield size={14} />,
  'Action Taken': <CheckCircle size={14} />,
  'Evidence Collected': <FileText size={14} />,
  'In Progress': <RefreshCw size={14} />,
  'Resolved': <CheckCircle size={14} />,
};

const TrackFIR = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { socket } = useSocket();
  const [fir, setFir] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liveUpdate, setLiveUpdate] = useState(false);
  const prevStatusRef = useRef(null);

  const [error, setError] = useState(false);

  const fetchFIR = async () => {
    try {
      const { data } = await api.get(`/fir/${id}`);
      setFir(data.fir);
      prevStatusRef.current = data.fir.currentStatus;
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFIR();
  }, [id]);

  // Join FIR room for real-time updates
  useEffect(() => {
    if (!socket || !id) return;
    socket.emit('join_fir', id);

    const onUpdate = (data) => {
      if (data.firId === id) {
        setLiveUpdate(true);
        setTimeout(() => setLiveUpdate(false), 3000);
        setFir(prev => {
          if (!prev) return prev;
          const newLog = [...prev.statusLog, data.latestLog];
          return { ...prev, currentStatus: data.currentStatus, statusLog: newLog };
        });
      }
    };

    socket.on('status_update', onUpdate);
    return () => {
      socket.off('status_update', onUpdate);
      socket.emit('leave_fir', id);
    };
  }, [socket, id]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!fir || error) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px', padding: '24px', textAlign: 'center' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: 'rgba(239,68,68,0.1)', border: '2px solid rgba(239,68,68,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <AlertTriangle size={28} color="#ef4444" />
        </div>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Unable to Load FIR</h2>
          <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '320px' }}>
            We could not retrieve this FIR. It may not exist or you may not have permission to view it.
          </p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/dashboard')} style={{ padding: '11px 24px' }}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const isResolved = fir.currentStatus === 'Resolved';
  const isRejected = fir.currentStatus === 'Rejected';

  return (
    <div style={{ minHeight: '100vh', padding: '88px 24px 60px', maxWidth: '860px', margin: '0 auto' }}>
      {/* Back */}
      <button onClick={() => navigate('/dashboard')} style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        background: 'none', border: 'none', color: '#64748b', cursor: 'pointer',
        fontSize: '13px', marginBottom: '24px', fontFamily: "'Inter', sans-serif",
      }}>
        <ArrowLeft size={14} /> Back to Dashboard
      </button>

      {/* Live update banner */}
      {liveUpdate && (
        <div className="animate-fade-up" style={{
          padding: '12px 20px',
          background: 'rgba(16,185,129,0.12)',
          border: '1px solid rgba(16,185,129,0.3)',
          borderRadius: '10px',
          marginBottom: '20px',
          display: 'flex', alignItems: 'center', gap: '10px',
          fontSize: '13px', color: '#34d399',
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
          Status updated in real-time
        </div>
      )}

      {/* Header Card */}
      <div className="card" style={{ padding: '28px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span style={{
                fontSize: '11px', padding: '3px 10px', borderRadius: '4px', fontWeight: '700',
                background: fir.type === 'FIR' ? 'rgba(99,102,241,0.15)' : 'rgba(6,182,212,0.15)',
                color: fir.type === 'FIR' ? '#818cf8' : '#22d3ee',
                border: `1px solid ${fir.type === 'FIR' ? 'rgba(99,102,241,0.3)' : 'rgba(6,182,212,0.3)'}`,
              }}>
                {fir.type}
              </span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: '700', color: '#818cf8', fontSize: '15px' }}>
                {fir.firNumber}
              </span>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '6px' }}>
              {fir.title}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '12px', color: '#475569' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <MapPin size={12} /> {fir.station}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Calendar size={12} /> Filed {format(new Date(fir.createdAt), 'MMMM d, yyyy')}
              </span>
              {fir.assignedInspector && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <User2 size={12} /> Insp. {fir.assignedInspector}
                </span>
              )}
            </div>
          </div>
          <div>
            <StatusBadge status={fir.currentStatus} size="lg" />
          </div>
        </div>

        {/* Admin notes */}
        {fir.adminNotes && (
          <div style={{
            padding: '14px 16px',
            background: 'rgba(99,102,241,0.06)',
            border: '1px solid rgba(99,102,241,0.12)',
            borderRadius: '10px',
          }}>
            <div style={{ fontSize: '11px', color: '#6366f1', fontWeight: '600', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Note from Police
            </div>
            <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6' }}>{fir.adminNotes}</p>
          </div>
        )}

        {/* Requires visit */}
        {fir.requiresVisit && (
          <div style={{
            marginTop: '12px', padding: '12px 16px',
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: '10px',
            fontSize: '13px', color: '#fbbf24',
            display: 'flex', gap: '8px', alignItems: 'flex-start',
          }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>Your presence is required at the station. Please visit {fir.station} with this FIR number.</span>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="card" style={{ padding: '28px' }}>
        <h2 style={{ fontSize: '17px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={16} color="#6366f1" /> Status Timeline
          <div style={{
            marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px',
            fontSize: '11px', color: '#6366f1', fontWeight: '500',
            padding: '4px 10px', borderRadius: '6px',
            background: 'rgba(99,102,241,0.08)',
          }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6366f1', boxShadow: '0 0 6px #6366f1' }} />
            Live
          </div>
        </h2>

        {/* Pending — awaiting admin action banner */}
        {fir.currentStatus === 'Pending' && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '14px',
            padding: '16px 18px',
            background: 'rgba(245,158,11,0.07)',
            border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: '12px',
            marginBottom: '28px',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
              background: 'rgba(245,158,11,0.12)',
              border: '2px solid rgba(245,158,11,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Clock size={18} color="#f59e0b" />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#fbbf24', marginBottom: '4px' }}>
                FIR Under Process — Awaiting Admin Action
              </div>
              <div style={{ fontSize: '12px', color: '#92400e', lineHeight: '1.6', color: '#d97706' }}>
                Your {fir.type} has been successfully received and is currently pending review by the Bhopal Police Department. Please wait while an officer reviews your submission. You will be notified of any status updates in real-time.
              </div>
            </div>
          </div>
        )}

        <div style={{ position: 'relative' }}>
          {[...fir.statusLog].reverse().map((log, i) => {
            const isFirst = i === 0;
            return (
              <div key={i} style={{
                display: 'flex', gap: '16px', marginBottom: '24px',
                position: 'relative',
                animation: isFirst && liveUpdate ? 'fadeInUp 0.4s ease' : 'none',
              }}>
                {/* Line */}
                {i < fir.statusLog.length - 1 && (
                  <div style={{
                    position: 'absolute', left: '19px', top: '42px', bottom: '-24px',
                    width: '2px',
                    background: isFirst
                      ? 'linear-gradient(to bottom, rgba(99,102,241,0.5), rgba(99,102,241,0.15))'
                      : 'rgba(255,255,255,0.05)',
                  }} />
                )}

                {/* Dot */}
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
                  background: isFirst
                    ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    : 'rgba(255,255,255,0.05)',
                  border: isFirst ? 'none' : '2px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: isFirst ? 'white' : '#475569',
                  boxShadow: isFirst ? '0 0 20px rgba(99,102,241,0.3)' : 'none',
                }}>
                  {STATUS_ICONS[log.status] || <Clock size={14} />}
                </div>

                {/* Content */}
                <div style={{
                  flex: 1, padding: '12px 16px',
                  background: isFirst ? 'rgba(99,102,241,0.07)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${isFirst ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.05)'}`,
                  borderRadius: '12px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                    <StatusBadge status={log.status} />
                    <span style={{ fontSize: '11px', color: '#475569' }}>
                      {format(new Date(log.createdAt), 'MMM d, yyyy • h:mm a')}
                    </span>
                  </div>
                  {log.note && (
                    <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6', marginBottom: '6px' }}>
                      {log.note}
                    </p>
                  )}
                  <div style={{ fontSize: '11px', color: '#475569' }}>
                    Updated by <span style={{ color: '#64748b', fontWeight: '500' }}>{log.updatedBy}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Resolution message */}
        {isResolved && (
          <div style={{
            marginTop: '16px', padding: '20px',
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: '12px', textAlign: 'center',
          }}>
            <CheckCircle size={24} color="#10b981" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '15px', fontWeight: '600', color: '#10b981', marginBottom: '4px' }}>
              Case Resolved
            </div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>
              Your {fir.type} has been successfully resolved by the Bhopal Police Department.
            </div>
          </div>
        )}

        {isRejected && (
          <div style={{
            marginTop: '16px', padding: '20px',
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: '12px', textAlign: 'center',
          }}>
            <AlertTriangle size={24} color="#ef4444" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '15px', fontWeight: '600', color: '#f87171', marginBottom: '4px' }}>
              Report Rejected
            </div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>
              This {fir.type} was rejected. Please review the admin note above for details.
            </div>
          </div>
        )}
      </div>

      {/* Description Card */}
      <div className="card" style={{ padding: '24px', marginTop: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Incident Description
        </h3>
        <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.7' }}>{fir.description}</p>
        <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '12px', color: '#475569' }}>
          <span><span style={{ fontWeight: '600', color: '#64748b' }}>Incident Date:</span> {format(new Date(fir.incidentDate), 'MMMM d, yyyy')}</span>
          <span><span style={{ fontWeight: '600', color: '#64748b' }}>Location:</span> {fir.incidentLocation}</span>
        </div>
      </div>
    </div>
  );
};

export default TrackFIR;

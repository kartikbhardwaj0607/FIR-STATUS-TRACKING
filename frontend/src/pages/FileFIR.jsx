import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, CheckCircle, ChevronRight, MapPin, Calendar, User2, FileWarning, X, Shield } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const STEPS = ['Type', 'Details', 'Station', 'Review'];

const FileFIR = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [stations, setStations] = useState([]);
  const [successModal, setSuccessModal] = useState(null); // { firNumber, id }
  const [form, setForm] = useState({
    type: '',
    title: '',
    description: '',
    incidentDate: '',
    incidentLocation: '',
    station: '',
    suspectDetails: '',
    witnessDetails: '',
  });

  useEffect(() => {
    api.get('/fir/meta').then(({ data }) => setStations(data.stations));
  }, []);

  const set = (field, val) => setForm(prev => ({ ...prev, [field]: val }));

  const canNext = () => {
    if (step === 0) return !!form.type;
    if (step === 1) return form.title.length >= 5 && form.description.length >= 20 && form.incidentDate && form.incidentLocation;
    if (step === 2) return !!form.station;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/fir', form);
      setSuccessModal({ firNumber: data.fir.firNumber, id: data.fir._id, type: form.type });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Filing failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '88px 24px 60px', maxWidth: '700px', margin: '0 auto' }}>

      {/* Success Modal */}
      {successModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '24px',
          animation: 'fadeIn 0.2s ease',
        }}>
          <div style={{
            background: 'linear-gradient(145deg, #0f172a, #1a2235)',
            border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: '20px',
            padding: '40px 36px',
            maxWidth: '420px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(16,185,129,0.08)',
            position: 'relative',
            animation: 'slideUp 0.3s ease',
          }}>
            {/* Success Icon */}
            <div style={{
              width: '72px', height: '72px', borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))',
              border: '2px solid rgba(16,185,129,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
              boxShadow: '0 0 30px rgba(16,185,129,0.15)',
            }}>
              <CheckCircle size={32} color="#10b981" />
            </div>

            <h2 style={{ fontSize: '22px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", color: '#f1f5f9', marginBottom: '8px' }}>
              {successModal.type} Filed Successfully!
            </h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px', lineHeight: '1.6' }}>
              Your report has been submitted to the Bhopal Police Department. You can track its status from your dashboard.
            </p>

            {/* FIR Number Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 20px',
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.25)',
              borderRadius: '10px',
              marginBottom: '28px',
            }}>
              <Shield size={14} color="#818cf8" />
              <span style={{ fontSize: '13px', color: '#94a3b8' }}>Reference Number:</span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#818cf8', fontFamily: "'Space Grotesk', sans-serif" }}>
                {successModal.firNumber}
              </span>
            </div>

            {/* Pending info box */}
            <div style={{
              padding: '12px 16px',
              background: 'rgba(245,158,11,0.07)',
              border: '1px solid rgba(245,158,11,0.18)',
              borderRadius: '10px',
              fontSize: '12px', color: '#fbbf24',
              lineHeight: '1.6', marginBottom: '24px',
              textAlign: 'left',
            }}>
              🕐 Your {successModal.type} is currently <strong>Pending</strong> review. The admin will take action shortly. You will be notified of any updates.
            </div>

            <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
              <button
                className="btn-primary"
                onClick={() => navigate('/dashboard')}
                style={{ width: '100%', padding: '12px', fontSize: '14px' }}
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => navigate(`/track/${successModal.id}`)}
                style={{
                  width: '100%', padding: '11px',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  color: '#64748b', fontSize: '13px', cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                View FIR Details
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '6px' }}>
          File a Report
        </h1>
        <p style={{ color: '#64748b', fontSize: '14px' }}>
          Submit your FIR or Complaint to the Bhopal Police Department.
        </p>
      </div>

      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '36px', gap: '0' }}>
        {STEPS.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: i < step ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : i === step ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)',
                border: i === step ? '2px solid #6366f1' : i < step ? 'none' : '2px solid rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', fontWeight: '700',
                color: i <= step ? (i < step ? 'white' : '#6366f1') : '#475569',
                transition: 'all 0.3s',
                flexShrink: 0,
              }}>
                {i < step ? <CheckCircle size={14} /> : i + 1}
              </div>
              <span style={{
                fontSize: '12px', fontWeight: '600',
                color: i === step ? '#f1f5f9' : '#475569',
                display: 'none',
              }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: '2px', margin: '0 8px',
                background: i < step ? 'linear-gradient(90deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.08)',
                transition: 'all 0.3s',
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Step label */}
      <div style={{ marginBottom: '24px', fontSize: '13px', color: '#64748b', fontWeight: '500' }}>
        Step {step + 1} of {STEPS.length} — <span style={{ color: '#818cf8' }}>{STEPS[step]}</span>
      </div>

      {/* Step Content */}
      <div className="card" style={{ padding: '32px' }}>
        {/* Step 0: Type */}
        {step === 0 && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>What are you filing?</h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '24px' }}>
              Choose the appropriate category for your report.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { t: 'FIR', title: 'First Information Report', desc: 'For serious criminal offenses. Initiates a formal police investigation.', icon: <FileWarning size={24} />, color: '#6366f1' },
                { t: 'Complaint', title: 'Complaint', desc: 'For civil disputes, minor offenses, or issues that require police attention.', icon: <FileText size={24} />, color: '#06b6d4' },
              ].map(({ t, title, desc, icon, color }) => (
                <button key={t} onClick={() => set('type', t)} style={{
                  padding: '24px 20px', borderRadius: '14px', cursor: 'pointer',
                  background: form.type === t ? `${color}15` : 'rgba(255,255,255,0.03)',
                  border: `2px solid ${form.type === t ? color : 'rgba(255,255,255,0.08)'}`,
                  textAlign: 'left', transition: 'all 0.2s',
                  boxShadow: form.type === t ? `0 0 20px ${color}25` : 'none',
                }}>
                  <div style={{ color, marginBottom: '12px' }}>{icon}</div>
                  <div style={{ fontSize: '15px', fontWeight: '700', color: '#f1f5f9', marginBottom: '6px', fontFamily: "'Space Grotesk', sans-serif" }}>
                    {title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5' }}>{desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Details */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>Incident Details</h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '8px' }}>
              Provide accurate details about the incident.
            </p>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Title / Subject *
              </label>
              <input className="input-field" placeholder="Brief title of the incident"
                value={form.title} onChange={(e) => set('title', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Description * <span style={{ color: '#475569', fontWeight: '400' }}>(min 20 characters)</span>
              </label>
              <textarea className="input-field" placeholder="Describe the incident in detail..."
                rows={5} value={form.description} onChange={(e) => set('description', e.target.value)}
                style={{ resize: 'vertical' }}
              />
              <div style={{ fontSize: '11px', color: form.description.length >= 20 ? '#10b981' : '#64748b', marginTop: '4px' }}>
                {form.description.length} / 20 minimum characters
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                  <Calendar size={12} style={{ display: 'inline', marginRight: '5px' }} />
                  Incident Date *
                </label>
                <input type="date" className="input-field"
                  value={form.incidentDate} onChange={(e) => set('incidentDate', e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                  <MapPin size={12} style={{ display: 'inline', marginRight: '5px' }} />
                  Location of Incident *
                </label>
                <input className="input-field" placeholder="Area/Street, Bhopal"
                  value={form.incidentLocation} onChange={(e) => set('incidentLocation', e.target.value)} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                <User2 size={12} style={{ display: 'inline', marginRight: '5px' }} />
                Suspect Details <span style={{ color: '#475569', fontWeight: '400' }}>(optional)</span>
              </label>
              <textarea className="input-field" placeholder="Name, description, vehicle number, etc."
                rows={2} value={form.suspectDetails} onChange={(e) => set('suspectDetails', e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Witness Details <span style={{ color: '#475569', fontWeight: '400' }}>(optional)</span>
              </label>
              <textarea className="input-field" placeholder="Witness names and contact information"
                rows={2} value={form.witnessDetails} onChange={(e) => set('witnessDetails', e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>
        )}

        {/* Step 2: Station */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Select Police Station</h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '24px' }}>
              Choose the Bhopal police station nearest to the incident location.
            </p>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
                Police Station *
              </label>
              <select className="input-field" value={form.station} onChange={(e) => set('station', e.target.value)}>
                <option value="">-- Select a police station --</option>
                {stations.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {form.station && (
              <div style={{
                marginTop: '16px', padding: '14px 18px',
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.15)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'flex-start', gap: '10px',
              }}>
                <MapPin size={16} color="#6366f1" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#818cf8', marginBottom: '2px' }}>Selected Station</div>
                  <div style={{ fontSize: '14px', color: '#f1f5f9' }}>{form.station}</div>
                  <div style={{ fontSize: '11px', color: '#475569', marginTop: '2px' }}>Bhopal, Madhya Pradesh</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Review & Submit</h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '24px' }}>
              Please review your details before submitting.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Type', value: form.type },
                { label: 'Title', value: form.title },
                { label: 'Incident Date', value: form.incidentDate },
                { label: 'Incident Location', value: form.incidentLocation },
                { label: 'Police Station', value: form.station },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', justifyContent: 'space-between',
                  flexWrap: 'wrap', gap: '8px',
                }}>
                  <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{label}</span>
                  <span style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500', textAlign: 'right' }}>{value}</span>
                </div>
              ))}
              <div style={{
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', marginBottom: '6px' }}>Description</div>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6' }}>{form.description}</p>
              </div>
            </div>
            <div style={{
              marginTop: '20px', padding: '14px',
              background: 'rgba(245,158,11,0.08)',
              border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '10px',
              fontSize: '12px', color: '#fbbf24', lineHeight: '1.6',
            }}>
              By submitting, you confirm that all information provided is accurate and truthful. Filing a false FIR is a punishable offense under the Indian Penal Code.
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
        <button
          onClick={() => step > 0 ? setStep(step - 1) : navigate('/dashboard')}
          className="btn-secondary"
          style={{ padding: '11px 20px' }}
        >
          {step === 0 ? 'Cancel' : 'Back'}
        </button>
        {step < STEPS.length - 1 ? (
          <button
            className="btn-primary"
            disabled={!canNext()}
            onClick={() => setStep(step + 1)}
            style={{
              padding: '11px 20px', display: 'flex', alignItems: 'center', gap: '8px',
              opacity: canNext() ? 1 : 0.5, cursor: canNext() ? 'pointer' : 'not-allowed',
            }}
          >
            Continue <ChevronRight size={16} />
          </button>
        ) : (
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={loading}
            style={{ padding: '11px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {loading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} /> : <>Submit {form.type} <CheckCircle size={16} /></>}
          </button>
        )}
      </div>
    </div>
  );
};

export default FileFIR;

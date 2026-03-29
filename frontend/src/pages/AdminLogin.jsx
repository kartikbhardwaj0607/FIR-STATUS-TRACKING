import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, Lock, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/admin/login', form);
      login(data.user, data.token);
      toast.success('Admin access granted.');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '80px 24px 24px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse at 70% 30%, rgba(15,10,50,1) 0%, #080b14 100%)',
      }} />
      <div style={{
        position: 'fixed', bottom: '10%', right: '20%',
        width: '400px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div className="animate-fade-up" style={{
        width: '100%', maxWidth: '400px', zIndex: 1,
        background: 'rgba(12,15,35,0.9)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(139,92,246,0.15)',
        borderRadius: '24px',
        padding: '40px 36px',
        boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 60px rgba(139,92,246,0.08)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '16px',
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 0 40px rgba(139,92,246,0.4)',
          }}>
            <ShieldCheck size={26} color="white" />
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '8px' }}>
            Admin Portal
          </h1>
          <p style={{ fontSize: '13px', color: '#64748b' }}>
            Bhopal Police Department — Authorized Access Only
          </p>

          {/* Security notice */}
          <div style={{
            marginTop: '16px', padding: '10px 16px',
            background: 'rgba(139,92,246,0.08)',
            border: '1px solid rgba(139,92,246,0.15)',
            borderRadius: '8px',
            fontSize: '11px', color: '#a78bfa',
            display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center',
          }}>
            <Lock size={11} />
            Secured / Encrypted Connection
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }}>
              <Mail size={16} />
            </div>
            <input
              type="email"
              placeholder="Admin email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
              style={{ paddingLeft: '44px', borderColor: 'rgba(139,92,246,0.15)' }}
              required
            />
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }}>
              <Lock size={16} />
            </div>
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="Admin password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input-field"
              style={{ paddingLeft: '44px', paddingRight: '44px', borderColor: 'rgba(139,92,246,0.15)' }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              style={{
                position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: '#475569', display: 'flex',
              }}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '13px', marginTop: '8px',
              background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
              color: 'white', border: 'none', borderRadius: '10px',
              fontSize: '14px', fontWeight: '600', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              fontFamily: "'Inter', sans-serif",
              transition: 'all 0.2s',
              boxShadow: loading ? 'none' : '0 8px 25px rgba(124,58,237,0.35)',
            }}
          >
            {loading
              ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px', borderTopColor: 'white' }} />
              : <>Access Admin Panel <ArrowRight size={16} /></>
            }
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <Link to="/login" style={{
            color: '#64748b', textDecoration: 'none', fontSize: '13px',
            display: 'inline-flex', alignItems: 'center', gap: '6px',
          }}>
            <ArrowLeft size={14} /> Back to Client Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

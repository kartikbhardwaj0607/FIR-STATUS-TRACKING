import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Eye, EyeOff, User, Mail, Phone, MapPin, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const InputField = ({ icon, type = 'text', placeholder, value, onChange, rightIcon }) => (
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
      color: '#475569', pointerEvents: 'none',
    }}>
      {icon}
    </div>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="input-field"
      style={{ paddingLeft: '44px', paddingRight: rightIcon ? '44px' : '16px' }}
    />
    {rightIcon && (
      <div style={{
        position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
      }}>
        {rightIcon}
      </div>
    )}
  </div>
);

const ClientAuth = ({ mode = 'login' }) => {
  const [tab, setTab] = useState(mode);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({ name: '', email: '', phone: '', password: '', address: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', loginForm);
      login(data.user, data.token);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.email || !regForm.phone || !regForm.password) {
      return toast.error('Please fill all required fields.');
    }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', regForm);
      login(data.user, data.token);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 24px 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse at 30% 40%, rgba(10,15,40,1) 0%, #080b14 100%)',
      }} />
      <div style={{
        position: 'fixed', top: '20%', left: '30%',
        width: '500px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(20,40,100,0.5) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Card */}
      <div className="animate-fade-up" style={{
        width: '100%', maxWidth: '440px', zIndex: 1,
        background: 'rgba(15,20,40,0.85)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '24px',
        padding: '40px 36px',
        boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 0 30px rgba(99,102,241,0.3)',
          }}>
            <Shield size={24} color="white" />
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '8px' }}>
            {tab === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>
            {tab === 'login'
              ? 'Sign in to track your FIR status'
              : 'Register to file and track FIRs in Bhopal'}
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', background: 'rgba(255,255,255,0.04)',
          borderRadius: '10px', padding: '4px', marginBottom: '28px',
        }}>
          {['login', 'register'].map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: '8px', borderRadius: '8px', border: 'none',
              cursor: 'pointer', fontSize: '13px', fontWeight: '600',
              fontFamily: "'Inter', sans-serif",
              transition: 'all 0.2s',
              background: tab === t ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
              color: tab === t ? 'white' : '#64748b',
              boxShadow: tab === t ? '0 4px 12px rgba(99,102,241,0.3)' : 'none',
            }}>
              {t === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        {/* Login Form */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <InputField
              icon={<Mail size={16} />}
              type="email"
              placeholder="Email address"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
            />
            <InputField
              icon={<Lock size={16} />}
              type={showPw ? 'text' : 'password'}
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              rightIcon={
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', display: 'flex' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            <button type="submit" className="btn-primary" disabled={loading}
              style={{ width: '100%', padding: '13px', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              {loading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} /> : <>Sign In <ArrowRight size={16} /></>}
            </button>
          </form>
        )}

        {/* Register Form */}
        {tab === 'register' && (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <InputField icon={<User size={16} />} placeholder="Full name" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} />
            <InputField icon={<Mail size={16} />} type="email" placeholder="Email address" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} />
            <InputField icon={<Phone size={16} />} type="tel" placeholder="Mobile number (10 digits)" value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} />
            <InputField
              icon={<Lock size={16} />}
              type={showPw ? 'text' : 'password'}
              placeholder="Password (min 6 characters)"
              value={regForm.password}
              onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
              rightIcon={
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', display: 'flex' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            <InputField icon={<MapPin size={16} />} placeholder="Address (optional)" value={regForm.address} onChange={(e) => setRegForm({ ...regForm, address: e.target.value })} />
            <button type="submit" className="btn-primary" disabled={loading}
              style={{ width: '100%', padding: '13px', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              {loading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} /> : <>Create Account <ArrowRight size={16} /></>}
            </button>
          </form>
        )}

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '12px', color: '#475569' }}>
          Are you an admin?{' '}
          <Link to="/admin-login" style={{ color: '#818cf8', textDecoration: 'none', fontWeight: '600' }}>
            Admin Portal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ClientAuth;

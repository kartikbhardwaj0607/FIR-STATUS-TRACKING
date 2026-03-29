import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, LogOut, FileText, LayoutDashboard, Menu, X, Activity } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(8, 11, 20, 0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Logo */}
      <Link to={user ? (isAdmin ? '/admin' : '/dashboard') : '/'} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px rgba(99,102,241,0.3)',
        }}>
          <Shield size={18} color="white" />
        </div>
        <div>
          <div style={{ fontSize: '15px', fontWeight: '700', color: '#f1f5f9', fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1 }}>
            BhopalFIR
          </div>
          <div style={{ fontSize: '10px', color: '#6366f1', fontWeight: '500', letterSpacing: '0.5px' }}>
            TRACKING SYSTEM
          </div>
        </div>
      </Link>

      {/* Desktop nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {user ? (
          <>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '6px 12px',
              background: 'rgba(99,102,241,0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(99,102,241,0.2)',
              marginRight: '8px',
            }}>
              <Activity size={12} color="#6366f1" />
              <span style={{ fontSize: '12px', color: '#818cf8', fontWeight: '500' }}>
                {user.name}
              </span>
              {isAdmin && (
                <span style={{
                  fontSize: '10px', padding: '2px 6px', borderRadius: '4px',
                  background: 'rgba(139,92,246,0.2)', color: '#a78bfa',
                  fontWeight: '600', marginLeft: '4px',
                }}>ADMIN</span>
              )}
            </div>

            {!isAdmin && (
              <>
                <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '8px 14px', borderRadius: '8px',
                    background: 'transparent', border: '1px solid transparent',
                    color: '#94a3b8', fontSize: '13px', cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontFamily: "'Inter', sans-serif",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#f1f5f9'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
                  >
                    <LayoutDashboard size={14} /> Dashboard
                  </button>
                </Link>
                <Link to="/file-fir" style={{ textDecoration: 'none' }}>
                  <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FileText size={14} /> File FIR
                  </button>
                </Link>
              </>
            )}

            {isAdmin && (
              <Link to="/admin" style={{ textDecoration: 'none' }}>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '8px 14px', borderRadius: '8px',
                  background: 'transparent', border: '1px solid transparent',
                  color: '#94a3b8', fontSize: '13px', cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  <LayoutDashboard size={14} /> Admin Panel
                </button>
              </Link>
            )}

            <button onClick={handleLogout} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 14px', borderRadius: '8px',
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
              color: '#f87171', fontSize: '13px', cursor: 'pointer',
              transition: 'all 0.2s', fontFamily: "'Inter', sans-serif",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; }}
            >
              <LogOut size={14} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button className="btn-secondary" style={{ padding: '8px 18px', fontSize: '13px' }}>Sign In</button>
            </Link>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '13px' }}>Register</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

import { Link } from 'react-router-dom';
import { Shield, Search, FileText, Clock, CheckCircle, Lock, MapPin, Zap, ArrowRight, ChevronRight } from 'lucide-react';

const features = [
  { icon: <Zap size={20} />, title: 'Real-Time Updates', desc: 'Get instant status updates via Socket.IO — no page refresh required.' },
  { icon: <MapPin size={20} />, title: 'Bhopal-Wide Coverage', desc: 'All 50+ Bhopal police stations included for accurate station selection.' },
  { icon: <Clock size={20} />, title: 'Step-by-Step Tracking', desc: 'Track every milestone from filing to resolution, like order tracking.' },
  { icon: <Lock size={20} />, title: 'Secure & Private', desc: 'JWT-based auth ensures only you can see your FIR details.' },
  { icon: <CheckCircle size={20} />, title: 'Dual Categories', desc: 'File either an FIR or a Complaint with separate tracking flows.' },
  { icon: <Shield size={20} />, title: 'Admin Oversight', desc: 'Dedicated admin portal for police to manage and update all cases.' },
];

const steps = [
  { n: '01', title: 'Register / Sign In', desc: 'Create your secure client account in seconds.' },
  { n: '02', title: 'File FIR or Complaint', desc: 'Select your police station and describe the incident.' },
  { n: '03', title: 'Receive FIR Number', desc: 'Get a unique tracking number (e.g. BPL-2024-000001).' },
  { n: '04', title: 'Track in Real-Time', desc: 'Watch status updates live as police process your case.' },
];

const Landing = () => {
  return (
    <div className="hero-bg" style={{ minHeight: '100vh', paddingTop: '64px' }}>
      {/* Hero Section */}
      <section style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 24px',
        position: 'relative',
      }}>
        {/* Background glow blobs */}
        <div style={{
          position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '300px',
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Badge */}
        <div className="animate-fade-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px',
          background: 'rgba(99,102,241,0.1)',
          border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: '100px',
          marginBottom: '32px',
          fontSize: '12px', color: '#818cf8', fontWeight: '500',
        }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6366f1', boxShadow: '0 0 8px #6366f1' }} />
          Bhopal Police — Official FIR Tracking System
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up" style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: '800',
          lineHeight: '1.1',
          marginBottom: '20px',
          fontFamily: "'Space Grotesk', sans-serif",
          maxWidth: '800px',
          animationDelay: '0.1s',
          opacity: 0,
          animationFillMode: 'forwards',
        }}>
          File. Track. <span className="gradient-text">Resolve.</span>
        </h1>

        <p className="animate-fade-up" style={{
          fontSize: '18px', color: '#94a3b8', maxWidth: '560px',
          lineHeight: '1.7', marginBottom: '40px',
          animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards',
        }}>
          Bhopal's most advanced FIR and complaint tracking platform. File online, track in real-time, and get live updates from your police station.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-up" style={{
          display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center',
          animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards',
        }}>
          <Link to="/register" style={{ textDecoration: 'none' }}>
            <button className="btn-primary" style={{
              padding: '14px 28px', fontSize: '15px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <FileText size={16} /> File a Report
              <ArrowRight size={16} />
            </button>
          </Link>
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <button className="btn-secondary" style={{
              padding: '14px 28px', fontSize: '15px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <Search size={16} /> Track Status
            </button>
          </Link>
        </div>

        {/* Stats strip */}
        <div className="animate-fade-up" style={{
          display: 'flex', gap: '48px', marginTop: '64px', flexWrap: 'wrap', justifyContent: 'center',
          animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards',
        }}>
          {[
            { label: 'Police Stations', value: '50+' },
            { label: 'Status Stages', value: '11' },
            { label: 'Real-Time Updates', value: 'Live' },
            { label: 'Bhopal Coverage', value: '100%' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif" }} className="gradient-text-blue">
                {stat.value}
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px', fontWeight: '500', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '100px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ fontSize: '12px', color: '#6366f1', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Process
          </div>
          <h2 style={{ fontSize: '36px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif" }}>
            How It Works
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          {steps.map((step, i) => (
            <div key={i} className="card" style={{ padding: '28px', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: '16px', right: '16px',
                fontSize: '40px', fontWeight: '900', color: 'rgba(99,102,241,0.07)',
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {step.n}
              </div>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px', color: '#818cf8',
                fontSize: '16px', fontWeight: '700',
              }}>
                {step.n}
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: '#f1f5f9' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>
                {step.desc}
              </p>
              {i < steps.length - 1 && (
                <div style={{
                  position: 'absolute', right: '-12px', top: '50%', transform: 'translateY(-50%)',
                  zIndex: 10, color: '#334155',
                }}>
                  <ChevronRight size={20} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '60px 24px 100px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ fontSize: '12px', color: '#6366f1', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Features
          </div>
          <h2 style={{ fontSize: '36px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif" }}>
            Everything You Need
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ padding: '24px' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#818cf8', marginBottom: '16px',
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '8px', color: '#f1f5f9' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '0 24px 100px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%)',
          border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: '24px',
          padding: '60px 40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.15) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          <h2 style={{ fontSize: '32px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '16px' }}>
            Ready to File Your Report?
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '32px', maxWidth: '480px', margin: '0 auto 32px' }}>
            Register in under a minute and file your FIR or complaint directly from your device.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ padding: '14px 28px', fontSize: '14px' }}>
                Create Account
              </button>
            </Link>
            <Link to="/admin-login" style={{ textDecoration: 'none' }}>
              <button className="btn-secondary" style={{ padding: '14px 28px', fontSize: '14px' }}>
                Admin Portal
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '40px 24px',
        textAlign: 'center',
        color: '#475569',
        fontSize: '13px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
          <Shield size={16} color="#6366f1" />
          <span style={{ fontWeight: '600', color: '#94a3b8', fontFamily: "'Space Grotesk', sans-serif" }}>BhopalFIR</span>
        </div>
        <p>Bhopal Police Department — FIR Status Tracking System</p>
        <p style={{ marginTop: '6px', fontSize: '11px', color: '#334155' }}>Scoped exclusively to Bhopal, Madhya Pradesh</p>
      </footer>
    </div>
  );
};

export default Landing;

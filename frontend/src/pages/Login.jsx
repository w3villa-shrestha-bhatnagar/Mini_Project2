import { GoogleSignIn } from '../components/GoogleSignIn';
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Mail, Lock, ArrowRight, AlertCircle, CheckCircle, RefreshCw, Shield } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isUnverified, setIsUnverified] = useState(false);
  const [resendStatus, setResendStatus] = useState(null);


  const { login, socialLogin, resendVerification } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [authNotice] = useState(location.state?.authNotice || '');

  const handleStandardLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsUnverified(false);
    setResendStatus(null);
    setLoading(true);

    try {
      const data = await login(email, password);
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/profile');
      }
    } catch (err) {
      setError(err.message);
      if (err.isUnverified) {
        setIsUnverified(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleCredentialResponse = async (response) => {
    setError('');
    setIsUnverified(false);
    setLoading(true);

    try {
      const data = await socialLogin('google', response.credential);

      if (data.is_merged) {
        alert(`Account merged successfully! Linked with ${data.user.email}`);
      }
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    try {
      const data = await resendVerification(email);
      setResendStatus({
        type: 'success',
        message: data.message
      });
    } catch (err) {
      setResendStatus({
        type: 'error',
        message: err.message
      });
    }
  };

  const quickFillAdmin = () => {
    setEmail('admin@auramart.com');
    setPassword('Admin@123');
  };

  return (
    <div className="container auth-page">
      <div className="auth-layout">
        <aside className="auth-visual auth-visual-login">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1100&q=85" alt="A considered timepiece from AuraMart" />
          <div className="auth-visual-top"><Sparkles size={18} /><span>AURAMART / MEMBER ACCESS</span></div>
          <div className="auth-visual-copy">
            <span>RETURN TO YOUR EDIT</span>
            <h2>Everyday, a little more considered.</h2>
          </div>
          <div className="auth-visual-bottom"><span>OBJECTS WITH INTENTION</span><span>NO. 01 — 03</span></div>
        </aside>
        <div className="glass-panel auth-form-panel" style={{ maxWidth: '500px', width: '100%', padding: '40px 38px', background: '#FFFFFF' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '12px',
            background: 'var(--primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 3px 9px rgba(88, 39, 45, 0.18)'
          }}>
            <Sparkles size={24} color="#fff" />
          </div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Welcome Back</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Log in to manage your orders, VIP pass, and address
          </p>
        </div>

        {/* Unverified Account Alert */}
        {isUnverified && (
          <div style={{
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.28)',
            color: 'var(--accent-gold)',
            fontSize: '0.88rem',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 700 }}>
              <AlertCircle size={18} />
              <span>Email Not Verified</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.5, marginBottom: '12px' }}>
              Enter the six-digit verification code sent to your email before logging in.
            </p>
            <button
              type="button"
              onClick={handleResendVerification}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', background: '#FFFFFF', color: 'var(--accent-gold)' }}
            >
              <RefreshCw size={14} /> Resend Verification Code
            </button>

            {resendStatus && (
              <div style={{ marginTop: '10px' }}>
                <p style={{ margin: '0 0 8px', color: resendStatus.type === 'error' ? '#b91c1c' : 'var(--text-muted)' }}>{resendStatus.message}</p>
                {resendStatus.type === 'success' && (
                  <Link to={`/verify-email?email=${encodeURIComponent(email)}`} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    Enter verification code <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            )}
          </div>
        )}

        {/* Regular Error Alert */}
        {error && !isUnverified && (
          <div style={{
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(244, 63, 94, 0.08)',
            border: '1px solid rgba(244, 63, 94, 0.25)',
            color: '#E11D48',
            fontSize: '0.88rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px'
          }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {authNotice && (
          <div role="status" style={{ padding: '12px 16px', marginBottom: '20px', borderRadius: '8px', background: 'var(--primary-light)', border: '1px solid var(--border-focus)', color: 'var(--text-main)', fontSize: '0.88rem' }}>
            {authNotice}
          </div>
        )}

        { /* Google sign-in */ }
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          <GoogleSignIn onSuccess={handleGoogleCredentialResponse} loading={loading} />
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-glass)' }} />
          <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>or sign in with credentials</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-glass)' }} />
        </div>

        {/* Standard Form */}
        <form onSubmit={handleStandardLogin}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }} />
              <input
                type="email"
                required
                className="form-input"
                style={{ paddingLeft: '42px' }}
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-subtle)' }} />
              <input
                type="password"
                required
                className="form-input"
                style={{ paddingLeft: '42px' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            {loading ? 'Authenticating...' : (
              <>Sign In <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        {/* Demo Quick Fill for Admin */}
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            type="button"
            onClick={quickFillAdmin}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-subtle)',
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Shield size={13} /> Quick Fill Default Admin Credentials
          </button>
        </div>

        {/* Footer switch */}
        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Don't have an account yet?{' '}
          <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
            Create one
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
};

import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, UserPlus } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="app-wrapper" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '3rem', height: '3rem', border: '3px solid rgba(249, 115, 22, 0.1)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} className="animate-spin" />
        <p style={{ color: 'var(--text-secondary)', fontWeight: '500', marginTop: '1rem' }}>Loading your session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app-wrapper" style={{ alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{
          background: '#111', border: '1px solid #222', borderRadius: '1.5rem',
          padding: '3rem 2.5rem', maxWidth: '420px', width: '100%', textAlign: 'center',
        }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'rgba(255,106,0,0.12)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem',
          }}>
            <LogIn size={28} color="#ff6a00" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.75rem', color: '#fff' }}>
            Login Required
          </h2>
          <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            You need to be logged in to access this page. Please sign in or create a free account to continue.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              onClick={() => navigate('/login', { state: { from: location } })}
              className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.75rem 1.5rem' }}
            >
              <LogIn size={16} /> Sign In
            </button>
            <button
              onClick={() => navigate('/register', { state: { from: location } })}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '0.75rem 1.5rem', background: 'rgba(255,106,0,0.1)',
                border: '1px solid rgba(255,106,0,0.4)', borderRadius: '0.75rem',
                color: '#ff6a00', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
              }}
            >
              <UserPlus size={16} /> Register
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

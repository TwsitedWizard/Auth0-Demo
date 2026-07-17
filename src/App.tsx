import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import LoginPage from './pages/Login';
import ProfilePage from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingSpinner from './components/LoadingSpinner';
import { useAuth0 } from '@auth0/auth0-react';
import type { AppState } from '@auth0/auth0-react';

const domain = import.meta.env.VITE_AUTH0_DOMAIN as string;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID as string;

function AnimatedRoutes() {
  const location = useLocation();
  const { isLoading } = useAuth0();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

// Auth0Provider needs to be inside BrowserRouter so it can use useNavigate
// to redirect to /profile after a successful login callback
function Auth0ProviderWithNavigate({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  if (!domain || !clientId) {
    return (
      <div className="gradient-bg">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: '24px',
        }}>
          <div className="glass-card" style={{ padding: '40px', maxWidth: '480px', textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px', color: '#f1f5f9' }}>
              Auth0 Not Configured
            </h1>
            <p style={{ color: 'rgba(148,163,184,0.8)', lineHeight: 1.6, marginBottom: '20px' }}>
              Copy <code style={{ background: 'rgba(99,102,241,0.15)', padding: '2px 6px', borderRadius: '4px', fontSize: '13px' }}>.env.example</code> to{' '}
              <code style={{ background: 'rgba(99,102,241,0.15)', padding: '2px 6px', borderRadius: '4px', fontSize: '13px' }}>.env</code>{' '}
              and add your Auth0 domain and client ID.
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(148,163,184,0.5)' }}>
              See <strong>README.md</strong> for setup instructions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const onRedirectCallback = (appState?: AppState) => {
    // After Auth0 redirects back, send the user to /profile (or wherever they were going)
    navigate(appState?.returnTo ?? '/profile');
  };

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
      }}
      onRedirectCallback={onRedirectCallback}
    >
      {children}
    </Auth0Provider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Auth0ProviderWithNavigate>
        <div style={{ position: 'relative', minHeight: '100vh' }}>
          <div className="gradient-bg">
            <div className="gradient-orb" />
          </div>
          <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
            <AnimatedRoutes />
          </div>
        </div>
      </Auth0ProviderWithNavigate>
    </BrowserRouter>
  );
}

export default App;

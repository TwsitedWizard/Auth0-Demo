import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import AuthCard, { AuthLogo } from '../components/AuthCard';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignUpForm';

type AuthMode = 'login' | 'signup';

// Slide animation variants for the panel swap
const panelVariants = {
  enterFromRight: { x: '100%', opacity: 0 },
  enterFromLeft:  { x: '-100%', opacity: 0 },
  center:  { x: 0, opacity: 1 },
  exitToLeft:  { x: '-60%', opacity: 0 },
  exitToRight: { x: '60%', opacity: 0 },
};

export default function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth0();
  const [mode, setMode] = useState<AuthMode>('login');

  // If user is already logged in, send them straight to the dashboard
  if (!isLoading && isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  const switchTo = (next: AuthMode) => setMode(next);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      <AuthCard>
        <AuthLogo />

        {/* Mode Toggle Pills */}
        <div
          style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '4px',
            marginBottom: '28px',
            position: 'relative',
          }}
        >
          {/* Sliding active pill */}
          <motion.div
            layoutId="auth-pill"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{
              position: 'absolute',
              top: '4px',
              bottom: '4px',
              left: mode === 'login' ? '4px' : '50%',
              right: mode === 'login' ? '50%' : '4px',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.7), rgba(139,92,246,0.7))',
              borderRadius: '9px',
              zIndex: 0,
            }}
          />
          <button
            id="tab-login"
            type="button"
            onClick={() => switchTo('login')}
            style={{
              flex: 1,
              padding: '9px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: 600,
              color: mode === 'login' ? '#fff' : 'rgba(148,163,184,0.6)',
              position: 'relative',
              zIndex: 1,
              transition: 'color 200ms ease',
              borderRadius: '9px',
            }}
          >
            Sign In
          </button>
          <button
            id="tab-signup"
            type="button"
            onClick={() => switchTo('signup')}
            style={{
              flex: 1,
              padding: '9px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: 600,
              color: mode === 'signup' ? '#fff' : 'rgba(148,163,184,0.6)',
              position: 'relative',
              zIndex: 1,
              transition: 'color 200ms ease',
              borderRadius: '9px',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Animated panel swap */}
        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <AnimatePresence mode="wait" initial={false}>
            {mode === 'login' ? (
              <motion.div
                key="login"
                variants={panelVariants}
                initial="enterFromLeft"
                animate="center"
                exit="exitToLeft"
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              >
                <LoginForm onSwitchToSignUp={() => switchTo('signup')} />
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                variants={panelVariants}
                initial="enterFromRight"
                animate="center"
                exit="exitToRight"
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              >
                <SignUpForm onSwitchToLogin={() => switchTo('login')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AuthCard>
    </motion.div>
  );
}

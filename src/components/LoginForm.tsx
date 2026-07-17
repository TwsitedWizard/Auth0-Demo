import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth0 } from '@auth0/auth0-react';
import { Eye, EyeOff, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

interface LoginFormProps {
  onSwitchToSignUp: () => void;
}

export default function LoginForm({ onSwitchToSignUp }: LoginFormProps) {
  const { loginWithRedirect } = useAuth0();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email address';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    // Use Auth0 Universal Login with pre-filled hints
    await loginWithRedirect({
      authorizationParams: {
        login_hint: email,
      },
    });
  };

  const handleAuth0Login = () => {
    loginWithRedirect();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any } },
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      noValidate
    >
      {/* Email Field */}
      <motion.div variants={itemVariants} style={{ marginBottom: '16px' }}>
        <label style={labelStyle}>Email address</label>
        <div style={{ position: 'relative' }}>
          <Mail
            size={16}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(148,163,184,0.6)',
              pointerEvents: 'none',
            }}
          />
          <input
            id="login-email"
            type="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            style={{ paddingLeft: '42px' }}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            autoComplete="email"
          />
        </div>
        {errors.email && (
          <p className="field-error">
            <AlertCircle size={12} /> {errors.email}
          </p>
        )}
      </motion.div>

      {/* Password Field */}
      <motion.div variants={itemVariants} style={{ marginBottom: '24px' }}>
        <label style={labelStyle}>Password</label>
        <div style={{ position: 'relative' }}>
          <Lock
            size={16}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(148,163,184,0.6)',
              pointerEvents: 'none',
            }}
          />
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            className={`form-input ${errors.password ? 'error' : ''}`}
            style={{ paddingLeft: '42px', paddingRight: '42px' }}
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(148,163,184,0.6)',
              padding: '2px',
              display: 'flex',
            }}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && (
          <p className="field-error">
            <AlertCircle size={12} /> {errors.password}
          </p>
        )}
      </motion.div>

      {/* Sign In Button */}
      <motion.div variants={itemVariants}>
        <motion.button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -1 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <LogIn size={16} />
          {isSubmitting ? 'Signing in…' : 'Sign In'}
        </motion.button>
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemVariants} style={{ margin: '20px 0' }}>
        <div className="divider">or continue with</div>
      </motion.div>

      {/* Auth0 Universal Login Button */}
      <motion.div variants={itemVariants}>
        <motion.button
          type="button"
          className="btn-auth0"
          onClick={handleAuth0Login}
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -1 }}
        >
          {/* Auth0 Logo SVG */}
          <svg width="20" height="20" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="60" fill="#EB5424" />
            <path
              d="M60 20L38 50h44L60 20zM38 50L26 82h28L38 50zM82 50L70 82h28L82 50zM54 82L60 100l6-18H54z"
              fill="white"
            />
          </svg>
          Continue with Auth0
        </motion.button>
      </motion.div>

      {/* Switch to Sign Up */}
      <motion.div variants={itemVariants} style={{ marginTop: '28px', textAlign: 'center' }}>
        <span style={{ color: 'rgba(148,163,184,0.7)', fontSize: '14px' }}>
          Don't have an account?{' '}
        </span>
        <button
          type="button"
          onClick={onSwitchToSignUp}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#818cf8',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: 'inherit',
            padding: 0,
            textDecoration: 'underline',
            textDecorationColor: 'rgba(129,140,248,0.4)',
            textUnderlineOffset: '3px',
          }}
        >
          Create account
        </button>
      </motion.div>
    </motion.form>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 500,
  color: 'rgba(203,213,225,0.9)',
  marginBottom: '8px',
};

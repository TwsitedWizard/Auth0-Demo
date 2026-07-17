import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth0 } from '@auth0/auth0-react';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, UserPlus } from 'lucide-react';

interface SignUpFormProps {
  onSwitchToLogin: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const strength = checks.filter(Boolean).length;
  const colors = ['transparent', '#ef4444', '#f59e0b', '#22c55e', '#10b981'];
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  if (!password) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      style={{ marginTop: '8px' }}
    >
      <div style={{ display: 'flex', gap: '4px', marginBottom: '5px' }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: '3px',
              borderRadius: '2px',
              background: i <= strength ? colors[strength] : 'rgba(255,255,255,0.1)',
              transition: 'background 300ms ease',
            }}
          />
        ))}
      </div>
      <p style={{ fontSize: '11px', color: colors[strength], margin: 0, fontWeight: 500 }}>
        {labels[strength]}
      </p>
    </motion.div>
  );
}

export default function SignUpForm({ onSwitchToLogin }: SignUpFormProps) {
  const { loginWithRedirect } = useAuth0();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!name.trim()) errs.name = 'Full name is required';
    else if (name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

    if (!email) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address';

    if (!password) errs.password = 'Password is required';
    else if (password.length < 8) errs.password = 'Must be at least 8 characters';
    else if (!/[A-Z]/.test(password)) errs.password = 'Must include an uppercase letter';
    else if (!/[0-9]/.test(password)) errs.password = 'Must include a number';

    if (!confirmPassword) errs.confirmPassword = 'Please confirm your password';
    else if (confirmPassword !== password) errs.confirmPassword = 'Passwords do not match';

    return errs;
  };

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    // Direct to Auth0 Universal Login with sign-up screen hint
    await loginWithRedirect({
      authorizationParams: {
        login_hint: email,
        screen_hint: 'signup',
      },
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1] as any } },
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      noValidate
    >
      {/* Full Name */}
      <motion.div variants={itemVariants} style={{ marginBottom: '14px' }}>
        <label style={labelStyle}>Full name</label>
        <div style={{ position: 'relative' }}>
          <User size={16} style={iconStyle} />
          <input
            id="signup-name"
            type="text"
            className={`form-input ${errors.name ? 'error' : ''}`}
            style={{ paddingLeft: '42px' }}
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => { setName(e.target.value); clearError('name'); }}
            autoComplete="name"
          />
        </div>
        {errors.name && <p className="field-error"><AlertCircle size={12} /> {errors.name}</p>}
      </motion.div>

      {/* Email */}
      <motion.div variants={itemVariants} style={{ marginBottom: '14px' }}>
        <label style={labelStyle}>Email address</label>
        <div style={{ position: 'relative' }}>
          <Mail size={16} style={iconStyle} />
          <input
            id="signup-email"
            type="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            style={{ paddingLeft: '42px' }}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
            autoComplete="email"
          />
        </div>
        {errors.email && <p className="field-error"><AlertCircle size={12} /> {errors.email}</p>}
      </motion.div>

      {/* Password */}
      <motion.div variants={itemVariants} style={{ marginBottom: '14px' }}>
        <label style={labelStyle}>Password</label>
        <div style={{ position: 'relative' }}>
          <Lock size={16} style={iconStyle} />
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            className={`form-input ${errors.password ? 'error' : ''}`}
            style={{ paddingLeft: '42px', paddingRight: '42px' }}
            placeholder="Min. 8 characters"
            value={password}
            onChange={(e) => { setPassword(e.target.value); clearError('password'); }}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            style={eyeButtonStyle}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && <p className="field-error"><AlertCircle size={12} /> {errors.password}</p>}
        <PasswordStrength password={password} />
      </motion.div>

      {/* Confirm Password */}
      <motion.div variants={itemVariants} style={{ marginBottom: '24px' }}>
        <label style={labelStyle}>Confirm password</label>
        <div style={{ position: 'relative' }}>
          <Lock size={16} style={iconStyle} />
          <input
            id="signup-confirm-password"
            type={showConfirm ? 'text' : 'password'}
            className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
            style={{ paddingLeft: '42px', paddingRight: '42px' }}
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => { setConfirmPassword(e.target.value); clearError('confirmPassword'); }}
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            style={eyeButtonStyle}
            aria-label={showConfirm ? 'Hide password' : 'Show password'}
          >
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="field-error"><AlertCircle size={12} /> {errors.confirmPassword}</p>
        )}
      </motion.div>

      {/* Create Account Button */}
      <motion.div variants={itemVariants}>
        <motion.button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -1 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <UserPlus size={16} />
          {isSubmitting ? 'Creating account…' : 'Create Account'}
        </motion.button>
      </motion.div>

      {/* Switch to Login */}
      <motion.div variants={itemVariants} style={{ marginTop: '24px', textAlign: 'center' }}>
        <span style={{ color: 'rgba(148,163,184,0.7)', fontSize: '14px' }}>
          Already have an account?{' '}
        </span>
        <button
          type="button"
          onClick={onSwitchToLogin}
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
          Sign in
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

const iconStyle: React.CSSProperties = {
  position: 'absolute',
  left: '14px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'rgba(148,163,184,0.6)',
  pointerEvents: 'none',
};

const eyeButtonStyle: React.CSSProperties = {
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
};

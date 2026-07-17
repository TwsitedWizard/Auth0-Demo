import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth0 } from '@auth0/auth0-react';
import {
  User, CheckCircle, XCircle, LogOut,
  Shield, Clock, Hash,
} from 'lucide-react';

export default function ProfileCard() {
  const { user, logout } = useAuth0();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleLogout = () => {
    logout({ logoutParams: { returnTo: window.location.origin } });
  };

  // Parse last login from updated_at or last_login metadata
  const lastLoginRaw = user?.updated_at;
  const lastLogin = lastLoginRaw
    ? new Date(lastLoginRaw).toLocaleString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as any } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ width: '100%', maxWidth: 520 }}
    >
      {/* Header */}
      <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(129,140,248,0.9)',
          margin: '0 0 8px',
        }}>
          Your Profile
        </h1>
        <p style={{ color: 'rgba(148,163,184,0.6)', fontSize: '14px', margin: 0 }}>
          Authenticated via Auth0 Universal Login
        </p>
      </motion.div>

      {/* Avatar */}
      <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
        <div style={{ position: 'relative' }}>
          {/* Skeleton */}
          <AnimatePresence>
            {!imageLoaded && !imageError && (
              <motion.div
                key="skeleton"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="skeleton"
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  position: 'absolute',
                  inset: 0,
                }}
              />
            )}
          </AnimatePresence>

          {/* Actual Image */}
          {user?.picture && !imageError ? (
            <motion.img
              src={user.picture}
              alt={user.name || 'Profile'}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={imageLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid rgba(99,102,241,0.5)',
                boxShadow: '0 8px 32px rgba(99,102,241,0.3)',
                display: 'block',
              }}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '3px solid rgba(99,102,241,0.5)',
                boxShadow: '0 8px 32px rgba(99,102,241,0.3)',
              }}
            >
              <User size={40} color="white" />
            </motion.div>
          )}

          {/* Online Indicator */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 300 }}
            style={{
              position: 'absolute',
              bottom: 4,
              right: 4,
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: '#22c55e',
              border: '3px solid #0f0f1a',
              boxShadow: '0 0 8px rgba(34,197,94,0.5)',
            }}
          />
        </div>
      </motion.div>

      {/* Name & Email */}
      <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{
          fontSize: '22px',
          fontWeight: 700,
          color: '#f1f5f9',
          margin: '0 0 6px',
          letterSpacing: '-0.3px',
        }}>
          {user?.name || 'Anonymous User'}
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ color: 'rgba(148,163,184,0.8)', fontSize: '15px' }}>
            {user?.email || '—'}
          </span>
          {user?.email_verified !== undefined && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 260 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                padding: '2px 8px',
                borderRadius: '20px',
                fontSize: '11px',
                fontWeight: 600,
                background: user.email_verified
                  ? 'rgba(34,197,94,0.15)'
                  : 'rgba(239,68,68,0.15)',
                color: user.email_verified ? '#4ade80' : '#f87171',
                border: `1px solid ${user.email_verified ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
              }}
            >
              {user.email_verified ? (
                <><CheckCircle size={10} /> Verified</>
              ) : (
                <><XCircle size={10} /> Unverified</>
              )}
            </motion.span>
          )}
        </div>
      </motion.div>

      {/* Info Cards */}
      <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
        <InfoRow
          icon={<Hash size={14} />}
          label="User ID"
          value={user?.sub || '—'}
          mono
        />
        {lastLogin && (
          <InfoRow
            icon={<Clock size={14} />}
            label="Last Login"
            value={lastLogin}
          />
        )}
        <InfoRow
          icon={<Shield size={14} />}
          label="Auth Provider"
          value={getProviderName(user?.sub)}
        />
        {user?.nickname && user.nickname !== user.name && (
          <InfoRow
            icon={<User size={14} />}
            label="Nickname"
            value={user.nickname}
          />
        )}
      </motion.div>

      {/* Logout Button */}
      <motion.div variants={itemVariants}>
        <motion.button
          onClick={handleLogout}
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -1 }}
          style={{
            width: '100%',
            padding: '14px 24px',
            background: 'rgba(239,68,68,0.12)',
            border: '1.5px solid rgba(239,68,68,0.25)',
            borderRadius: '12px',
            color: '#f87171',
            fontSize: '15px',
            fontWeight: 600,
            fontFamily: 'inherit',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'background 200ms ease, border-color 200ms ease, box-shadow 200ms ease',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.2)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 20px rgba(239,68,68,0.2)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.12)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
          }}
        >
          <LogOut size={16} />
          Sign Out
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: '8px',
          background: 'rgba(99,102,241,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#818cf8',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: '11px', color: 'rgba(148,163,184,0.6)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </p>
        <p
          style={{
            margin: '2px 0 0',
            fontSize: '13px',
            color: 'rgba(226,232,240,0.9)',
            fontFamily: mono ? 'monospace' : 'inherit',
            fontWeight: mono ? 500 : 400,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function getProviderName(sub?: string): string {
  if (!sub) return '—';
  if (sub.startsWith('auth0|')) return 'Auth0 (Username/Password)';
  if (sub.startsWith('google-oauth2|')) return 'Google';
  if (sub.startsWith('github|')) return 'GitHub';
  if (sub.startsWith('facebook|')) return 'Facebook';
  if (sub.startsWith('twitter|')) return 'Twitter / X';
  if (sub.startsWith('apple|')) return 'Apple';
  return 'Auth0';
}

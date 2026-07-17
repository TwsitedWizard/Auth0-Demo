import { motion } from 'framer-motion';
import ProfileCard from '../components/ProfileCard';

export default function ProfilePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '48px 24px',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: 560,
          padding: '48px 40px',
        }}
      >
        <ProfileCard />
      </div>
    </motion.div>
  );
}

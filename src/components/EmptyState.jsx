import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

export default function EmptyState({ icon = '🔍', title = 'Nothing here yet', desc = '', action, actionLabel }) {
  const { isDark } = useApp()
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center text-center py-20 px-8"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="text-6xl mb-5"
        style={{ filter: 'drop-shadow(0 0 20px rgba(167,139,250,0.4))' }}
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold mb-2" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{title}</h3>
      {desc && <p className="text-sm mb-6 max-w-xs" style={{ color: isDark ? '#475569' : '#94a3b8' }}>{desc}</p>}
      {action && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={action}
          className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)', boxShadow: '0 4px 16px rgba(124,58,237,0.35)' }}
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  )
}

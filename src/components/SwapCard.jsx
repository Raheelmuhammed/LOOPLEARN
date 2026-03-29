import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { DEMO_USERS } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function SwapCard({ swap, index = 0 }) {
  const { isDark, swapRequests, requestSwap, userProfile } = useApp()
  const owner     = DEMO_USERS.find(u => u.id === swap.userId)
  const requested = swapRequests.includes(swap.id)
  const isMatch   = swap.matchScore >= 70

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2, ease: [0.4,0,0.2,1] }}
      whileHover={{ y: -4, boxShadow: isDark ? '0 16px 48px rgba(139,92,246,0.2)' : '0 12px 36px rgba(109,40,217,0.12)' }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.85)',
        border: isMatch
          ? isDark ? '1px solid rgba(167,139,250,0.35)' : '1px solid rgba(124,58,237,0.3)'
          : isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(139,92,246,0.1)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Match banner */}
      {isMatch && (
        <div
          className="px-4 py-1.5 flex items-center gap-2 text-xs font-bold"
          style={{ background: 'linear-gradient(90deg,rgba(167,139,250,0.2),rgba(96,165,250,0.15))', color: '#a78bfa' }}
        >
          <Zap size={12} fill="#a78bfa" /> Great Match! {swap.matchScore}% compatibility
        </div>
      )}

      <div className="p-5">
        {/* User row */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.06)' }}
          >
            {owner?.avatar}
          </div>
          <div>
            <p className="font-bold text-sm" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{owner?.name}</p>
            <p className="text-xs" style={{ color: isDark ? '#475569' : '#94a3b8' }}>{owner?.location}</p>
          </div>
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}>
            Level {owner?.level}
          </span>
        </div>

        {/* Swap panels */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl p-3" style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)' }}>
            <p className="text-xs font-bold mb-1" style={{ color: '#34d399' }}>🎁 Offering</p>
            <p className="font-semibold text-sm" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{swap.offering}</p>
            <p className="text-xs mt-1" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{swap.offeringDetail}</p>
          </div>
          <div className="rounded-xl p-3" style={{ background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.2)' }}>
            <p className="text-xs font-bold mb-1" style={{ color: '#a78bfa' }}>✨ Wanting</p>
            <p className="font-semibold text-sm" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{swap.wanting}</p>
            <p className="text-xs mt-1" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{swap.wantingDetail}</p>
          </div>
        </div>

        {/* Action */}
        <motion.button
          whileHover={{ scale: requested ? 1 : 1.03 }}
          whileTap={{ scale: requested ? 1 : 0.97 }}
          onClick={() => !requested && requestSwap(swap.id)}
          disabled={requested}
          className="w-full py-2.5 rounded-xl text-sm font-bold cursor-pointer"
          style={{
            background: requested
              ? isDark ? 'rgba(251,191,36,0.12)' : 'rgba(251,191,36,0.1)'
              : 'linear-gradient(135deg,#7c3aed,#3b82f6)',
            color: requested ? '#fbbf24' : '#fff',
            border: requested ? '1px solid rgba(251,191,36,0.3)' : 'none',
            boxShadow: requested ? 'none' : '0 4px 16px rgba(124,58,237,0.35)',
            cursor: requested ? 'default' : 'pointer',
          }}
        >
          {requested ? '⏳ Request Pending' : '⚡ Request Swap'}
        </motion.button>
      </div>
    </motion.div>
  )
}

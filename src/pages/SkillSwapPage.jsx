import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, CheckCircle, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DEMO_USERS } from '../data/mockData'
import SwapCard from '../components/SwapCard'
import EmptyState from '../components/EmptyState'

export default function SkillSwapPage() {
  const { isDark, allSwaps, swapRequests, userProfile, addPoints } = useApp()
  const [filter, setFilter] = useState('all')
  const [offerText, setOfferText] = useState('')
  const [wantText, setWantText] = useState('')
  const [localSwaps, setLocalSwaps] = useState([])
  const [successMsg, setSuccessMsg] = useState('')

  const isMatchFilter = filter === 'matches'

  const combinedSwaps = [...localSwaps, ...allSwaps]

  const displayedSwaps = combinedSwaps.filter(swap => {
    if (isMatchFilter && swap.matchScore < 70) return false
    return true
  })

  const handlePostSwap = () => {
    if (!offerText.trim() || !wantText.trim()) {
      setSuccessMsg('❌ Please fill in both fields.')
      setTimeout(() => setSuccessMsg(''), 3000)
      return
    }

    const newSwap = {
      id: `sw_${Date.now()}`,
      userId: userProfile?.id || 'u1',
      offering: offerText.trim(),
      offeringDetail: 'Posted by you. Contact via profile.',
      wanting: wantText.trim(),
      wantingDetail: 'Open to discussion.',
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0],
      matchScore: Math.floor(Math.random() * 40) + 50, // 50–89
      isLocal: true,
    }

    setLocalSwaps(prev => [newSwap, ...prev])
    addPoints?.(5, `Posted a swap: ${offerText.trim()}`)
    setOfferText('')
    setWantText('')
    setSuccessMsg('✅ Swap posted! +5 points earned.')
    setTimeout(() => setSuccessMsg(''), 3500)
  }

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-6xl mx-auto min-h-screen">

      {/* Hero */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring' }}
          className="text-6xl mb-6"
          style={{ filter: 'drop-shadow(0 0 20px rgba(52,211,153,0.4))' }}
        >
          🤝
        </motion.div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-black mb-4"
          style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
        >
          Swap Skills
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-lg max-w-2xl mx-auto mb-10"
          style={{ color: isDark ? '#94a3b8' : '#64748b' }}
        >
          Trade what you know for what you want to learn. No money — just pure knowledge exchange.
        </motion.p>

        {/* Post Swap Form */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto p-6 md:p-8 rounded-3xl text-left relative overflow-hidden"
          style={{
            background: isDark ? 'rgba(52,211,153,0.04)' : 'rgba(52,211,153,0.06)',
            border: isDark ? '1px solid rgba(52,211,153,0.15)' : '1px solid rgba(52,211,153,0.3)',
            backdropFilter: 'blur(12px)'
          }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-10 pointer-events-none" />

          <h3 className="font-bold text-xl mb-2" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
            Post a Swap Request
          </h3>
          <p className="text-sm mb-5" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
            Earn <span className="text-emerald-400 font-bold">+5 points</span> when you post a new swap.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold mb-2 uppercase tracking-wide" style={{ color: '#34d399' }}>
                I can offer…
              </label>
              <input
                type="text"
                placeholder="e.g. React coaching, Guitar lessons"
                value={offerText}
                onChange={e => setOfferText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.9)',
                  border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
                  color: isDark ? '#f1f5f9' : '#0f172a'
                }}
                onKeyDown={e => e.key === 'Enter' && handlePostSwap()}
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-2 uppercase tracking-wide" style={{ color: '#a78bfa' }}>
                I want to learn…
              </label>
              <input
                type="text"
                placeholder="e.g. Guitar basics, Spanish"
                value={wantText}
                onChange={e => setWantText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.9)',
                  border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
                  color: isDark ? '#f1f5f9' : '#0f172a'
                }}
                onKeyDown={e => e.key === 'Enter' && handlePostSwap()}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            {/* Success/error message */}
            <AnimatePresence>
              {successMsg && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-semibold"
                  style={{ color: successMsg.startsWith('✅') ? '#34d399' : '#f87171' }}
                >
                  {successMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white cursor-pointer ml-auto shrink-0"
              style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 4px 14px rgba(16,185,129,0.3)' }}
              onClick={handlePostSwap}
            >
              <Plus size={16} /> Post Swap (+5 pts)
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
          Community Swaps
          <span className="ml-2 text-sm font-semibold px-2.5 py-1 rounded-full" style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)', color: isDark ? '#64748b' : '#94a3b8' }}>
            {displayedSwaps.length}
          </span>
        </h2>
        <div className="flex gap-2 p-1 rounded-xl" style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}>
          <button
            onClick={() => setFilter('all')}
            className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors"
            style={{
              background: filter === 'all' ? (isDark ? 'rgba(255,255,255,0.1)' : '#fff') : 'transparent',
              color: filter === 'all' ? (isDark ? '#f1f5f9' : '#0f172a') : (isDark ? '#94a3b8' : '#64748b'),
              boxShadow: filter === 'all' && !isDark ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
            }}
          >
            All Open
          </button>
          <button
            onClick={() => setFilter('matches')}
            className="px-4 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors"
            style={{
              background: filter === 'matches' ? (isDark ? 'rgba(255,255,255,0.1)' : '#fff') : 'transparent',
              color: filter === 'matches' ? (isDark ? '#f1f5f9' : '#0f172a') : (isDark ? '#94a3b8' : '#64748b'),
              boxShadow: filter === 'matches' && !isDark ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
            }}
          >
            ⚡ Top Matches (70%+)
          </button>
        </div>
      </div>

      {/* Swap Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {displayedSwaps.length > 0 ? (
          displayedSwaps.map((swap, i) => (
            <SwapCard key={swap.id} swap={swap} index={i} />
          ))
        ) : (
          <div className="col-span-full">
            <EmptyState
              icon="🤷"
              title="No swaps found"
              desc="Try checking back later or adjusting your filters."
              action={() => setFilter('all')}
              actionLabel="View All"
            />
          </div>
        )}
      </div>

      {/* Pending Requests */}
      {swapRequests.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl"
          style={{
            background: isDark ? 'rgba(251,191,36,0.05)' : 'rgba(251,191,36,0.08)',
            border: isDark ? '1px solid rgba(251,191,36,0.2)' : '1px solid rgba(251,191,36,0.3)',
          }}
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: isDark ? '#fbbf24' : '#d97706' }}>
            <Clock size={20} /> Sent Requests ({swapRequests.length})
          </h2>
          <div className="space-y-3">
            {swapRequests.map(id => {
              const s = combinedSwaps.find(x => x.id === id)
              if (!s) return null
              const owner = DEMO_USERS.find(u => u.id === s.userId)
              return (
                <div key={id} className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)', border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.05)' }}>
                  <div className="text-2xl">{owner?.avatar ?? '👤'}</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
                      Requested: {s.offering}
                    </p>
                    <p className="text-xs" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                      Waiting for {owner?.name ?? 'the owner'} to respond…
                    </p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 bg-amber-500/20 text-amber-500 rounded-full">
                    Pending
                  </span>
                </div>
              )
            })}
          </div>
        </motion.section>
      )}
    </main>
  )
}

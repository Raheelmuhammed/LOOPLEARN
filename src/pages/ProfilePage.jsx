import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, BookOpen, Layers, Zap, Award, Phone, Home, Venus, Mars, CircleUser } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BADGES } from '../data/mockData'
import LessonCard from '../components/LessonCard'

const TABS = [
  { id: 'points',   label: '💰 Points' },
  { id: 'badges',   label: '🏆 Badges' },
  { id: 'uploaded', label: '📤 Uploaded' },
  { id: 'viewed',   label: '👁 Watched' },
  { id: 'summary',  label: '📊 Earnings' },
]

export default function ProfilePage() {
  const { isDark, userProfile, allLessons, userLessons } = useApp()
  const [activeTab, setActiveTab] = useState('points')

  const xpPercent = Math.min(100, Math.round(((userProfile?.xp || 0) / (userProfile?.xpToNext || 1)) * 100))

  if (!userProfile) return null

  const viewedLessonsList = (userProfile.viewedLessons || [])
    .map(id => allLessons.find(l => l.id === id))
    .filter(Boolean)
  const earnedHistory  = (userProfile.pointHistory || []).filter(h => h.type === 'earn')
  const earnedBadgeIds = userProfile.badges || []
  const allBadgeEntries = Object.values(BADGES)

  // Gender icon helper
  const GenderIcon = userProfile.gender === 'Female' ? Venus : userProfile.gender === 'Male' ? Mars : CircleUser

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-5xl mx-auto min-h-screen">

      {/* ── Profile Hero Card ── */}
      <div
        className="rounded-3xl p-6 md:p-10 mb-10 shadow-2xl relative overflow-hidden"
        style={{
          background: isDark ? '#1a1426' : '#ffffff',
          border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(139,92,246,0.15)',
        }}
      >
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600 rounded-full blur-[120px] opacity-10 pointer-events-none" />

        <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">

          {/* Avatar + level */}
          <div className="flex flex-col items-center shrink-0">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -5 }}
              className="w-28 h-28 rounded-3xl flex items-center justify-center text-6xl shadow-xl mb-4"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #3b82f6)' }}
            >
              {userProfile.avatar}
            </motion.div>
            <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}>
              Level {userProfile.level}
            </span>
          </div>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-black mb-1" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
              {userProfile.name}
            </h1>

            {/* Bio */}
            <p className="text-sm max-w-lg mb-5 leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              {userProfile.bio || <span className="italic opacity-50">No bio yet — edit in Settings.</span>}
            </p>

            {/* Meta pills row */}
            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { icon: MapPin,    value: userProfile.location, show: !!userProfile.location },
                { icon: Home,      value: userProfile.address,  show: !!userProfile.address },
                { icon: Phone,     value: userProfile.phone,    show: !!userProfile.phone },
                { icon: GenderIcon,value: userProfile.gender,   show: !!userProfile.gender },
                { icon: Calendar,  value: `Joined ${userProfile.joined}`, show: !!userProfile.joined },
              ].filter(m => m.show).map((meta, i) => {
                const Icon = meta.icon
                return (
                  <span
                    key={i}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                      color: isDark ? '#94a3b8' : '#64748b',
                      border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.07)',
                      maxWidth: 260,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Icon size={12} className="shrink-0" />
                    <span className="truncate">{meta.value}</span>
                  </span>
                )
              })}
            </div>

            {/* XP bar */}
            <div className="w-full max-w-lg">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span style={{ color: '#a78bfa' }}>{userProfile.xp || 0} XP</span>
                <span style={{ color: isDark ? '#475569' : '#94a3b8' }}>{userProfile.xpToNext || 1000} XP → Lvl {(userProfile.level || 1) + 1}</span>
              </div>
              <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercent}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #a78bfa, #60a5fa)', boxShadow: '0 0 10px rgba(167,139,250,0.5)' }}
                />
              </div>
            </div>
          </div>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 shrink-0 w-full md:w-auto mt-4 md:mt-0">
            {[
              { icon: BookOpen, label: 'Watched',  val: viewedLessonsList.length, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
              { icon: Layers,   label: 'Created',  val: userLessons.length,        color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
              { icon: Award,    label: 'Badges',   val: earnedBadgeIds.length,     color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
              { icon: Zap,      label: 'Points',   val: userProfile.points || 0,   color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col items-center justify-center p-4 rounded-2xl" style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1" style={{ background: stat.bg, color: stat.color }}>
                  <stat.icon size={14} />
                </div>
                <span className="text-xl font-bold" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{stat.val}</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills offered / wanted chips */}
        {(userProfile.skillsOffered?.length > 0 || userProfile.skillsWanted?.length > 0) && (
          <div className="mt-8 pt-6 border-t flex flex-wrap gap-6" style={{ borderColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)' }}>
            {userProfile.skillsOffered?.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#34d399' }}>Offers</p>
                <div className="flex flex-wrap gap-2">
                  {userProfile.skillsOffered.map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(52,211,153,0.12)', color: '#34d399', border: '1px solid rgba(52,211,153,0.25)' }}>{s}</span>
                  ))}
                </div>
              </div>
            )}
            {userProfile.skillsWanted?.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#a78bfa' }}>Wants to Learn</p>
                <div className="flex flex-wrap gap-2">
                  {userProfile.skillsWanted.map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa', border: '1px solid rgba(167,139,250,0.25)' }}>{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Dashboard Tabs ── */}
      <div>
        <div className="flex overflow-x-auto gap-2 border-b mb-8 no-scrollbar" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="pb-3 px-2 text-sm font-semibold whitespace-nowrap relative transition-colors cursor-pointer"
              style={{ color: activeTab === tab.id ? (isDark ? '#a78bfa' : '#6d28d9') : (isDark ? '#64748b' : '#94a3b8') }}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="profileTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)' }} />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {activeTab === 'points' && (
            <motion.div key="points" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center py-10">
              <p className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Total Available Balance</p>
              <h2 className="text-9xl font-black bg-gradient-to-br from-amber-400 to-orange-500 bg-clip-text" style={{ WebkitTextFillColor: 'transparent' }}>
                {userProfile.points || 0}
              </h2>
              <p className="mt-2 text-sm font-semibold" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>points</p>
              <p className="mt-6 max-w-sm mx-auto text-center text-sm" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                Use points to unlock skills (100 pts each). Publishing lessons earns +10 pts. Posting swaps earns +100 pts.
              </p>
            </motion.div>
          )}

          {activeTab === 'badges' && (
            <motion.div key="badges" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {allBadgeEntries.map(badge => {
                  const earned = earnedBadgeIds.includes(badge.id)
                  return (
                    <motion.div
                      key={badge.id}
                      whileHover={{ y: -4 }}
                      className="flex flex-col items-center gap-2 p-5 rounded-2xl border text-center"
                      style={{
                        background: earned ? (isDark ? 'rgba(167,139,250,0.08)' : 'rgba(109,40,217,0.05)') : (isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'),
                        borderColor: earned ? (isDark ? 'rgba(167,139,250,0.3)' : 'rgba(109,40,217,0.2)') : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'),
                        opacity: earned ? 1 : 0.45,
                        filter: earned ? 'none' : 'grayscale(1)',
                      }}
                    >
                      <span className="text-4xl" style={{ filter: earned ? 'drop-shadow(0 0 8px rgba(167,139,250,0.6))' : 'none' }}>{badge.emoji}</span>
                      <p className="text-xs font-bold" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>{badge.label}</p>
                      <p className="text-[10px] leading-relaxed" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{badge.desc}</p>
                      {earned && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}>Earned ✓</span>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'uploaded' && (
            <motion.div key="uploaded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userLessons.map((lesson, i) => <LessonCard key={lesson.id} lesson={lesson} index={i} compact />)}
              {userLessons.length === 0 && (
                <div className="col-span-full py-12 text-center text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                  You haven't uploaded any skills yet. Head to <strong>Create</strong> to publish your first lesson!
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'viewed' && (
            <motion.div key="viewed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {viewedLessonsList.map((lesson, i) => <LessonCard key={lesson.id} lesson={lesson} index={i} compact />)}
              {viewedLessonsList.length === 0 && (
                <div className="col-span-full py-12 text-center text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                  You haven't accessed any skills yet. Unlock one from the Home page!
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'summary' && (
            <motion.div key="summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold mb-6 text-center" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Points Income Ledger</h3>
              {earnedHistory.map((act, i) => (
                <motion.div key={act.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                  className="flex justify-between items-center gap-4 p-5 rounded-2xl"
                  style={{ background: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981' }}>
                      <Zap size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>{act.action}</p>
                      <p className="text-xs mt-0.5" style={{ color: isDark ? '#475569' : '#94a3b8' }}>Logged Activity</p>
                    </div>
                  </div>
                  <div className="text-2xl font-black text-emerald-500">+{act.amount}</div>
                </motion.div>
              ))}
              {earnedHistory.length === 0 && (
                <div className="py-8 text-center" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>No earned points yet. Publish a skill to start earning!</div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  )
}

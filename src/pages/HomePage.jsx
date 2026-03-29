import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { DEMO_USERS } from '../data/mockData'
import { Clock, Zap, Star, Users, Lock, RefreshCw } from 'lucide-react'

export default function HomePage() {
  const { isDark, allLessons, userProfile, addPoints, subtractPoints, markLessonViewed } = useApp()
  const navigate = useNavigate()
  const [alerts, setAlerts] = useState([])
  
  const unlockCost = 100 // Updated unlock cost

  const showAlert = (msg, isError = false) => {
    const id = Date.now() + Math.random()
    setAlerts(prev => [...prev, { id, msg, isError }])
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id))
    }, 3500)
  }

  const executeSkillAction = (lesson) => {
    const hasViewed = userProfile?.viewedLessons?.includes(lesson.id)
    
    if (!hasViewed) {
      if ((userProfile?.points || 0) < unlockCost) {
        showAlert(`Not enough points to unlock this skill (requires ${unlockCost}).`, true)
        return
      }
      subtractPoints(unlockCost, `Accessed: ${lesson.title}`)
      showAlert(`🎬 Skill unlocked! -${unlockCost} points deducted.`)
      
      if (lesson.authorId !== userProfile?.id) {
        setTimeout(() => {
          showAlert(`✨ Creator earned +2 points for your view!`)
        }, 1500)
      } else {
        setTimeout(() => {
          addPoints(2, 'Someone viewed your skill')
          showAlert('👀 Creator Bonus: +2 points earned from view!')
        }, 1500)
      }
      markLessonViewed?.(lesson.id)
    }

    navigate(`/lesson/${lesson.id}`)
  }

  const resolveAuthor = (lesson) => {
    if (lesson.authorId === userProfile?.id) return 'You'
    const found = DEMO_USERS.find(u => u.id === lesson.authorId)
    return found?.name ?? lesson.authorId
  }

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-6xl mx-auto min-h-screen">
      
      {/* Floating Alerts */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none w-full max-w-xs sm:max-w-md">
        <AnimatePresence>
          {alerts.map(a => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="px-6 py-3 rounded-xl font-semibold text-sm shadow-xl w-full text-center"
              style={{
                background: a.isError 
                  ? (isDark ? 'rgba(127,29,29,0.95)' : 'rgba(239,68,68,0.95)')
                  : (isDark ? 'rgba(15,10,35,0.95)' : 'rgba(255,255,255,0.95)'),
                color: a.isError ? '#fff' : (isDark ? '#fff' : '#000'),
                border: a.isError ? 'none' : '1px solid rgba(139,92,246,0.3)'
              }}
            >
              {a.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Page Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-black mb-3 bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text" style={{ WebkitTextFillColor: 'transparent' }}>
          Browse Skills
        </h1>
        <p className="text-md max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
          Explore micro-lessons spanning coding, design, photography, and more.{' '}
          Unlocking any skill costs <span className="font-bold text-amber-500">{unlockCost} Points</span>. Once unlocked, re-watch forever free.
        </p>
      </div>

      {/* Lesson Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allLessons.map((lesson, idx) => {
          const isUnlocked = userProfile?.viewedLessons?.includes(lesson.id)
          const author = resolveAuthor(lesson)

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.3 }}
              whileHover={{ y: -6, boxShadow: isDark ? '0 20px 48px rgba(139,92,246,0.2)' : '0 16px 40px rgba(109,40,217,0.12)' }}
              className="rounded-2xl flex flex-col overflow-hidden"
              style={{
                background: isDark ? '#1a1426' : '#ffffff',
                border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(139,92,246,0.1)',
                willChange: 'transform'
              }}
            >
              {/* Thumbnail */}
              <div className="h-44 relative overflow-hidden">
                <img
                  src={lesson.image}
                  alt={lesson.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                {/* Locked overlay */}
                {!isUnlocked && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/60 backdrop-blur text-white text-sm font-bold border border-white/20">
                      <Lock size={14} /> {unlockCost} pts to unlock
                    </div>
                  </div>
                )}
                {isUnlocked && (
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-bold bg-emerald-500/90 text-white">
                    ✓ Unlocked
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Category + Format badges */}
                <div className="flex gap-2 mb-3 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa' }}>
                    {lesson.category}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border" style={{ color: isDark ? '#60a5fa' : '#3b82f6', borderColor: isDark ? 'rgba(96,165,250,0.2)' : 'rgba(59,130,246,0.2)' }}>
                    {lesson.format}
                  </span>
                </div>

                <h4 className="font-bold text-base leading-snug mb-1" style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>
                  {lesson.title}
                </h4>

                <p className="text-xs leading-relaxed line-clamp-2 mb-3" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                  {lesson.description}
                </p>

                {/* Meta row */}
                <div className="flex items-center gap-3 text-xs mb-1" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
                  <span className="flex items-center gap-1"><Clock size={11} />{lesson.duration}m</span>
                  <span className="flex items-center gap-1 font-bold text-violet-400"><Zap size={11} />{lesson.xp} XP</span>
                  {lesson.rating > 0 && <span className="flex items-center gap-1 text-amber-400"><Star size={11} />{lesson.rating}</span>}
                  <span className="flex items-center gap-1 ml-auto"><Users size={11} />{lesson.enrollCount}</span>
                </div>

                <p className="text-xs mb-4" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
                  By <span className="font-semibold" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>{author}</span>
                </p>

                {/* Action button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => executeSkillAction(lesson)}
                  className="mt-auto w-full py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 text-white transition-all cursor-pointer"
                  style={{
                    background: isUnlocked
                      ? 'linear-gradient(135deg, #059669, #10b981)'
                      : 'linear-gradient(135deg, #7c3aed, #3b82f6)',
                    boxShadow: isUnlocked
                      ? '0 4px 14px rgba(16,185,129,0.3)'
                      : '0 4px 14px rgba(124,58,237,0.35)',
                  }}
                >
                  {isUnlocked ? <><RefreshCw size={14} /> Resume (Free)</> : <><Lock size={14} /> Unlock (−{unlockCost} pts)</>}
                </motion.button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </main>
  )
}

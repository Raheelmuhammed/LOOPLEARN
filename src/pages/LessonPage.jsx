import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Play, Pause, Heart, BookOpen, Clock, Zap, Star, Users, CheckCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DEMO_USERS } from '../data/mockData'

export default function LessonPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isDark, allLessons, userProfile, addPoints, markLessonViewed } = useApp()
  
  const [lesson, setLesson] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [liked, setLiked] = useState(false)
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const found = allLessons.find(l => String(l.id) === String(id))
    if (!found) {
      navigate('/')
      return
    }
    setLesson(found)
    markLessonViewed?.(found.id)
  }, [id, allLessons, navigate, markLessonViewed])

  const handleLike = () => {
    if (liked) return
    setLiked(true)
    if (lesson.authorId !== userProfile?.id) {
      addPoints(1, `Earned a Like on: ${lesson.title}`)
    }
  }

  if (!lesson) return null

  // Resolve author name from demo users or fall back
  const author = DEMO_USERS.find(u => u.id === lesson.authorId)
  const authorName = lesson.authorId === userProfile?.id
    ? 'You'
    : (author?.name ?? lesson.authorId)
  const authorAvatar = author?.avatar ?? '👤'

  const sections = lesson.sections || []

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-6xl mx-auto min-h-screen">
      
      {/* Back button */}
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all hover:scale-105"
          style={{ 
            background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', 
            color: isDark ? '#e2e8f0' : '#1e293b' 
          }}
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex gap-2">
          <span className="px-3 py-1 text-xs font-bold uppercase rounded-lg border" style={{ color: isDark ? '#94a3b8' : '#64748b', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}>
            {lesson.category}
          </span>
          <span className="px-3 py-1 text-xs font-bold uppercase rounded-lg border" style={{ color: '#a78bfa', borderColor: 'rgba(167,139,250,0.3)', background: 'rgba(167,139,250,0.1)' }}>
            {lesson.format}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        {/* ── LEFT COLUMN: main content ── */}
        <div>
          {/* Title & Author */}
          <h1 className="text-3xl md:text-4xl font-black mb-3 leading-tight" style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>
            {lesson.title}
          </h1>

          {/* Author row */}
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{authorAvatar}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Taught by</p>
                <p className="font-bold text-sm" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>{authorName}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 ml-auto text-xs font-semibold" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
              <span className="flex items-center gap-1"><Clock size={12} />{lesson.duration}m</span>
              <span className="flex items-center gap-1 text-violet-400"><Zap size={12} />{lesson.xp} XP</span>
              {lesson.rating > 0 && <span className="flex items-center gap-1 text-amber-400"><Star size={12} />{lesson.rating}</span>}
              {lesson.enrollCount > 0 && <span className="flex items-center gap-1"><Users size={12} />{lesson.enrollCount}</span>}
            </div>
          </div>

          {/* Dynamic Content Frame */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="w-full rounded-[2rem] overflow-hidden shadow-2xl relative border mb-6"
            style={{ 
              background: isDark ? '#1a1426' : '#ffffff',
              borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' 
            }}
          >
            {/* VIDEO FORMAT */}
            {lesson.format === 'Video' && (
              <div className="aspect-video relative bg-black flex flex-col items-center justify-center w-full overflow-hidden">
                {lesson.youtubeId ? (
                  <iframe 
                    src={`https://www.youtube.com/embed/${lesson.youtubeId}?rel=0`}
                    title={lesson.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <div className="text-white/50 text-sm font-bold flex flex-col items-center gap-4">
                    <Play size={48} className="opacity-20" />
                    No Video Source
                  </div>
                )}
              </div>
            )}

            {/* IMAGE FORMAT */}
            {lesson.format === 'Image' && (
              <div className="relative aspect-[4/3] flex items-center justify-center flex-col bg-black overflow-hidden group">
                <img src={lesson.image} alt={lesson.title} className="w-full h-full object-contain z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/40 opacity-50 group-hover:opacity-10 transition-opacity" />
                <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/50 backdrop-blur-md rounded-xl text-white text-sm font-bold border border-white/10 z-20">
                  Slide {activeSection + 1} / {Math.max(sections.length, 1)}
                </div>
              </div>
            )}

            {/* TEXT FORMAT */}
            {lesson.format === 'Text' && (
              <div className="p-8 md:p-12 flex flex-col">
                <div className="w-full h-56 rounded-2xl flex items-center justify-center mb-8 border overflow-hidden" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}>
                  <img src={lesson.image} alt="Header" className="w-full h-full object-cover" />
                </div>
                <p className="text-lg leading-relaxed mb-6" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>
                  Welcome to <strong style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>{lesson.title}</strong>. {lesson.description}
                </p>
                <h3 className="text-xl font-bold mb-4 mt-6" style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>Section 1 — Introduction</h3>
                <p className="text-base leading-relaxed mb-6" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>
                  This lesson is structured around bite-sized concepts that build on each other. Work through each section at your own pace and take notes as you go.
                </p>
                <div className="p-5 rounded-2xl border-l-4 border-violet-500 bg-violet-500/10 font-mono text-sm leading-loose" style={{ color: isDark ? '#a78bfa' : '#6d28d9' }}>
                  // Key concept from this lesson<br/>
                  const learn = (topic) {'=> {'}<br/>
                  &nbsp;&nbsp;return masterSkill(topic);<br/>
                  {'}'}
                </div>
              </div>
            )}
          </motion.div>

          {/* Description */}
          <div 
            className="p-5 rounded-2xl border mb-6"
            style={{ 
              background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
              borderColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)' 
            }}
          >
            <h3 className="font-bold mb-2 text-sm uppercase tracking-wide" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>About this lesson</h3>
            <p className="leading-relaxed text-sm" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>{lesson.description}</p>
            {lesson.tags && (
              <div className="flex gap-2 mt-4 flex-wrap">
                {lesson.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)', color: isDark ? '#94a3b8' : '#64748b' }}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Like button */}
          <div className="flex items-center justify-between">
            <p className="text-sm border-l-2 pl-4" style={{ borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)', color: isDark ? '#94a3b8' : '#64748b' }}>
              ✅ You've permanently unlocked this lesson.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLike}
              disabled={liked}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-sm transition-all cursor-pointer border"
              style={{ 
                background: liked ? (isDark ? 'rgba(236,72,153,0.2)' : 'rgba(236,72,153,0.1)') : (isDark ? '#1a1426' : '#ffffff'),
                color: liked ? '#ec4899' : (isDark ? '#e2e8f0' : '#1e293b'),
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' 
              }}
            >
              <Heart size={18} fill={liked ? '#ec4899' : 'transparent'} stroke={liked ? '#ec4899' : 'currentColor'} />
              {liked ? 'Liked!' : 'Like & Review'}
            </motion.button>
          </div>
        </div>

        {/* ── RIGHT COLUMN: curriculum sidebar ── */}
        <div className="lg:sticky lg:top-32 self-start">
          <div 
            className="rounded-2xl border overflow-hidden"
            style={{ 
              background: isDark ? '#1a1426' : '#ffffff',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' 
            }}
          >
            <div className="p-4 border-b flex items-center gap-2" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
              <BookOpen size={16} color="#a78bfa" />
              <span className="font-bold text-sm" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Course Curriculum</span>
              <span className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(167,139,250,0.15)', color: '#a78bfa' }}>
                {sections.length} sections
              </span>
            </div>

            <div className="divide-y" style={{ borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)' }}>
              {sections.map((sec, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveSection(i)}
                  whileHover={{ x: 4 }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
                  style={{
                    background: activeSection === i ? (isDark ? 'rgba(167,139,250,0.1)' : 'rgba(109,40,217,0.06)') : 'transparent',
                    color: activeSection === i ? (isDark ? '#a78bfa' : '#6d28d9') : (isDark ? '#94a3b8' : '#64748b')
                  }}
                >
                  <div 
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-black"
                    style={{
                      background: activeSection === i ? 'linear-gradient(135deg,#a78bfa,#60a5fa)' : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'),
                      color: activeSection === i ? '#fff' : 'inherit'
                    }}
                  >
                    {i < activeSection ? <CheckCircle size={14} /> : i + 1}
                  </div>
                  <span className="text-sm font-semibold">{sec || `Section ${i + 1}`}</span>
                </motion.button>
              ))}
            </div>

            {/* Progress bar */}
            <div className="p-4 border-t" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
              <div className="flex justify-between text-xs font-bold mb-2" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                <span>Progress</span>
                <span style={{ color: '#a78bfa' }}>{Math.round(((activeSection) / Math.max(sections.length, 1)) * 100)}%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                <motion.div 
                  className="h-full rounded-full"
                  animate={{ width: `${(activeSection / Math.max(sections.length, 1)) * 100}%` }}
                  style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)' }}
                />
              </div>
            </div>
          </div>

          {/* XP reward chip */}
          <div className="mt-4 p-4 rounded-2xl flex items-center gap-3 border" style={{ background: isDark ? 'rgba(167,139,250,0.06)' : 'rgba(109,40,217,0.04)', borderColor: isDark ? 'rgba(167,139,250,0.15)' : 'rgba(109,40,217,0.12)' }}>
            <Zap size={22} color="#a78bfa" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>XP awarded</p>
              <p className="font-black text-lg" style={{ color: '#a78bfa' }}>+{lesson.xp} XP</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

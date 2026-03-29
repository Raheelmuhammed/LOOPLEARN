import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Zap, Star, Users, Heart, MessageCircle, Send, Trash2, Reply } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { DEMO_USERS, DIFFICULTY_COLORS, CATEGORY_COLORS } from '../data/mockData'
import { useApp } from '../context/AppContext'

function formatTimeAgo(dateString) {
  if (!dateString) return ''
  const diff = Date.now() - new Date(dateString).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'Just now'
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h`
  return `${Math.floor(h / 24)}d`
}

export default function LessonCard({ lesson, index = 0, compact = false }) {
  const { isDark, userProfile, addPoints, subtractPoints, markLessonViewed, lessonInteractions, toggleLike, addComment, deleteComment, toggleCommentLike, addReply } = useApp()
  const navigate = useNavigate()
  
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [replyingTo, setReplyingTo] = useState(null)
  const [replyText, setReplyText] = useState('')

  const author = DEMO_USERS.find(u => u.id === lesson.authorId)
  const isUnlocked = userProfile?.viewedLessons?.includes(lesson.id)
  const diffClr = DIFFICULTY_COLORS[lesson.difficulty] || DIFFICULTY_COLORS.Beginner
  const catClr = CATEGORY_COLORS[lesson.category] || { bg: 'rgba(148,163,184,0.15)', text: '#94a3b8' }
  const unlockCost = 100 // Dynamically assignable for future updates

  // Interactions (Likes/Comments)
  const interaction = lessonInteractions?.[lesson.id] || { likes: 0, likedBy: [], comments: [] }
  const hasLiked = userProfile ? interaction.likedBy.includes(userProfile.id) : false
  const commentCount = interaction.comments.length

  const handleEnrollClick = () => {
    if (!isUnlocked) {
      if ((userProfile?.points || 0) < unlockCost) {
        alert('Not enough points to unlock this skill')
        return
      }
      subtractPoints(unlockCost, `Accessed: ${lesson.title}`)
      if (lesson.authorId === userProfile?.id) {
         setTimeout(() => addPoints(2, 'Someone viewed your skill'), 1500)
      }
      markLessonViewed?.(lesson.id)
    }
    navigate(`/lesson/${lesson.id}`)
  }

  const handleSubmitComment = (e) => {
    e.preventDefault()
    if (!userProfile) return alert('Please log in to comment.')
    if (!commentText.trim()) return
    addComment(lesson.id, commentText)
    setCommentText('')
    setShowComments(true)
  }

  const handleSubmitReply = (e, commentId) => {
    e.preventDefault()
    if (!userProfile) return
    if (!replyText.trim()) return
    addReply(lesson.id, commentId, replyText)
    setReplyText('')
    setReplyingTo(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2, ease: [0.4,0,0.2,1] }}
      whileHover={{ y: -5, boxShadow: isDark ? '0 16px 48px rgba(139,92,246,0.25)' : '0 12px 36px rgba(109,40,217,0.15)' }}
      className="rounded-3xl flex flex-col cursor-default overflow-hidden relative"
      style={{
        background: isDark ? '#1a1426' : '#ffffff',
        border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(139,92,246,0.12)',
        transition: 'border-color 0.2s, transform 0.2s',
        willChange: 'transform'
      }}
    >
      {/* Image Banner */}
      <div
        className="relative w-full overflow-hidden bg-gray-200 dark:bg-gray-800"
        style={{
          height: compact ? 80 : 130,
          borderBottom: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(139,92,246,0.08)',
        }}
      >
        <img 
          src={lesson.image} 
          alt={lesson.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          onClick={() => navigate(`/lesson/${lesson.id}`)}
          style={{ cursor: 'pointer' }}
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Chips */}
        <div className="flex gap-2 flex-wrap">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: catClr.bg, color: catClr.text }}>
            {lesson.category}
          </span>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: diffClr.bg, color: diffClr.text, border: `1px solid ${diffClr.border}` }}>
            {lesson.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-sm leading-snug cursor-pointer hover:underline" onClick={() => navigate(`/lesson/${lesson.id}`)} style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
          {lesson.title}
        </h3>

        {!compact && (
          <div className="flex flex-col gap-2">
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
              {lesson.description}
            </p>
            {lesson.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-0.5">
                {lesson.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase font-bold px-2 py-1 rounded-lg" style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)', color: isDark ? '#cbd5e1' : '#64748b' }}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-3 text-[11px] font-medium" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
          <span className="flex items-center gap-1"><Clock size={11} />{lesson.duration}m</span>
          <span className="flex items-center gap-1"><Zap size={11} color="#a78bfa" />{lesson.xp} XP</span>
          {lesson.rating > 0 && <span className="flex items-center gap-1"><Star size={11} color="#fbbf24" />{lesson.rating}</span>}
          <span className="flex items-center gap-1 ml-auto"><Users size={11} />{lesson.enrollCount}</span>
        </div>

        {author && (
          <div className="flex items-center gap-2">
            <span className="text-base">{author.avatar}</span>
            <span className="text-xs font-medium" style={{ color: isDark ? '#94a3b8' : '#475569' }}>{author.name}</span>
          </div>
        )}

        {/* Interaction Row (Like & Comment buttons) */}
        {!compact && (
          <div className="flex flex-col gap-3 mt-1 border-t pt-4" style={{ borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); if(userProfile) toggleLike(lesson.id); else alert('Log in to like.') }}
                className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                style={{ 
                  color: hasLiked ? '#ec4899' : (isDark ? '#94a3b8' : '#64748b'),
                  background: hasLiked ? 'rgba(236,72,153,0.1)' : (isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)')
                }}
              >
                <Heart size={14} className={hasLiked ? 'fill-current' : ''} /> {interaction.likes}
              </button>
              
              <button 
                onClick={(e) => { e.stopPropagation(); setShowComments(!showComments) }}
                className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                style={{ 
                  color: showComments ? '#3b82f6' : (isDark ? '#94a3b8' : '#64748b'),
                  background: showComments ? 'rgba(59,130,246,0.1)' : (isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)')
                }}
              >
                <MessageCircle size={14} className={showComments ? 'fill-current' : ''} /> {commentCount}
              </button>
            </div>

            {/* Always visible 1-2 comment preview */}
            {!showComments && interaction.comments.length > 0 && (
              <div className="flex flex-col gap-1.5 px-2 mt-1">
                {interaction.comments.slice(-2).map(c => {
                  const commenter = DEMO_USERS.find(u => u.id === c.userId) || { name: 'Unknown', avatar: '👤' }
                  return (
                    <div key={c.id} className="flex gap-1.5 text-[11px] leading-tight opacity-90 items-start">
                      <span className="font-bold shrink-0" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>{commenter.name}</span>
                      <span className="line-clamp-1 flex-1" style={{ color: isDark ? '#cbd5e1' : '#475569' }}>{c.text}</span>
                    </div>
                  )
                })}
                {interaction.comments.length > 2 && (
                  <button 
                    onClick={() => setShowComments(true)} 
                    className="text-[10px] font-bold text-left hover:underline opacity-80" 
                    style={{ color: '#a78bfa', cursor: 'pointer' }}
                  >
                    View all {interaction.comments.length} comments
                  </button>
                )}
              </div>
            )}
            
            {/* Expanded Comment Section */}
            <AnimatePresence>
              {showComments && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden flex flex-col gap-3 relative z-10"
                >
                  <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-3 max-h-48 overflow-y-auto flex flex-col gap-4 no-scrollbar border"
                    style={{ borderColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)' }}>
                    {interaction.comments.length === 0 ? (
                      <p className="text-xs text-center italic opacity-60 m-0 py-2">No comments yet. Be the first!</p>
                    ) : (
                      interaction.comments.map(c => {
                        const commenter = DEMO_USERS.find(u => u.id === c.userId) || { name: 'Unknown', avatar: '👤' }
                        const isOwn = userProfile?.id === c.userId
                        const cHasLiked = c.likedBy?.includes(userProfile?.id)
                        return (
                          <div key={c.id} className="flex flex-col gap-1">
                            {/* Main Comment */}
                            <div className="flex gap-2">
                              <span className="text-sm shrink-0 pt-0.5">{commenter.avatar}</span>
                              <div className="flex flex-col flex-1 pl-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-xs" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{commenter.name}</span>
                                  <span className="text-[10px] opacity-50">{formatTimeAgo(c.timestamp)}</span>
                                </div>
                                <span className="text-xs mt-0.5 leading-relaxed" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>{c.text}</span>
                                
                                {/* Comment Actions */}
                                <div className="flex items-center gap-3 mt-1.5">
                                  <button onClick={() => toggleCommentLike(lesson.id, c.id)} className="flex items-center gap-1 text-[10px] font-bold cursor-pointer transition-colors" style={{ color: cHasLiked ? '#ec4899' : (isDark ? '#cbd5e1' : '#64748b') }}>
                                    <Heart size={10} className={cHasLiked ? 'fill-current' : ''} /> {c.likes || 0}
                                  </button>
                                  <button onClick={() => setReplyingTo(replyingTo === c.id ? null : c.id)} className="flex items-center gap-1 text-[10px] font-bold cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                                    <Reply size={10} /> Reply
                                  </button>
                                  {isOwn && (
                                    <button onClick={() => deleteComment(lesson.id, c.id)} className="flex items-center gap-1 text-[10px] font-bold cursor-pointer opacity-70 hover:text-red-500 transition-colors">
                                      <Trash2 size={10} />
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Replies */}
                            {c.replies?.length > 0 && (
                              <div className="pl-6 flex flex-col gap-2 mt-1">
                                {c.replies.map(r => {
                                  const replier = DEMO_USERS.find(u => u.id === r.userId) || { name: 'Unknown', avatar: '👤' }
                                  return (
                                    <div key={r.id} className="flex gap-2">
                                      <span className="text-xs shrink-0 pt-0.5">{replier.avatar}</span>
                                      <div className="flex flex-col flex-1 pl-1 border-l-2" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
                                        <div className="flex items-center gap-2 pl-2">
                                          <span className="font-bold text-[11px]" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{replier.name}</span>
                                          <span className="text-[9px] opacity-50">{formatTimeAgo(r.timestamp)}</span>
                                        </div>
                                        <span className="text-[11px] mt-0.5 leading-relaxed pl-2" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>{r.text}</span>
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            )}

                            {/* Reply Input */}
                            <AnimatePresence>
                              {replyingTo === c.id && (
                                <motion.form 
                                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                  onSubmit={(e) => handleSubmitReply(e, c.id)} className="flex items-center gap-2 pl-6 mt-2 overflow-hidden"
                                >
                                  <input 
                                    type="text" value={replyText} onChange={(e) => setReplyText(e.target.value)}
                                    placeholder={`Reply to ${commenter.name.split(' ')[0]}...`}
                                    className="flex-1 text-xs px-3 py-1.5 rounded-full outline-none" autoFocus
                                    style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)', color: isDark ? '#fff' : '#000' }}
                                  />
                                  <button type="submit" disabled={!replyText.trim()} className="p-1.5 rounded-full cursor-pointer disabled:opacity-50" style={{ background: '#3b82f6', color: '#fff' }}>
                                    <Send size={12} />
                                  </button>
                                </motion.form>
                              )}
                            </AnimatePresence>
                          </div>
                        )
                      })
                    )}
                  </div>

                  {/* Root Comment Input */}
                  <form onSubmit={handleSubmitComment} className="flex items-center gap-2 relative">
                    <input 
                      type="text" 
                      value={commentText} 
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add a comment..."
                      className="flex-1 text-sm px-4 py-2.5 rounded-full outline-none pr-10 border"
                      style={{
                        background: isDark ? '#1a1426' : '#ffffff',
                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                        color: isDark ? '#f1f5f9' : '#0f172a',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.03) inset'
                      }}
                    />
                    <button 
                      type="submit" 
                      disabled={!commentText.trim()}
                      className="absolute right-1.5 p-1.5 rounded-full cursor-pointer disabled:opacity-50 transition-colors"
                      style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)', color: '#fff' }}
                    >
                      <Send size={14} className="ml-0.5" />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Enroll button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleEnrollClick}
          className="mt-2 w-full py-3 rounded-2xl text-sm font-bold cursor-pointer"
          style={{
            background: isUnlocked
              ? isDark ? 'rgba(52,211,153,0.15)' : 'rgba(52,211,153,0.12)'
              : 'linear-gradient(135deg,#7c3aed,#3b82f6)',
            color: isUnlocked ? '#34d399' : '#fff',
            border: isUnlocked ? '1px solid rgba(52,211,153,0.3)' : 'none',
            boxShadow: isUnlocked ? 'none' : '0 8px 24px rgba(124,58,237,0.3)',
            transition: 'all 0.3s',
          }}
        >
          {isUnlocked ? 'Resume (Free)' : `Unlock (-${unlockCost} pts)`}
        </motion.button>
      </div>
    </motion.div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const QUICK_ACTIONS = [
  "Trending Skills",
  "How to earn points?",
  "How to spend points",
  "Help / Support"
]

export default function Chatbot() {
  const { isDark, userProfile, allLessons } = useApp()
  const navigate = useNavigate()
  
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: '1', role: 'ai', text: 'Hi there! 👋 I am your LoopLearn AI assistant. How can I help you upskill today?' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) scrollToBottom()
  }, [messages, isOpen, isTyping])

  // Mock AI Engine (API Ready Structure)
  const processAIResponse = async (userText) => {
    setIsTyping(true)
    
    // Simulate API Network Latency
    await new Promise(res => setTimeout(res, 800 + Math.random() * 500))
    
    const text = userText.toLowerCase()
    let responseText = "I'm still learning! But you can ask me about trending skills, earning/spending points, or how to swap skills."

    if (text.includes('earn') && text.includes('point')) {
      responseText = "You earn points by:\n1. Creating and publishing new skills (+200 pts).\n2. When other users view your skills (+2 pts).\n3. Claiming signup bonuses (+10 pts)!\nKeep teaching to earn more! 🎓"
    } 
    else if ((text.includes('spend') || text.includes('use')) && text.includes('point')) {
      responseText = "You spend points to unlock premium community skills! It costs **5 points** to unlock a lesson. Once unlocked, it's yours forever. 🔓"
    }
    else if (text.includes('trending') || text.includes('popular')) {
      const topSkills = [...allLessons].sort((a,b) => b.enrollCount - a.enrollCount).slice(0, 2)
      responseText = `Top trending skills right now are:\n\n🔥 **${topSkills[0].title}**\n🚀 **${topSkills[1].title}**\n\nCheck them out on the Explore page!`
    }
    else if (text.includes('swap')) {
      responseText = "Skill Swapping is awesome! Go to the 'Skill Swap' page, browse requests from other users, and match your skills with theirs. If you have what they need, you can swap knowledge directly! 🤝"
    }
    else if (text.includes('help') || text.includes('support')) {
      responseText = "Need technical help? Email us at support@looplearn.com. We're here 24/7! 📧"
    }
    else if (text.includes('find') || text.includes('explore') || text.includes('search')) {
      responseText = "Looking for something specific? Press CMD+K / CTRL+K anywhere to search, or head to the **Explore** tab to browse by categories like Design, Code, or Music! 🔍"
    }
    
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', text: responseText }])
    setIsTyping(false)
  }

  const handleSend = async (e) => {
    if (e) e.preventDefault()
    if (!input.trim()) return

    const userMessage = { id: Date.now().toString(), role: 'user', text: input.trim() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    
    await processAIResponse(input.trim())
  }

  const handleQuickAction = async (actionText) => {
    const userMessage = { id: Date.now().toString(), role: 'user', text: actionText }
    setMessages(prev => [...prev, userMessage])
    await processAIResponse(actionText)
  }

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl cursor-pointer flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #3b82f6)',
              color: '#fff',
              boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
            }}
          >
            <MessageSquare size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed z-50 flex flex-col overflow-hidden sm:right-6 sm:bottom-24 bottom-0 right-0 w-full sm:w-[400px] h-[85vh] sm:h-[600px] sm:rounded-3xl rounded-t-3xl shadow-2xl"
            style={{
              background: isDark ? '#0f172a' : '#ffffff',
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
            }}
          >
            {/* Header */}
            <div 
              className="p-4 flex items-center justify-between border-b shrink-0 bg-opacity-90 backdrop-blur-md"
              style={{
                background: isDark ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
              }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(59,130,246,0.2))', color: '#a78bfa' }}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Loop AI Assistant</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                    <span className="text-[10px] uppercase font-bold tracking-wider opacity-60" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                style={{ color: isDark ? '#94a3b8' : '#64748b' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 no-scrollbar">
              {messages.map((msg) => {
                const isUser = msg.role === 'user'
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id} 
                    className={`flex items-end gap-2 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    {!isUser && (
                      <div className="shrink-0 p-1.5 rounded-full" style={{ background: '#3b82f6', color: '#fff' }}>
                        <Bot size={14} />
                      </div>
                    )}
                    
                    <div 
                      className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isUser ? 'rounded-br-sm' : 'rounded-bl-sm'}`}
                      style={{
                        background: isUser 
                          ? 'linear-gradient(135deg, #7c3aed, #3b82f6)' 
                          : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'),
                        color: isUser ? '#ffffff' : (isDark ? '#e2e8f0' : '#1e293b'),
                        whiteSpace: 'pre-wrap'
                      }}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                )
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-end gap-2 mr-auto max-w-[85%]">
                  <div className="shrink-0 p-1.5 rounded-full" style={{ background: '#3b82f6', color: '#fff' }}>
                    <Bot size={14} />
                  </div>
                  <div 
                    className="px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1"
                    style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }}
                  >
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </div>
                </div>
              )}

              {/* Quick Actions (only show if few messages to save space) */}
              {!isTyping && messages.length <= 3 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {QUICK_ACTIONS.map(action => (
                    <button
                      key={action}
                      onClick={() => handleQuickAction(action)}
                      className="text-[11px] font-semibold px-3 py-1.5 rounded-full border transition-colors cursor-pointer"
                      style={{
                        borderColor: isDark ? 'rgba(124,58,237,0.3)' : 'rgba(59,130,246,0.3)',
                        color: isDark ? '#a78bfa' : '#3b82f6',
                        background: isDark ? 'rgba(124,58,237,0.05)' : 'rgba(59,130,246,0.05)'
                      }}
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div 
              className="p-4 border-t shrink-0 mb-safe"
              style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}
            >
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full pl-4 pr-12 py-3 rounded-full text-sm outline-none border transition-colors"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc',
                    borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                    color: isDark ? '#f1f5f9' : '#0f172a',
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-1.5 p-2 rounded-full cursor-pointer disabled:opacity-50 transition-colors"
                  style={{ 
                    background: input.trim() ? '#3b82f6' : 'transparent', 
                    color: input.trim() ? '#fff' : (isDark ? '#64748b' : '#94a3b8') 
                  }}
                >
                  <Send size={16} className={input.trim() ? "ml-0.5" : ""} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

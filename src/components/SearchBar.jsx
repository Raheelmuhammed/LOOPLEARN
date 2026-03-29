import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function SearchBar({ value, onChange, placeholder = 'Search lessons…' }) {
  const { isDark } = useApp()
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <motion.div
      animate={{ width: focused ? '100%' : '100%' }}
      className="relative flex items-center"
    >
      <Search
        size={16}
        className="absolute left-4 pointer-events-none"
        style={{ color: focused ? '#a78bfa' : isDark ? '#475569' : '#94a3b8', transition: 'color 0.25s' }}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="w-full pl-10 pr-16 py-3 rounded-2xl text-sm outline-none"
        style={{
          background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)',
          border: focused
            ? '1px solid rgba(167,139,250,0.5)'
            : isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(139,92,246,0.15)',
          color: isDark ? '#f1f5f9' : '#0f172a',
          boxShadow: focused ? '0 0 0 3px rgba(167,139,250,0.12)' : 'none',
          transition: 'all 0.3s',
          backdropFilter: 'blur(12px)',
        }}
      />
      {/* Clear button */}
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            onClick={() => { onChange(''); inputRef.current?.focus() }}
            className="absolute right-10 w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
            style={{ background: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)' }}
          >
            <X size={11} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
          </motion.button>
        )}
      </AnimatePresence>
      {/* Keyboard hint */}
      {!focused && !value && (
        <span
          className="absolute right-4 text-xs font-mono px-1.5 py-0.5 rounded select-none"
          style={{
            background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
            color: isDark ? '#334155' : '#cbd5e1',
            fontSize: '10px',
          }}
        >
          ⌘K
        </span>
      )}
    </motion.div>
  )
}

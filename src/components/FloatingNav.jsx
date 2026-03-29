import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Compass, ArrowLeftRight, PenSquare, User, Menu, X, Moon, Sun, LogOut, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Logo from './Logo'

const NAV_ITEMS = [
  { id: 'home',       label: 'Home',       icon: Home,           path: '/' },
  { id: 'explore',    label: 'Explore',    icon: Compass,        path: '/explore' },
  { id: 'skill-swap', label: 'Skill Swap', icon: ArrowLeftRight, path: '/skill-swap' },
  { id: 'create',     label: 'Create',     icon: PenSquare,      path: '/create' },
  { id: 'profile',    label: 'Profile',    icon: User,           path: '/profile' },
]

export default function FloatingNav() {
  const { isDark, toggleDark, logout, userProfile } = useApp()
  const location = useLocation()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredItem, setHoveredItem] = useState(null)

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Close mobile menu on route change
  useEffect(() => { setIsExpanded(false) }, [location.pathname])

  const activeId = NAV_ITEMS.find(n => n.path === location.pathname)?.id ?? 'home'

  return (
    <>
      <header
        className="sticky top-0 w-full z-50 transition-all duration-300"
        style={{
          background: isScrolled
            ? (isDark ? 'rgba(15, 10, 35, 0.85)' : 'rgba(255, 255, 255, 0.9)')
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled
            ? (isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.05)')
            : '1px solid transparent',
          boxShadow: isScrolled
            ? (isDark ? '0 10px 40px -10px rgba(0,0,0,0.5)' : '0 10px 40px -10px rgba(0,0,0,0.1)')
            : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between" style={{ height: isScrolled ? '70px' : '90px', transition: 'height 0.3s ease' }}>
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 no-underline select-none">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Logo size="sm" isDark={isDark} />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {NAV_ITEMS.map(item => (
                <NavItem 
                  key={item.id} 
                  item={item} 
                  isActive={activeId === item.id} 
                  isHovered={hoveredItem === item.id} 
                  onHover={setHoveredItem} 
                  isDark={isDark} 
                />
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              {/* Points Display */}
              <div 
                className="hidden sm:flex items-center justify-center px-4 py-2 rounded-xl font-bold text-sm border shadow-sm"
                style={{ 
                  background: isDark ? 'rgba(245,158,11,0.1)' : 'rgba(245,158,11,0.15)',
                  color: isDark ? '#fbbf24' : '#d97706',
                  borderColor: isDark ? 'rgba(245,158,11,0.2)' : 'rgba(217,119,6,0.2)'
                }}
              >
                💰 {userProfile?.points ?? 10} pts
              </div>

              {/* Settings */}
              <Link to="/settings" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 30 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl hidden md:flex items-center justify-center transition-colors"
                  style={{
                    background: isDark ? 'rgba(167,139,250,0.1)' : 'rgba(109,40,217,0.05)',
                    border: isDark ? '1px solid rgba(167,139,250,0.2)' : '1px solid rgba(109,40,217,0.15)',
                  }}
                  title="Settings"
                >
                  <Settings size={18} color={isDark ? '#a78bfa' : '#6d28d9'} />
                </motion.button>
              </Link>

              {/* Dark Mode Toggle */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleDark}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm"
                style={{
                  background: isDark ? 'rgba(167,139,250,0.1)' : 'rgba(109,40,217,0.05)',
                  border: isDark ? '1px solid rgba(167,139,250,0.2)' : '1px solid rgba(109,40,217,0.15)',
                }}
                aria-label="Toggle dark mode"
              >
                <AnimatePresence mode="wait">
                  {isDark
                    ? <motion.div key="sun" initial={{ opacity:0, rotate:-90, scale:0.5 }} animate={{ opacity:1, rotate:0, scale:1 }} exit={{ opacity:0, rotate:90, scale:0.5 }} transition={{ duration:0.2 }}><Sun size={18} color="#fbbf24" /></motion.div>
                    : <motion.div key="moon" initial={{ opacity:0, rotate: 90, scale:0.5 }} animate={{ opacity:1, rotate:0, scale:1 }} exit={{ opacity:0, rotate:-90,scale:0.5 }} transition={{ duration:0.2 }}><Moon size={18} color="#6d28d9" /></motion.div>
                  }
                </AnimatePresence>
              </motion.button>

              {/* Logout */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={logout}
                className="w-10 h-10 rounded-xl hidden md:flex items-center justify-center transition-colors shadow-sm"
                style={{
                  background: isDark ? 'rgba(239,68,68,0.1)' : 'rgba(239,68,68,0.05)',
                  border: isDark ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(239,68,68,0.15)',
                }}
                title="Log Out"
              >
                <LogOut size={18} color={isDark ? '#f87171' : '#ef4444'} />
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsExpanded(v => !v)}
                className="w-10 h-10 rounded-xl flex md:hidden items-center justify-center transition-colors shadow-sm"
                style={{
                  background: isDark ? 'rgba(167,139,250,0.1)' : 'rgba(109,40,217,0.05)',
                  border: isDark ? '1px solid rgba(167,139,250,0.2)' : '1px solid rgba(109,40,217,0.15)',
                }}
              >
                <AnimatePresence mode="wait">
                  {isExpanded
                    ? <motion.div key="x" initial={{ opacity:0, rotate:-90 }} animate={{ opacity:1, rotate:0 }} exit={{ opacity:0, rotate:90 }} transition={{ duration:0.2 }}><X size={18} color={isDark?'#a78bfa':'#6d28d9'} /></motion.div>
                    : <motion.div key="menu" initial={{ opacity:0, rotate: 90 }} animate={{ opacity:1, rotate:0 }} exit={{ opacity:0, rotate:-90 }} transition={{ duration:0.2 }}><Menu size={18} color={isDark?'#a78bfa':'#6d28d9'} /></motion.div>
                  }
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t"
              style={{
                background: isDark ? '#0f0a23' : '#ffffff',
                borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
              }}
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link key={item.id} to={item.path} style={{ textDecoration: 'none', display: 'block' }}>
                    <div
                      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors"
                      style={{
                        background: activeId === item.id ? (isDark ? 'rgba(167,139,250,0.15)' : 'rgba(109,40,217,0.08)') : 'transparent',
                        color: activeId === item.id ? (isDark ? '#a78bfa' : '#6d28d9') : (isDark ? '#cbd5e1' : '#334155'),
                      }}
                    >
                      <item.icon size={20} />
                      <span className="font-semibold text-base">{item.label}</span>
                    </div>
                  </Link>
                ))}
                
                {/* Mobile Logout */}
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors mt-2"
                  style={{
                    background: isDark ? 'rgba(239,68,68,0.1)' : 'rgba(239,68,68,0.05)',
                    color: isDark ? '#f87171' : '#ef4444'
                  }}
                >
                  <LogOut size={20} />
                  <span className="font-semibold text-base">Log Out</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

function NavItem({ item, isActive, isHovered, onHover, isDark }) {
  const Icon = item.icon
  return (
    <Link to={item.path} style={{ textDecoration: 'none' }}>
      <motion.div
        onHoverStart={() => onHover(item.id)}
        onHoverEnd={() => onHover(null)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer transition-colors"
        style={{
          background: isActive 
             ? (isDark ? 'rgba(167,139,250,0.15)' : 'rgba(109,40,217,0.08)') 
             : isHovered 
                ? (isDark ? 'rgba(167,139,250,0.08)' : 'rgba(109,40,217,0.05)') 
                : 'transparent',
          color: isActive 
             ? (isDark ? '#a78bfa' : '#6d28d9') 
             : (isDark ? '#94a3b8' : '#64748b'),
        }}
        aria-current={isActive ? 'page' : undefined}
      >
        <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
        <span className="font-semibold text-sm tracking-wide">{item.label}</span>
        
        <AnimatePresence>
          {isActive && (
            <motion.div
              layoutId="activeNavBackground"
              className="absolute inset-0 rounded-xl"
              style={{
                border: isDark ? '1px solid rgba(167,139,250,0.3)' : '1px solid rgba(109,40,217,0.2)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  )
}

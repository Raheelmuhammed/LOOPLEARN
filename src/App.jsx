import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'

import FloatingNav  from './components/FloatingNav'
import ParticleCanvas from './components/ParticleCanvas'
import Chatbot from './components/Chatbot'
import { Loader2 } from 'lucide-react'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import SkillSwapPage from './pages/SkillSwapPage'
import CreatePage from './pages/CreatePage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import SettingsPage from './pages/SettingsPage'
import LessonPage from './pages/LessonPage'

function AppContent() {
  const { isDark, userProfile, isLoading } = useApp()

  // Apply dark/light class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark',  isDark)
    document.documentElement.classList.toggle('light', !isDark)
    document.body.style.background = isDark ? 'rgb(10,10,20)' : 'rgb(248,250,252)'
  }, [isDark])

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse at 20% 30%, rgba(124,58,237,0.12) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(59,130,246,0.1) 0%, transparent 55%), rgb(10,10,20)'
          : 'radial-gradient(ellipse at 20% 30%, rgba(124,58,237,0.07) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(59,130,246,0.06) 0%, transparent 55%), rgb(248,250,252)',
        transition: 'background 0.5s ease',
      }}
    >
      {/* Ambient glow blobs */}
      <div aria-hidden className="fixed top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '8%', left: '15%', width: 380, height: 380, borderRadius: '50%', background: isDark ? 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 65%)' : 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)', filter: 'blur(40px)', animation: 'blobFloat 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '12%', right: '12%', width: 320, height: 320, borderRadius: '50%', background: isDark ? 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 65%)' : 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 65%)', filter: 'blur(40px)', animation: 'blobFloat 10s ease-in-out infinite reverse' }} />
      </div>

      {/* Particle system */}
      <ParticleCanvas isDark={isDark} />

      {isLoading ? (
        <div className="relative z-10 min-h-screen flex flex-col gap-4 items-center justify-center">
          <Loader2 size={48} className="animate-spin text-violet-500" />
          <p className="font-bold text-sm tracking-widest uppercase opacity-50" style={{ color: isDark ? '#fff' : '#000' }}>Starting Backend...</p>
        </div>
      ) : userProfile ? (
        <BrowserRouter>
          {/* Floating navbar */}
          <FloatingNav />

          {/* Page content */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/skill-swap" element={<SkillSwapPage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          
          <Chatbot />
        </BrowserRouter>
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      )}

      {/* Blob keyframe */}
      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(20px, -25px) scale(1.05); }
          66%       { transform: translate(-15px, 15px) scale(0.97); }
        }
      `}</style>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

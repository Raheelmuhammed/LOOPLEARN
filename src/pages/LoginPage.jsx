import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { Mail, Lock, LogIn, ArrowRight, AlertCircle } from 'lucide-react'
import Logo from '../components/Logo'

export default function LoginPage() {
  const { isDark, login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    // Basic Validation before submitting
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Both fields are required.')
      return
    }
    if (!email.includes('@') || !email.includes('.')) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    setIsLoading(true)
    try {
      // Simulate network request and backend check
      await login(email, password)
      // On success, AppContext updates userProfile and App.jsx handles the redirect
    } catch (err) {
      setErrorMsg(err.message || 'Incorrect email or password.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex text-center items-center justify-center p-4 relative z-10 w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
        className="w-full max-w-md"
      >
        <div
          className="rounded-3xl p-8 relative overflow-hidden"
          style={{
            background: isDark ? 'rgba(15,10,35,0.7)' : 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(20px)',
            border: isDark ? '1px solid rgba(167,139,250,0.2)' : '1px solid rgba(109,40,217,0.1)',
            boxShadow: isDark 
              ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(139,92,246,0.15)' 
              : '0 25px 50px -12px rgba(109, 40, 217, 0.15), 0 0 40px rgba(59,130,246,0.1)',
          }}
        >
          {/* Decorative Elements */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500 rounded-full blur-[60px] opacity-30 pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500 rounded-full blur-[60px] opacity-30 pointer-events-none" />

          {/* Logo & Name */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center mb-6"
          >
            <Logo size="xl" isDark={isDark} />
          </motion.div>

          {/* Form Description */}
          <motion.p 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm mb-6"
            style={{ color: isDark ? '#94a3b8' : '#64748b' }}
          >
            Log in to access your skills dashboard. <br/>
            <span className="text-xs opacity-75">(Try: u1@looplearn.com / password123)</span>
          </motion.p>

          {/* Error Message */}
          <AnimatePresence>
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                className="mb-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm py-2.5 px-3 rounded-lg flex items-start gap-2 text-left"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10 text-left">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <label 
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: isDark ? '#cbd5e1' : '#475569' }}
              >
                Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail size={18} className="text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errorMsg) setErrorMsg('')
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all duration-300"
                  placeholder="name@example.com"
                  style={{
                    background: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.8)',
                    border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.1)',
                    color: isDark ? '#fff' : '#000',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={(e) => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <label 
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: isDark ? '#cbd5e1' : '#475569' }}
              >
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errorMsg) setErrorMsg('')
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all duration-300"
                  placeholder="••••••••"
                  style={{
                    background: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.8)',
                    border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.1)',
                    color: isDark ? '#fff' : '#000',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={(e) => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 15px 25px -5px rgba(139, 92, 246, 0.5)' }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 text-white relative overflow-hidden group transition-shadow"
                style={{
                  background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
                  boxShadow: '0 10px 20px -5px rgba(139, 92, 246, 0.4)',
                }}
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative flex items-center gap-2">
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      Sign In <ArrowRight size={18} />
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>
          </form>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-sm flex flex-col items-center gap-2"
          >
            <a href="#" className="font-medium hover:underline transition-colors" style={{ color: '#8b5cf6' }}>
              Forgot password?
            </a>
            <div className="text-gray-500 dark:text-gray-400 mt-2">
              Don't have an account?{' '}
              <a href="#" className="font-bold hover:underline transition-colors" style={{ color: '#60a5fa' }}>
                Sign up
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

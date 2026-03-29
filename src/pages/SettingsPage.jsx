import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Lock, Bell, Wallet, Shield, HelpCircle, FileText,
  ArrowUpRight, Zap, ArrowDownLeft, Check,
  CreditCard, Smartphone, Building, Loader2, X
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const TABS = [
  { id: 'account',       icon: User,        label: 'Account' },
  { id: 'wallet',        icon: Wallet,      label: 'Wallet & Points' },
  { id: 'privacy',       icon: Lock,        label: 'Privacy' },
  { id: 'notifications', icon: Bell,        label: 'Notifications' },
  { id: 'security',      icon: Shield,      label: 'Security' },
  { id: 'help',          icon: HelpCircle,  label: 'Help & Support' },
  { id: 'terms',         icon: FileText,    label: 'Terms & Conditions' },
]

const GENDER_OPTIONS = ['Prefer not to say', 'Male', 'Female', 'Non-binary', 'Other']

function Field({ label, children, isDark }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

const inputStyle = (isDark) => ({
  background: isDark ? '#13101f' : '#f8fafc',
  color: isDark ? '#f8fafc' : '#0f172a',
  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
})

export default function SettingsPage() {
  const { isDark, userProfile, updateProfile, addPoints, logout } = useApp()
  const [activeTab, setActiveTab] = useState('account')
  const [saved, setSaved] = useState(false)

  // ── Account form state ──────────────────────────────
  const [name,    setName]    = useState(userProfile?.name    || '')
  const [bio,     setBio]     = useState(userProfile?.bio     || '')
  const [avatar,  setAvatar]  = useState(userProfile?.avatar  || '👤')
  const [gender,  setGender]  = useState(userProfile?.gender  || 'Prefer not to say')
  const [phone,   setPhone]   = useState(userProfile?.phone   || '')
  const [address, setAddress] = useState(userProfile?.address || '')
  const email = `${userProfile?.id}@looplearn.com`

  // ── Payment Modal State ──────────────────────────────
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [paymentStep, setPaymentStep] = useState('method') // 'method', 'processing', 'success'

  const handleBuyPoints = () => {
    setPaymentStep('method')
    setShowPaymentModal(true)
  }

  const processPayment = () => {
    setPaymentStep('processing')
    setTimeout(() => {
      addPoints(50, 'Purchased 50 points (Mock Payment)')
      setPaymentStep('success')
    }, 1500)
  }

  const [privacy, setPrivacy] = useState({ publicProfile: true,  showPoints: true,  showActivity: false })
  const [notifs,  setNotifs]  = useState({ emailAlerts: true, pointUpdates: true, newSkills: false })

  const handleSaveAccount = (e) => {
    e.preventDefault()
    updateProfile({ name, bio, avatar, gender, phone, address })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const renderContent = () => {
    switch (activeTab) {

      // ── ACCOUNT ─────────────────────────────────────
      case 'account':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-1" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Account Settings</h2>
              <p className="text-sm mb-8" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                Manage your personal information, contact details, and public profile.
              </p>
            </div>

            <form onSubmit={handleSaveAccount} className="space-y-5 max-w-lg">

              {/* Avatar picker */}
              <Field label="Profile Emoji" isDark={isDark}>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-lg flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
                    {avatar}
                  </div>
                  <input
                    type="text" value={avatar} onChange={e => setAvatar(e.target.value)} maxLength={2}
                    className="w-20 px-3 py-3 rounded-xl outline-none border transition-colors text-center text-2xl font-bold"
                    style={inputStyle(isDark)}
                    onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                    onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                  />
                  <p className="text-xs" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Paste any emoji</p>
                </div>
              </Field>

              {/* Name */}
              <Field label="Display Name" isDark={isDark}>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl outline-none border transition-colors"
                  style={inputStyle(isDark)}
                  onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                />
              </Field>

              {/* Email (read-only) */}
              <Field label="Account Email" isDark={isDark}>
                <input type="email" value={email} disabled
                  className="w-full px-4 py-3 rounded-xl outline-none border opacity-50 cursor-not-allowed"
                  style={inputStyle(isDark)}
                />
              </Field>

              {/* Gender */}
              <Field label="Gender" isDark={isDark}>
                <select value={gender} onChange={e => setGender(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl outline-none border transition-colors appearance-none cursor-pointer"
                  style={{
                    ...inputStyle(isDark),
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${isDark ? '%2394a3b8' : '%2364748b'}' stroke-width='2'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    backgroundSize: '1em',
                  }}
                  onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                >
                  {GENDER_OPTIONS.map(g => <option key={g} value={g} className={isDark ? 'bg-slate-900' : 'bg-white'}>{g}</option>)}
                </select>
              </Field>

              {/* Phone */}
              <Field label="Phone Number" isDark={isDark}>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl outline-none border transition-colors"
                  style={inputStyle(isDark)}
                  onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                />
              </Field>

              {/* Address */}
              <Field label="Address" isDark={isDark}>
                <textarea rows={2} value={address} onChange={e => setAddress(e.target.value)}
                  placeholder="Street, City, State / Province, Country"
                  className="w-full px-4 py-3 rounded-xl outline-none border transition-colors resize-none"
                  style={inputStyle(isDark)}
                  onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                />
              </Field>

              {/* Bio */}
              <Field label="Bio" isDark={isDark}>
                <textarea rows={3} value={bio} onChange={e => setBio(e.target.value)}
                  placeholder="Tell others about yourself..."
                  className="w-full px-4 py-3 rounded-xl outline-none border transition-colors resize-none"
                  style={inputStyle(isDark)}
                  onFocus={e => e.target.style.borderColor = '#8b5cf6'}
                  onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                />
              </Field>

              {/* Save button */}
              <div className="pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3 rounded-xl font-bold text-white shadow-md w-full sm:w-auto cursor-pointer flex items-center gap-2 justify-center"
                  style={{
                    background: saved ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#8b5cf6,#3b82f6)',
                    boxShadow: saved ? '0 4px 14px rgba(16,185,129,0.35)' : '0 4px 14px rgba(139,92,246,0.35)',
                    transition: 'background 0.4s, box-shadow 0.4s',
                  }}
                >
                  {saved ? <><Check size={16} /> Saved!</> : 'Save Changes'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        )

      // ── WALLET ──────────────────────────────────────
      case 'wallet':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-1" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Wallet & Points</h2>
              <p className="text-sm mb-8" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Track your points balance and recent transactions.</p>
            </div>

            {/* Balance card */}
            <div className="p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg,#1e1b4b,#312e81)', color: '#fff' }}>
              <Zap className="absolute -top-10 -right-10 w-48 h-48 opacity-10 text-amber-500" />
              <div>
                <p className="font-semibold text-indigo-200 uppercase tracking-widest text-xs mb-2">Available Balance</p>
                <div className="text-6xl font-black text-amber-400">
                  {userProfile?.points || 0} <span className="text-2xl text-indigo-200 font-bold">pts</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 w-full sm:w-auto relative z-10">
                <button onClick={handleBuyPoints}
                  className="px-6 py-3 rounded-xl font-bold bg-amber-500 text-amber-950 hover:bg-amber-400 transition-colors w-full cursor-pointer">
                  Buy 50 Points
                </button>
                <button onClick={() => addPoints(10, 'Completed daily check-in')}
                  className="px-6 py-3 rounded-xl font-bold bg-white/10 text-white hover:bg-white/20 transition-colors w-full cursor-pointer">
                  Daily Check-in (+10)
                </button>
              </div>
            </div>

            {/* Transaction history */}
            <h3 className="text-lg font-bold mt-6 mb-4 border-b pb-2" style={{ color: isDark ? '#f1f5f9' : '#0f172a', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}>
              Recent Transactions
            </h3>
            <div className="space-y-3">
              {(userProfile?.pointHistory || []).slice(0, 12).map((tx, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-2xl"
                  style={{ background: isDark ? '#1a1426' : '#ffffff', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ background: tx.type === 'earn' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', color: tx.type === 'earn' ? '#10b981' : '#ef4444' }}>
                      {tx.type === 'earn' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    <div>
                      <p className="font-bold text-sm" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>{tx.action}</p>
                      <p className="text-xs" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{new Date(tx.id).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className="font-black font-mono" style={{ color: tx.type === 'earn' ? '#10b981' : '#ef4444' }}>
                    {tx.type === 'earn' ? '+' : '−'}{tx.amount}
                  </span>
                </div>
              ))}
              {(!userProfile?.pointHistory || userProfile.pointHistory.length === 0) && (
                <p className="text-sm text-center py-6" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>No transactions yet.</p>
              )}
            </div>
          </motion.div>
        )

      // ── PRIVACY / NOTIFICATIONS (toggles) ───────────
      case 'privacy':
      case 'notifications': {
        const isPrivacy = activeTab === 'privacy'
        const config    = isPrivacy ? privacy : notifs
        const setConfig = isPrivacy ? setPrivacy : setNotifs
        const labels = isPrivacy
          ? { publicProfile: 'Public Profile', showPoints: 'Show Point Balance', showActivity: 'Show Activity Feed' }
          : { emailAlerts: 'Email Alerts', pointUpdates: 'Point Update Notifications', newSkills: 'New Skills in My Categories' }

        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-1 capitalize" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{activeTab} Settings</h2>
              <p className="text-sm mb-8" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Configure your preferences.</p>
            </div>
            <div className="space-y-4 max-w-xl">
              {Object.keys(config).map(key => (
                <div key={key} className="flex items-center justify-between p-5 rounded-2xl"
                  style={{ background: isDark ? '#1a1426' : '#ffffff', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}>
                  <div>
                    <h4 className="font-bold text-sm mb-1" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{labels[key]}</h4>
                    <p className="text-xs" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>Enable or disable this setting.</p>
                  </div>
                  <button
                    onClick={() => setConfig({ ...config, [key]: !config[key] })}
                    className="w-12 h-6 rounded-full p-1 transition-colors cursor-pointer flex items-center shrink-0"
                    style={{
                      background: config[key] ? '#10b981' : (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.2)'),
                      justifyContent: config[key] ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <motion.div layout className="bg-white w-4 h-4 rounded-full shadow-sm" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )
      }

      // ── SECURITY ─────────────────────────────────────
      case 'security':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h2 className="text-2xl font-bold mb-8" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Security</h2>
            <div className="space-y-4 max-w-xl">
              <button className="w-full flex justify-between items-center p-5 rounded-2xl text-left transition-colors cursor-pointer"
                style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)', border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.07)', color: isDark ? '#f1f5f9' : '#0f172a' }}>
                <span className="font-bold">Change Password</span>
                <ArrowUpRight size={16} className="opacity-50" />
              </button>
              <button className="w-full flex justify-between items-center p-5 rounded-2xl text-left transition-colors cursor-pointer"
                style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}
                onClick={() => { logout() }}>
                <span className="font-bold">Log Out</span>
                <ArrowUpRight size={16} className="opacity-50" />
              </button>
            </div>
          </motion.div>
        )

      // ── HELP ─────────────────────────────────────────
      case 'help':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-xl">
            <h2 className="text-2xl font-bold mb-2" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Help & Support</h2>
            <p className="text-sm mb-6" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Got questions? We're here to help.</p>
            {[
              { q: 'How do points work?', a: 'You spend 5 points to unlock any lesson. You earn points by publishing lessons (+10), posting swaps (+5), and receiving likes (+1 for creator).' },
              { q: 'How do I earn badges?', a: 'Badges are awarded automatically when you hit milestones — first lesson, 3-day streak, first swap, creating 3+ lessons, and more.' },
              { q: 'Can I re-watch lessons?', a: 'Yes! Once you unlock a lesson, it\'s yours forever. Re-watching is always free.' },
              { q: 'What is a Skill Swap?', a: 'A skill swap lets you trade what you know for what you want to learn — no money involved, just knowledge exchange between users.' },
            ].map(item => (
              <div key={item.q} className="p-5 rounded-2xl" style={{ background: isDark ? '#1a1426' : '#ffffff', border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' }}>
                <p className="font-bold text-sm mb-2" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>{item.q}</p>
                <p className="text-sm leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>{item.a}</p>
              </div>
            ))}
          </motion.div>
        )

      // ── TERMS ─────────────────────────────────────────
      case 'terms':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 max-w-xl">
            <h2 className="text-2xl font-bold mb-2" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Terms & Conditions</h2>
            <p className="text-sm leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              By using LoopLearn, you agree to share knowledge respectfully, not misuse the points economy, and treat other learners with kindness. This is a demo MVP — no real financial transactions occur.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              Content uploaded remains owned by the creator. LoopLearn reserves the right to remove content that violates community guidelines.
            </p>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-6xl mx-auto min-h-screen">
      <h1 className="text-3xl font-black mb-8" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Settings</h1>

      <div className="flex flex-col gap-10">
        {/* Tab bar */}
        <div className="flex overflow-x-auto gap-3 pb-3 no-scrollbar border-b" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}>
          {TABS.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm whitespace-nowrap transition-all cursor-pointer relative"
                style={{
                  background: isActive ? (isDark ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.08)') : 'transparent',
                  color:      isActive ? (isDark ? '#a78bfa' : '#6d28d9')   : (isDark ? '#94a3b8' : '#64748b'),
                  border:     isActive ? (isDark ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(139,92,246,0.2)') : '1px solid transparent',
                }}
              >
                <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content panel */}
        <div className="w-full max-w-3xl">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </div>

      {/* ── PAYMENT MODAL ── */}
      <AnimatePresence>
        {showPaymentModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => paymentStep !== 'processing' && setShowPaymentModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative"
              style={{
                background: isDark ? '#0f172a' : '#ffffff',
                border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'
              }}
            >
              {paymentStep === 'method' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-black text-xl" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Add 50 Points</h3>
                    <button onClick={() => setShowPaymentModal(false)} className="p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors">
                      <X size={20} style={{ color: isDark ? '#94a3b8' : '#64748b' }} />
                    </button>
                  </div>
                  
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-[20px] p-5 flex items-center gap-4 mb-8">
                    <div className="bg-amber-500 shadow-lg text-amber-950 p-3 rounded-xl">
                      <Zap size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-amber-500 mb-1">Total Amount</p>
                      <p className="text-3xl font-black" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>$4.99</p>
                    </div>
                  </div>

                  <p className="text-xs font-bold mb-3 uppercase tracking-wider pl-1" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Select Payment Method</p>
                  <div className="flex flex-col gap-3">
                    <button onClick={processPayment} className="flex items-center gap-4 p-4 rounded-xl text-left transition-all cursor-pointer group hover:bg-blue-500/5 hover:border-blue-500/30" style={{ background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}>
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform"><Smartphone size={20} /></div>
                      <div className="flex-1 font-bold" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>UPI App / QR</div>
                    </button>
                    <button onClick={processPayment} className="flex items-center gap-4 p-4 rounded-xl text-left transition-all cursor-pointer group hover:bg-blue-500/5 hover:border-blue-500/30" style={{ background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}>
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform"><CreditCard size={20} /></div>
                      <div className="flex-1 font-bold" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>Credit / Debit Card</div>
                    </button>
                    <button onClick={processPayment} className="flex items-center gap-4 p-4 rounded-xl text-left transition-all cursor-pointer group hover:bg-blue-500/5 hover:border-blue-500/30" style={{ background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}>
                      <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500 group-hover:scale-110 transition-transform"><Building size={20} /></div>
                      <div className="flex-1 font-bold" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>Net Banking</div>
                    </button>
                  </div>
                </div>
              )}

              {paymentStep === 'processing' && (
                <div className="p-12 flex flex-col items-center justify-center gap-5 text-center">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-blue-500">
                    <Loader2 size={48} />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold mt-2" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>Processing Payment...</h3>
                    <p className="text-sm mt-1" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>Please don't close this window.</p>
                  </div>
                </div>
              )}

              {paymentStep === 'success' && (
                <div className="p-10 flex flex-col items-center justify-center gap-4 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, 10, -10, 0] }} transition={{ type: 'spring', delay: 0.1 }} className="bg-emerald-500 text-white p-5 rounded-full mb-1 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                    <Check size={48} strokeWidth={3} />
                  </motion.div>
                  <h3 className="text-2xl font-black text-emerald-500">Payment Successful!</h3>
                  <p className="text-sm font-medium mb-4" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>50 points have been securely added to your wallet.</p>
                  <button onClick={() => setShowPaymentModal(false)} className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all w-full cursor-pointer shadow-lg hover:shadow-emerald-500/25">
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function StepIndicator({ steps, currentStep }) {
  const { isDark } = useApp()
  return (
    <div className="flex items-center gap-0 w-full max-w-md mx-auto mb-10">
      {steps.map((step, i) => {
        const done    = i < currentStep
        const active  = i === currentStep
        const future  = i > currentStep

        return (
          <div key={step} className="flex items-center flex-1">
            {/* Circle */}
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={active ? {
                  boxShadow: ['0 0 0 0 rgba(167,139,250,0)', '0 0 0 6px rgba(167,139,250,0.2)', '0 0 0 0 rgba(167,139,250,0)'],
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                style={{
                  background: done
                    ? 'linear-gradient(135deg,#7c3aed,#3b82f6)'
                    : active
                      ? 'rgba(167,139,250,0.2)'
                      : isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
                  border: done
                    ? 'none'
                    : active
                      ? '2px solid #a78bfa'
                      : isDark ? '2px solid rgba(255,255,255,0.1)' : '2px solid rgba(0,0,0,0.1)',
                  color: done
                    ? '#fff'
                    : active
                      ? '#a78bfa'
                      : isDark ? '#475569' : '#94a3b8',
                }}
              >
                {done ? <Check size={16} /> : i + 1}
              </motion.div>
              <span
                className="text-xs font-medium whitespace-nowrap"
                style={{
                  color: active ? '#a78bfa' : done ? (isDark ? '#94a3b8' : '#64748b') : (isDark ? '#334155' : '#cbd5e1'),
                }}
              >
                {step}
              </span>
            </div>
            {/* Connector */}
            {i < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 rounded-full overflow-hidden mb-5"
                style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: done ? '100%' : '0%' }}
                  transition={{ duration: 0.4, ease: [0.4,0,0.2,1] }}
                  style={{ background: 'linear-gradient(90deg,#7c3aed,#3b82f6)' }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

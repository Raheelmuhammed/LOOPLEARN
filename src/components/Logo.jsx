import { motion } from 'framer-motion'

export default function Logo({ size = "md", isDark = true }) {
  // Configured sizing intervals based on where the logo is placed
  const sizes = {
    sm: { svg: 32, text: 'text-xl' },
    md: { svg: 42, text: 'text-2xl' },
    lg: { svg: 56, text: 'text-4xl' },
    xl: { svg: 80, text: 'text-6xl' }
  }
  
  const dim = sizes[size] || sizes.md

  return (
    <div className="flex items-center gap-2 select-none group cursor-pointer" style={{ textDecoration: 'none' }}>
      
      {/* Dynamic Animated Infinity Loop Icon */}
      <div className="relative flex items-center justify-center">
        {/* Glow Drop-Shadow (Behind SVG) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 via-pink-500 to-orange-500 blur-xl opacity-20 group-hover:opacity-50 transition-all duration-300 rounded-full" />
        
        <svg 
          width={dim.svg} 
          height={dim.svg * 0.5} 
          viewBox="0 0 100 50" 
          className="relative z-10 transition-transform duration-300 group-hover:scale-105"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* The Blue -> Purple -> Pink -> Orange Gradient */}
            <linearGradient id="loop-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />   {/* Blue-500 */}
              <stop offset="33%" stopColor="#8b5cf6" />  {/* Violet-500 */}
              <stop offset="66%" stopColor="#ec4899" />  {/* Pink-500 */}
              <stop offset="100%" stopColor="#f97316" /> {/* Orange-500 */}
            </linearGradient>
          </defs>

          {/* Infinity Path Base (Faint Track) */}
          <path
            d="M 50 25 C 35 45, 10 45, 10 25 C 10 5, 35 5, 50 25 C 65 45, 90 45, 90 25 C 90 5, 65 5, 50 25 Z"
            fill="none"
            stroke={isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Animated Flow 1 */}
          <motion.path
            d="M 50 25 C 35 45, 10 45, 10 25 C 10 5, 35 5, 50 25 C 65 45, 90 45, 90 25 C 90 5, 65 5, 50 25 Z"
            fill="none"
            stroke="url(#loop-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.25, pathOffset: 0 }}
            animate={{ pathOffset: 1 }}
            transition={{ duration: 2.5, ease: "linear", repeat: Infinity }}
          />

          {/* Animated Flow 2 */}
          <motion.path
            d="M 50 25 C 35 45, 10 45, 10 25 C 10 5, 35 5, 50 25 C 65 45, 90 45, 90 25 C 90 5, 65 5, 50 25 Z"
            fill="none"
            stroke="url(#loop-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.25, pathOffset: 0.5 }}
            animate={{ pathOffset: 1.5 }}
            transition={{ duration: 2.5, ease: "linear", repeat: Infinity }}
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <span 
        className={`font-black tracking-tight ${dim.text}`}
        style={{
          background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899, #f97316)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginLeft: '-4px'
        }}
      >
        LoopLearn
      </span>
    </div>
  )
}

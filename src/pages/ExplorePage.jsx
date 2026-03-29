import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Filter } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/mockData'
import SearchBar from '../components/SearchBar'
import LessonCard from '../components/LessonCard'
import EmptyState from '../components/EmptyState'

export default function ExplorePage() {
  const { isDark, allLessons } = useApp()
  const location = useLocation()
  
  // Try to parse category from URL query params (e.g., from Home page category click)
  const queryParams = new URLSearchParams(location.search)
  const defaultCategory = queryParams.get('category') || 'All'

  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState(defaultCategory)
  const [sortBy, setSortBy] = useState('popular') // popular, newest, shortest

  const filteredLessons = useMemo(() => {
    let result = allLessons

    // Category filter
    if (activeTab !== 'All') {
      result = result.filter(l => l.category === activeTab)
    }

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(l => 
        l.title.toLowerCase().includes(q) || 
        l.description.toLowerCase().includes(q) ||
        l.tags?.some(t => t.toLowerCase().includes(q))
      )
    }

    // Sort
    result = [...result] // copy before sort
    if (sortBy === 'popular') {
      result.sort((a, b) => b.enrollCount - a.enrollCount)
    } else if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } else if (sortBy === 'shortest') {
      result.sort((a, b) => a.duration - b.duration)
    }

    return result
  }, [allLessons, search, activeTab, sortBy])

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-6xl mx-auto min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-black mb-4" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
          Explore Skills
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
          Browse hundreds of bite-sized courses across diverse categories. Learn at your own pace.
        </p>
      </motion.div>

      {/* Controls Bar */}
      <motion.div
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.1 }}
         className="mb-8"
      >
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="Search topics, skills, or tags... (⌘K)" />
          </div>
          <div className="flex shrink-0 gap-2">
            <select
               value={sortBy}
               onChange={(e) => setSortBy(e.target.value)}
               className="px-4 py-3 rounded-2xl outline-none cursor-pointer text-sm font-semibold appearance-none pr-10 relative"
               style={{
                 background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)',
                 border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(139,92,246,0.15)',
                 color: isDark ? '#e2e8f0' : '#1e293b',
                 backdropFilter: 'blur(12px)',
                 backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${isDark ? '%2394a3b8' : '%2364748b'}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                 backgroundRepeat: 'no-repeat',
                 backgroundPosition: 'right 1rem center',
                 backgroundSize: '1em'
               }}
            >
              <option value="popular">🔥 Most Popular</option>
              <option value="newest">✨ Newest</option>
              <option value="shortest">⏱️ Shortest</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(cat)}
              className="px-5 py-2 rounded-full font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
              style={{
                background: activeTab === cat 
                   ? (isDark ? 'rgba(167,139,250,0.2)' : 'rgba(109,40,217,0.1)') 
                   : 'transparent',
                border: activeTab === cat
                   ? (isDark ? '1px solid rgba(167,139,250,0.4)' : '1px solid rgba(109,40,217,0.3)')
                   : (isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'),
                color: activeTab === cat
                   ? (isDark ? '#a78bfa' : '#6d28d9')
                   : (isDark ? '#94a3b8' : '#64748b'),
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="popLayout">
        {filteredLessons.length > 0 ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredLessons.map((lesson, i) => (
              <LessonCard key={lesson.id} lesson={lesson} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <EmptyState 
              icon="🔭" 
              title="No lessons found" 
              desc={`We couldn't find any lessons matching "${search}" in ${activeTab}.`}
              action={() => { setSearch(''); setActiveTab('All') }}
              actionLabel="Clear Filters"
            />
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  )
}

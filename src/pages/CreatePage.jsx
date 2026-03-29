import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/mockData'
import StepIndicator from '../components/StepIndicator'
import LessonCard from '../components/LessonCard'

const STEPS = ['Details', 'Content', 'Publish']

// Default placeholder image for lessons that don't have one
const DEFAULT_IMAGES = {
  Code:        'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
  Design:      'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&q=80',
  Music:       'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
  Language:    'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
  Photography: 'https://images.unsplash.com/photo-1452780212461-a81991a674d1?w=800&q=80',
  Lifestyle:   'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
}

const INIT_DRAFT = {
  title: '',
  category: 'Code',
  format: 'Video',
  difficulty: 'Beginner',
  duration: 30,
  description: '',
  emoji: '📝',
  image: '',
  sections: ['Introduction'],
}

export default function CreatePage() {
  const { isDark, publishLesson, lessonDraft, setLessonDraft, currentUserId, addPoints } = useApp()
  
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(INIT_DRAFT)

  // Load from ctx
  useEffect(() => {
    if (lessonDraft) setDraft(lessonDraft)
  }, [lessonDraft])

  // Save to ctx on change (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLessonDraft(draft)
    }, 1000)
    return () => clearTimeout(timer)
  }, [draft, setLessonDraft])

  const handleNext = () => setStep(s => Math.min(STEPS.length - 1, s + 1))
  const handlePrev = () => setStep(s => Math.max(0, s - 1))

  const handlePublish = () => {
    const resolvedImage = draft.image?.trim() || DEFAULT_IMAGES[draft.category] || DEFAULT_IMAGES.Code
    publishLesson({
      ...draft,
      image: resolvedImage,
      xp: draft.duration * 3,
      tags: [draft.category, draft.difficulty],
    })
    addPoints(10, 'Uploaded a new skill')
    setDraft(INIT_DRAFT)
    setStep(0)
    alert('🚀 Lesson published successfully! +10 Points Earned.')
  }

  // The lesson as it will appear in the card preview
  const previewLesson = {
    ...draft,
    id: 'preview',
    authorId: currentUserId,
    enrollCount: 0,
    rating: 0,
    xp: draft.duration * 3,
    image: draft.image?.trim() || DEFAULT_IMAGES[draft.category] || DEFAULT_IMAGES.Code,
  }

  return (
    <main className="relative z-10 pt-12 pb-24 px-6 max-w-4xl mx-auto min-h-screen flex flex-col">
       
       <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-3" style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>
            Create a Micro-Lesson
          </h1>
          <p className="text-sm" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            Share your expertise. Earn badges. Build your portfolio.
          </p>
       </div>

       <StepIndicator steps={STEPS} currentStep={step} />

       <div className="flex-1">
         <AnimatePresence mode="wait">
            {/* STEP 1: Details */}
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl"
              >
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="md:col-span-2">
                     <label className="block text-xs font-bold mb-2 uppercase text-purple-400">Lesson Title</label>
                     <input 
                        type="text" value={draft.title} onChange={e => setDraft({...draft, title: e.target.value})}
                        placeholder="e.g. Flexbox for absolute beginners"
                        className="w-full px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200 focus:border-purple-500 transition-colors"
                     />
                   </div>
                   
                   <div>
                     <label className="block text-xs font-bold mb-2 uppercase text-blue-400">Category</label>
                     <select 
                        value={draft.category} onChange={e => setDraft({...draft, category: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200 appearance-none"
                     >
                       {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                     </select>
                   </div>
                   
                   <div>
                     <label className="block text-xs font-bold mb-2 uppercase text-fuchsia-400">Format</label>
                     <select 
                        value={draft.format} onChange={e => setDraft({...draft, format: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200 appearance-none"
                     >
                       <option className="bg-slate-900">Video</option>
                       <option className="bg-slate-900">Image</option>
                       <option className="bg-slate-900">Text</option>
                     </select>
                   </div>

                   <div>
                     <label className="block text-xs font-bold mb-2 uppercase text-emerald-400">Difficulty</label>
                     <select 
                        value={draft.difficulty} onChange={e => setDraft({...draft, difficulty: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200 appearance-none"
                     >
                       <option className="bg-slate-900">Beginner</option>
                       <option className="bg-slate-900">Intermediate</option>
                       <option className="bg-slate-900">Advanced</option>
                     </select>
                   </div>
                   
                   <div className="md:col-span-2">
                     <label className="block text-xs font-bold mb-2 uppercase text-amber-400 flex justify-between">
                       <span>Duration (Minutes)</span>
                       <span>{draft.duration}m → {draft.duration * 3} XP</span>
                     </label>
                     <input 
                        type="range" min="5" max="120" step="5"
                        value={draft.duration} onChange={e => setDraft({...draft, duration: parseInt(e.target.value)})}
                        className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                     />
                   </div>

                   <div className="md:col-span-2">
                     <label className="block text-xs font-bold mb-2 uppercase text-pink-400">Short Description</label>
                     <textarea 
                        value={draft.description} onChange={e => setDraft({...draft, description: e.target.value})}
                        placeholder="What will learners achieve? (min 20 chars)"
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200 focus:border-pink-500 transition-colors resize-none"
                     />
                   </div>

                   <div className="md:col-span-2">
                     <label className="block text-xs font-bold mb-2 uppercase text-cyan-400 flex justify-between items-center">
                       <span>Cover Image URL</span>
                       <span className="normal-case text-slate-400 font-normal text-xs">Paste any image link (or leave blank for auto)</span>
                     </label>
                     <input 
                        type="url"
                        value={draft.image} onChange={e => setDraft({...draft, image: e.target.value})}
                        placeholder={`Default: ${DEFAULT_IMAGES[draft.category]?.slice(0, 50)}...`}
                        className="w-full px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200 focus:border-cyan-500 transition-colors"
                     />
                     <div className="mt-3 h-32 rounded-xl overflow-hidden border border-white/10 relative">
                       <img 
                         src={draft.image?.trim() || DEFAULT_IMAGES[draft.category]} 
                         alt="cover preview" 
                         className="w-full h-full object-cover" 
                         onError={e => { e.target.src = DEFAULT_IMAGES[draft.category] }}
                       />
                       <div className="absolute inset-0 flex items-end justify-end p-2 pointer-events-none">
                         <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-black/60 text-white/60">Cover Preview</span>
                       </div>
                     </div>
                   </div>
                 </div>
              </motion.div>
            )}

            {/* STEP 2: Content */}
            {step === 1 && (
               <motion.div
                 key="step1"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="space-y-6 bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl"
               >
                  <div>
                     <div className="flex items-center justify-between mb-2">
                       <label className="block text-xs font-bold uppercase text-purple-400">Lesson Sections</label>
                       <span className="text-xs text-slate-400">{draft.sections.length} / 5</span>
                     </div>
                     <p className="text-xs text-slate-400 mb-4">Break your lesson into bite-sized chunks. Each section becomes a milestone.</p>
                     
                     <div className="space-y-3 mb-4">
                       {draft.sections.map((sec, i) => (
                         <div key={i} className="flex gap-2 items-center">
                           <div className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 text-xs font-bold flex items-center justify-center shrink-0">
                             {i + 1}
                           </div>
                           <input 
                              type="text" value={sec}
                              onChange={e => {
                                const newSecs = [...draft.sections]
                                newSecs[i] = e.target.value
                                setDraft({...draft, sections: newSecs})
                              }}
                              className="flex-1 px-4 py-3 rounded-xl outline-none bg-white/10 border border-white/20 text-slate-200"
                              placeholder={`Section ${i+1} Title`}
                           />
                           {draft.sections.length > 1 && (
                             <button 
                               onClick={() => {
                                  const newSecs = draft.sections.filter((_, idx) => idx !== i)
                                  setDraft({...draft, sections: newSecs})
                               }}
                               className="px-4 py-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors text-sm"
                             >✕</button>
                           )}
                         </div>
                       ))}
                     </div>
                     
                     {draft.sections.length < 5 && (
                       <button 
                         onClick={() => setDraft({...draft, sections: [...draft.sections, '']})}
                         className="w-full py-3 border border-dashed border-white/30 rounded-xl text-sm font-semibold text-slate-300 hover:bg-white/5 transition-colors"
                       >
                         + Add Section
                       </button>
                     )}
                  </div>
               </motion.div>
            )}

            {/* STEP 3: Publish Preview */}
            {step === 2 && (
               <motion.div
                 key="step2"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="flex flex-col items-center justify-center p-6 md:p-8 rounded-3xl"
               >
                  <h3 className="text-2xl font-bold mb-2 text-white text-center">Ready to publish? 🎉</h3>
                  <p className="text-slate-400 text-sm mb-8 text-center max-w-sm">
                    Here's how your lesson card will look in the Explore feed. Publishing earns you <span className="text-amber-400 font-bold">+10 points</span>.
                  </p>
                  
                  <div className="w-full max-w-sm pointer-events-none mb-10">
                    <LessonCard lesson={previewLesson} />
                  </div>

                  {/* Summary chips */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {[
                      { label: draft.category, color: '#a78bfa' },
                      { label: draft.difficulty, color: '#34d399' },
                      { label: `${draft.duration}m`, color: '#fbbf24' },
                      { label: `${draft.duration * 3} XP`, color: '#60a5fa' },
                      { label: `${draft.sections.filter(Boolean).length} sections`, color: '#f87171' },
                    ].map(chip => (
                      <span key={chip.label} className="px-3 py-1 rounded-full text-xs font-bold border" style={{ color: chip.color, borderColor: chip.color + '40', background: chip.color + '15' }}>
                        {chip.label}
                      </span>
                    ))}
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
       </div>

       {/* Footer Navigation */}
       <div className="mt-8 flex justify-between">
          <button 
            onClick={handlePrev}
            disabled={step === 0}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-colors ${step === 0 ? 'opacity-0 pointer-events-none' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            ← Back
          </button>
          
          {step < STEPS.length - 1 ? (
             <button 
               onClick={handleNext}
               disabled={!draft.title && step === 0}
               className="px-8 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-violet-600 to-blue-500 shadow-[0_0_20px_rgba(124,58,237,0.4)] text-white hover:scale-105 transition-transform disabled:opacity-50 disabled:pointer-events-none"
             >
               Next Step →
             </button>
          ) : (
             <button 
               onClick={handlePublish}
               disabled={!draft.title}
               className="px-8 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_20px_rgba(16,185,129,0.4)] text-white hover:scale-105 transition-transform disabled:opacity-50 disabled:pointer-events-none"
             >
               🚀 Publish Lesson
             </button>
          )}
       </div>

    </main>
  )
}

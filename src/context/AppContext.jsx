import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { SKILL_SWAPS, DEMO_USERS, ACTIVITY_FEED } from '../data/mockData'

const AppContext = createContext(null)

const API_URL = 'http://localhost:5000/api/v1'

export function AppProvider({ children }) {
  // ── Local Storage defaults ──
  const [isDark, setIsDark] = useLocalStorage('ll_dark', true)
  const [enrolledIds, setEnrolledIds] = useLocalStorage('ll_enrolled', ['l2', 'l5', 'l7'])
  const [swapRequests, setSwapRequests] = useLocalStorage('ll_swaps', [])
  const [activityFeed, setActivityFeed] = useLocalStorage('ll_activity', ACTIVITY_FEED)
  const [lessonDraft, setLessonDraft] = useLocalStorage('ll_draft', null)
  const [token, setToken] = useLocalStorage('ll_token', null)

  // ── Database State ──
  const [userProfile, setUserProfile] = useState(null)
  const [allLessons, setAllLessons] = useState([])
  const [lessonInteractions, setLessonInteractions] = useState({})
  
  const [isLoading, setIsLoading] = useState(true)

  // ── API Helpers ──
  const headers = useCallback(() => {
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  }, [token])

  // ── Initial Fetch ──
  useEffect(() => {
    async function loadData() {
      try {
        const lessonsRes = await fetch(`${API_URL}/lessons`)
        const lessonsData = await lessonsRes.json()
        setAllLessons(lessonsData)

        const interRes = await fetch(`${API_URL}/interactions`)
        const interData = await interRes.json()
        
        // Convert array of interactions to an object map keyed by lessonId
        const interactionMap = {}
        interData.forEach(item => { interactionMap[item.lessonId] = item })
        setLessonInteractions(interactionMap)

        if (token) {
          const authRes = await fetch(`${API_URL}/auth/me`, { headers: headers() })
          if (authRes.ok) {
            const authData = await authRes.json()
            setUserProfile(authData.user)
          } else {
            setToken(null)
            setUserProfile(null)
          }
        }
      } catch (err) {
        console.error("Failed to fetch initial data", err)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [token, headers, setToken])

  // ── Auth ──
  const login = useCallback(async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message || 'Login failed')
    setToken(data.token)
    setUserProfile(data.user)
    return true
  }, [setToken])

  const logout = useCallback(() => {
    setToken(null)
    setUserProfile(null)
  }, [setToken])

  // ── User Mutators ──
  const updateProfile = useCallback(async (updates) => {
    const res = await fetch(`${API_URL}/profile`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(updates)
    })
    if (res.ok) {
      const updatedUser = await res.json()
      setUserProfile(prev => ({ ...prev, ...updatedUser }))
    }
  }, [headers])

  const addPoints = useCallback(async (amount, reason) => {
    const res = await fetch(`${API_URL}/points/add`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ amount, reason })
    })
    if (res.ok) {
      const data = await res.json()
      setUserProfile(prev => ({ ...prev, points: data.points, pointHistory: data.history }))
    }
  }, [headers])

  const subtractPoints = useCallback(async (amount, reason) => {
    const res = await fetch(`${API_URL}/points/subtract`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ amount, reason })
    })
    if (res.ok) {
      const data = await res.json()
      setUserProfile(prev => ({ ...prev, points: data.points, pointHistory: data.history }))
    }
  }, [headers])

  const markLessonViewed = useCallback(async (lessonId) => {
    const res = await fetch(`${API_URL}/lessons/view`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ lessonId })
    })
    if (res.ok) {
      const data = await res.json()
      setUserProfile(prev => ({ ...prev, viewedLessons: data.viewedLessons }))
    }
  }, [headers])

  // ── Interactions Mutators ──
  const updateInteractionState = (updatedInt) => {
    setLessonInteractions(prev => ({
      ...prev,
      [updatedInt.lessonId]: updatedInt
    }))
  }

  const toggleLike = useCallback(async (lessonId) => {
    const res = await fetch(`${API_URL}/interactions/like`, {
      method: 'POST', headers: headers(), body: JSON.stringify({ lessonId })
    })
    if (res.ok) updateInteractionState(await res.json())
  }, [headers])

  const addComment = useCallback(async (lessonId, text) => {
    const res = await fetch(`${API_URL}/interactions/comment`, {
      method: 'POST', headers: headers(), body: JSON.stringify({ lessonId, text })
    })
    if (res.ok) updateInteractionState(await res.json())
  }, [headers])

  const deleteComment = useCallback(async (lessonId, commentId) => {
    const res = await fetch(`${API_URL}/interactions/comment/${lessonId}/${commentId}`, {
      method: 'DELETE', headers: headers()
    })
    if (res.ok) updateInteractionState(await res.json())
  }, [headers])

  const toggleCommentLike = useCallback(async (lessonId, commentId) => {
    const res = await fetch(`${API_URL}/interactions/comment/like`, {
      method: 'POST', headers: headers(), body: JSON.stringify({ lessonId, commentId })
    })
    if (res.ok) updateInteractionState(await res.json())
  }, [headers])
  
  const addReply = useCallback(async (lessonId, commentId, text) => {
    const res = await fetch(`${API_URL}/interactions/comment/reply`, {
      method: 'POST', headers: headers(), body: JSON.stringify({ lessonId, commentId, text })
    })
    if (res.ok) updateInteractionState(await res.json())
  }, [headers])

  // ── Mock Helpers (Unchanged) ──
  const toggleDark = useCallback(() => setIsDark(v => !v), [setIsDark])
  
  const addActivity = useCallback((entry) => {
    setActivityFeed(prev => [
      { id: `a_${Date.now()}`, userId: userProfile?.id || 'u1', ...entry },
      ...prev.slice(0, 19)
    ])
  }, [userProfile, setActivityFeed])

  const toggleEnroll = useCallback((lessonId) => {
    setEnrolledIds(prev => {
      const isIn = prev.includes(lessonId)
      if (!isIn) {
        const lesson = allLessons.find(l => l.lessonId === lessonId)
        addActivity({ type: 'enrolled', targetId: lessonId, text: `Enrolled in "${lesson?.title}"`, time: 'just now' })
      }
      return isIn ? prev.filter(id => id !== lessonId) : [...prev, lessonId]
    })
  }, [allLessons, addActivity])

  const requestSwap = useCallback((swapId) => {
    setSwapRequests(prev => {
      if (prev.includes(swapId)) return prev
      addActivity({ type: 'swap', targetId: swapId, text: `Swap request sent.`, time: 'just now' })
      return [...prev, swapId]
    })
  }, [addActivity, setSwapRequests])
  
  const publishLesson = useCallback(async (lessonData) => {
    if (!userProfile) return null
    try {
      const res = await fetch(`${API_URL}/lessons`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(lessonData)
      })
      if (!res.ok) throw new Error('Failed to publish lesson')
      const newLesson = await res.json()
      
      setAllLessons(prev => [newLesson, ...prev])
      addActivity({ type: 'created', targetId: newLesson.lessonId, text: `Published "${newLesson.title}"`, time: 'just now' })
      setLessonDraft(null)
      
      setUserProfile(p => ({
        ...p,
        points: p.points + 10,
        pointHistory: [{ action: `Published: ${newLesson.title}`, points: 10, type: 'earn' }, ...p.pointHistory]
      }))
      return newLesson
    } catch (err) {
      console.error(err)
      return null
    }
  }, [userProfile, headers, addActivity, setLessonDraft, setUserProfile])

  // ── Context value ──
  const value = {
    isDark, toggleDark, isLoading,
    
    // Auth & Profile
    userProfile, setUserProfile, updateProfile, login, logout, currentUserId: userProfile?.id,
    
    // Lessons 
    allLessons: allLessons.map(l => ({ ...l, id: l.lessonId })), // Normalize Mongo schema to component expectations
    enrolledIds, toggleEnroll,
    lessonDraft, setLessonDraft, publishLesson,
    userLessons: [], // Deprecated in fullstack
    
    // Points
    addPoints, subtractPoints, markLessonViewed,
    
    // Interactions
    lessonInteractions, toggleLike, addComment, deleteComment, toggleCommentLike, addReply,
    
    // Swaps & UI
    allSwaps: SKILL_SWAPS, swapRequests, requestSwap, activityFeed, demoUsers: DEMO_USERS,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}

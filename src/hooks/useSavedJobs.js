import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'job-notification-tracker-saved'

export function useSavedJobs() {
  const [savedIds, setSavedIds] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      setSavedIds(stored ? JSON.parse(stored) : [])
    } catch {
      setSavedIds([])
    }
  }, [])

  const save = useCallback((id) => {
    setSavedIds((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const unsave = useCallback((id) => {
    setSavedIds((prev) => {
      const next = prev.filter((x) => x !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const toggle = useCallback((id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const isSaved = useCallback(
    (id) => savedIds.includes(id),
    [savedIds]
  )

  return { savedIds, save, unsave, toggle, isSaved }
}

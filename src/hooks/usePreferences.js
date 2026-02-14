import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'jobTrackerPreferences'

const DEFAULT_PREFERENCES = {
  roleKeywords: '',
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: '',
  skills: '',
  minMatchScore: 40,
}

export function usePreferences() {
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setPreferences({
          ...DEFAULT_PREFERENCES,
          ...parsed,
          preferredLocations: Array.isArray(parsed.preferredLocations)
            ? parsed.preferredLocations
            : DEFAULT_PREFERENCES.preferredLocations,
          preferredMode: Array.isArray(parsed.preferredMode)
            ? parsed.preferredMode
            : DEFAULT_PREFERENCES.preferredMode,
        })
      }
      setLoaded(true)
    } catch {
      setLoaded(true)
    }
  }, [])

  const update = useCallback((updates) => {
    setPreferences((prev) => {
      const next = { ...prev, ...updates }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const hasPreferences = useCallback(() => {
    const p = preferences
    return (
      p.roleKeywords.trim() !== '' ||
      p.preferredLocations.length > 0 ||
      p.preferredMode.length > 0 ||
      p.experienceLevel !== '' ||
      p.skills.trim() !== ''
    )
  }, [preferences])

  return { preferences, update, loaded, hasPreferences: hasPreferences() }
}

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'jobTrackerTestChecklist'

export const TEST_ITEMS = [
  { id: 'preferences-persist', label: 'Preferences persist after refresh', howToTest: 'Set preferences in Settings, refresh page, confirm values are pre-filled.' },
  { id: 'match-score', label: 'Match score calculates correctly', howToTest: 'Set role keywords, location, mode. Verify jobs matching preferences show higher scores.' },
  { id: 'show-only-matches', label: '"Show only matches" toggle works', howToTest: 'Enable toggle on Dashboard. Only jobs above your threshold should appear.' },
  { id: 'save-persist', label: 'Save job persists after refresh', howToTest: 'Save a job from Dashboard. Refresh. Check Saved page—job should appear.' },
  { id: 'apply-new-tab', label: 'Apply opens in new tab', howToTest: 'Click Apply on any job card. Verify it opens in a new browser tab.' },
  { id: 'status-persist', label: 'Status update persists after refresh', howToTest: 'Change job status to Applied. Refresh. Status should remain Applied.' },
  { id: 'status-filter', label: 'Status filter works correctly', howToTest: 'Filter by Applied on Dashboard. Only jobs with Applied status should show.' },
  { id: 'digest-top-10', label: 'Digest generates top 10 by score', howToTest: 'Generate digest. Verify 10 jobs, sorted by match score descending.' },
  { id: 'digest-persists', label: 'Digest persists for the day', howToTest: 'Generate digest. Refresh page. Digest should load without regenerating.' },
  { id: 'no-console-errors', label: 'No console errors on main pages', howToTest: 'Visit Dashboard, Saved, Digest, Settings. Open DevTools console—no red errors.' },
]

export function useTestChecklist() {
  const [checks, setChecks] = useState({})

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      setChecks(raw ? JSON.parse(raw) : {})
    } catch {
      setChecks({})
    }
  }, [])

  const isChecked = useCallback((id) => !!checks[id], [checks])

  const toggle = useCallback((id) => {
    setChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setChecks({})
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
  }, [])

  const passedCount = Object.values(checks).filter(Boolean).length
  const allPassed = passedCount === TEST_ITEMS.length

  return { checks, isChecked, toggle, reset, passedCount, allPassed }
}

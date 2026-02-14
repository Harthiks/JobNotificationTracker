import { useState, useEffect, useCallback } from 'react'

const STATUS_KEY = 'jobTrackerStatus'
const HISTORY_KEY = 'jobTrackerStatusHistory'

const STATUS_OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected']

function loadStatus() {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveStatus(data) {
  try {
    localStorage.setItem(STATUS_KEY, JSON.stringify(data))
  } catch {
    /* ignore */
  }
}

function saveHistory(data) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(data))
  } catch {
    /* ignore */
  }
}

export function useJobStatus() {
  const [statusMap, setStatusMap] = useState({})
  const [history, setHistory] = useState([])

  useEffect(() => {
    setStatusMap(loadStatus())
    setHistory(loadHistory())
  }, [])

  const getStatus = useCallback(
    (jobId) => statusMap[jobId] || 'Not Applied',
    [statusMap]
  )

  const setStatus = useCallback((jobId, status, job = null) => {
    const effectiveStatus = status || 'Not Applied'
    setStatusMap((prev) => {
      const next = { ...prev, [jobId]: effectiveStatus }
      saveStatus(next)
      return next
    })
    if (['Applied', 'Rejected', 'Selected'].includes(effectiveStatus) && job) {
      setHistory((prev) => {
        const entry = {
          jobId,
          jobTitle: job.title,
          company: job.company,
          status: effectiveStatus,
          changedAt: new Date().toISOString(),
        }
        const next = [entry, ...prev].slice(0, 50)
        saveHistory(next)
        return next
      })
    }
  }, [])

  const getHistory = useCallback(() => history, [history])

  return { getStatus, setStatus, getHistory, STATUS_OPTIONS }
}

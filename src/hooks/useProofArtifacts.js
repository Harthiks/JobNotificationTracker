import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'jobTrackerProofArtifacts'

const URL_PATTERN = /^https?:\/\/.+\..+/i

function isValidUrl(str) {
  if (!str || typeof str !== 'string') return false
  const trimmed = str.trim()
  if (!trimmed) return false
  try {
    new URL(trimmed)
    return URL_PATTERN.test(trimmed)
  } catch {
    return false
  }
}

const DEFAULT = {
  lovableLink: '',
  githubLink: '',
  deployedUrl: '',
}

export function useProofArtifacts() {
  const [artifacts, setArtifacts] = useState(DEFAULT)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setArtifacts({ ...DEFAULT, ...parsed })
      }
    } catch {
      /* ignore */
    }
  }, [])

  const update = useCallback((key, value) => {
    setArtifacts((prev) => {
      const next = { ...prev, [key]: value }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const lovableValid = isValidUrl(artifacts.lovableLink)
  const githubValid = isValidUrl(artifacts.githubLink)
  const deployedValid = isValidUrl(artifacts.deployedUrl)
  const allLinksProvided = lovableValid && githubValid && deployedValid

  return {
    artifacts,
    update,
    isValidUrl,
    lovableValid,
    githubValid,
    deployedValid,
    allLinksProvided,
  }
}

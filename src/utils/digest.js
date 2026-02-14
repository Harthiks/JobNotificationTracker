/**
 * Daily digest engine.
 * Persists per day: jobTrackerDigest_{YYYY-MM-DD}
 */

import { JOBS } from '../data/jobs'
import { computeMatchScore } from './matchScore'

export function getTodayKey() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getDigestStorageKey(dateKey) {
  return `jobTrackerDigest_${dateKey}`
}

export function getStoredDigest(dateKey) {
  try {
    const raw = localStorage.getItem(getDigestStorageKey(dateKey))
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

/**
 * Generate top 10 jobs: matchScore descending, then postedDaysAgo ascending.
 * Returns { dateKey, generatedAt, jobs: [{ job, matchScore }] }.
 */
export function generateDigest(preferences) {
  const dateKey = getTodayKey()
  const withScores = JOBS.map((job) => ({
    job,
    matchScore: computeMatchScore(job, preferences),
  }))

  const sorted = [...withScores].sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
    return a.job.postedDaysAgo - b.job.postedDaysAgo
  })

  const top10 = sorted.slice(0, 10)
  const digest = {
    dateKey,
    generatedAt: new Date().toISOString(),
    jobs: top10.map(({ job, matchScore }) => ({ job, matchScore })),
  }

  try {
    localStorage.setItem(
      getDigestStorageKey(dateKey),
      JSON.stringify(digest)
    )
  } catch {
    /* ignore */
  }

  return digest
}

/**
 * Get digest for today: load existing or generate new (if preferences provided).
 * If digest exists for today, returns it. Otherwise returns null (caller can generate).
 */
export function getOrCreateDigest(preferences) {
  const dateKey = getTodayKey()
  const existing = getStoredDigest(dateKey)
  if (existing) return existing
  return null
}

/**
 * Format digest as plain text for clipboard or email body.
 */
export function formatDigestAsText(digest) {
  if (!digest || !digest.jobs || digest.jobs.length === 0) {
    return 'No jobs in digest.'
  }
  const lines = [
    'Top 10 Jobs For You — 9AM Digest',
    digest.dateKey,
    '',
    ...digest.jobs.map((item, i) => {
      const j = item.job
      return [
        `${i + 1}. ${j.title}`,
        `   Company: ${j.company}`,
        `   Location: ${j.location} · ${j.experience}`,
        `   Match Score: ${item.matchScore}`,
        `   Apply: ${j.applyUrl}`,
        '',
      ].join('\n')
    }),
    'This digest was generated based on your preferences.',
  ]
  return lines.join('\n')
}

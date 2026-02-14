import { useState, useEffect } from 'react'
import { usePreferences } from '../hooks/usePreferences'
import { useJobStatus } from '../hooks/useJobStatus'
import {
  getTodayKey,
  getStoredDigest,
  generateDigest,
  formatDigestAsText,
} from '../utils/digest'

function formatStatusDate(iso) {
  try {
    const d = new Date(iso)
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export default function DigestPage() {
  const { preferences, hasPreferences } = usePreferences()
  const { getHistory } = useJobStatus()
  const [digest, setDigest] = useState(null)
  const todayKey = getTodayKey()

  useEffect(() => {
    const existing = getStoredDigest(todayKey)
    if (existing) setDigest(existing)
  }, [todayKey])

  const handleGenerate = () => {
    const existing = getStoredDigest(todayKey)
    if (existing) {
      setDigest(existing)
      return
    }
    const next = generateDigest(preferences)
    setDigest(next)
  }

  const handleCopy = async () => {
    if (!digest) return
    const text = formatDigestAsText(digest)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* fallback or ignore */
    }
  }

  const getMailtoUrl = () => {
    if (!digest) return '#'
    const subject = encodeURIComponent('My 9AM Job Digest')
    const body = encodeURIComponent(formatDigestAsText(digest))
    return `mailto:?subject=${subject}&body=${body}`
  }

  if (!hasPreferences) {
    const history = getHistory()
    return (
      <div className="app-page">
        <h1 className="app-page__title">Digest</h1>
        <p className="app-page__subtext">
          Daily 9AM summary of precision-matched jobs.
        </p>
        <div className="digest-block digest-block--message">
          <p className="digest-block__text">
            Set preferences to generate a personalized digest.
          </p>
        </div>
        {history.length > 0 && (
          <div className="digest-status-section">
            <h3 className="digest-status-section__title">Recent Status Updates</h3>
            <ul className="digest-status-section__list">
              {history.slice(0, 10).map((entry, i) => (
                <li key={`${entry.jobId}-${entry.changedAt}-${i}`} className="digest-status-section__item">
                  <span className="digest-status-section__job">{entry.jobTitle} · {entry.company}</span>
                  <span className={`digest-status-section__status digest-status-section__status--${entry.status.toLowerCase().replace(' ', '-')}`}>
                    {entry.status}
                  </span>
                  <span className="digest-status-section__date">{formatStatusDate(entry.changedAt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  if (digest && digest.jobs.length === 0) {
    return (
      <div className="app-page">
        <h1 className="app-page__title">Digest</h1>
        <p className="app-page__subtext">
          Daily 9AM summary of precision-matched jobs.
        </p>
        <div className="digest-block digest-block--message">
          <p className="digest-block__text">
            No matching roles today. Check again tomorrow.
          </p>
        </div>
      </div>
    )
  }

  if (!digest) {
    const history = getHistory()
    return (
      <div className="app-page">
        <h1 className="app-page__title">Digest</h1>
        <p className="app-page__subtext">
          Daily 9AM summary of precision-matched jobs.
        </p>
        <p className="app-page__note">Demo Mode: Daily 9AM trigger simulated manually.</p>
        <button
          type="button"
          className="kn-btn kn-btn--primary"
          onClick={handleGenerate}
        >
          Generate Today&apos;s 9AM Digest (Simulated)
        </button>
        {history.length > 0 && (
          <div className="digest-status-section">
            <h3 className="digest-status-section__title">Recent Status Updates</h3>
            <ul className="digest-status-section__list">
              {history.slice(0, 10).map((entry, i) => (
                <li key={`${entry.jobId}-${entry.changedAt}-${i}`} className="digest-status-section__item">
                  <span className="digest-status-section__job">{entry.jobTitle} · {entry.company}</span>
                  <span className={`digest-status-section__status digest-status-section__status--${entry.status.toLowerCase().replace(' ', '-')}`}>
                    {entry.status}
                  </span>
                  <span className="digest-status-section__date">{formatStatusDate(entry.changedAt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="app-page">
      <h1 className="app-page__title">Digest</h1>
      <p className="app-page__subtext">
        Daily 9AM summary of precision-matched jobs.
      </p>
      <p className="app-page__note">Demo Mode: Daily 9AM trigger simulated manually.</p>

      <div className="digest-card">
        <header className="digest-card__header">
          <h2 className="digest-card__title">Top 10 Jobs For You — 9AM Digest</h2>
          <p className="digest-card__date">{digest.dateKey}</p>
        </header>

        <ul className="digest-card__list">
          {digest.jobs.map((item) => (
            <li key={item.job.id} className="digest-card__item">
              <div className="digest-card__item-main">
                <span className="digest-card__item-title">{item.job.title}</span>
                <span className="digest-card__item-company">{item.job.company}</span>
                <span className="digest-card__item-meta">
                  {item.job.location} · {item.job.experience}
                </span>
                <span className="digest-card__item-score">Match: {item.matchScore}</span>
              </div>
              <a
                href={item.job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kn-btn kn-btn--primary digest-card__apply"
              >
                Apply
              </a>
            </li>
          ))}
        </ul>

        <footer className="digest-card__footer">
          This digest was generated based on your preferences.
        </footer>
      </div>

      <div className="digest-actions">
        <button
          type="button"
          className="kn-btn kn-btn--secondary"
          onClick={handleCopy}
        >
          Copy Digest to Clipboard
        </button>
        <a
          href={getMailtoUrl()}
          className="kn-btn kn-btn--secondary"
        >
          Create Email Draft
        </a>
      </div>

      {getHistory().length > 0 && (
        <div className="digest-status-section digest-status-section--card">
          <h3 className="digest-status-section__title">Recent Status Updates</h3>
          <ul className="digest-status-section__list">
            {getHistory().slice(0, 10).map((entry, i) => (
              <li key={`${entry.jobId}-${entry.changedAt}-${i}`} className="digest-status-section__item">
                <span className="digest-status-section__job">{entry.jobTitle} · {entry.company}</span>
                <span className={`digest-status-section__status digest-status-section__status--${entry.status.toLowerCase().replace(' ', '-')}`}>
                  {entry.status}
                </span>
                <span className="digest-status-section__date">{formatStatusDate(entry.changedAt)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

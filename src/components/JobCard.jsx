import { useState } from 'react'
import JobModal from './JobModal'

function getScoreBadgeClass(score) {
  if (score >= 80) return 'job-card__score--high'
  if (score >= 60) return 'job-card__score--medium'
  if (score >= 40) return 'job-card__score--neutral'
  return 'job-card__score--low'
}

function getStatusBadgeClass(status) {
  if (status === 'Applied') return 'job-card__status--applied'
  if (status === 'Rejected') return 'job-card__status--rejected'
  if (status === 'Selected') return 'job-card__status--selected'
  return 'job-card__status--neutral'
}

const STATUS_OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected']

export default function JobCard({
  job,
  matchScore,
  status = 'Not Applied',
  onStatusChange,
  isSaved,
  onSave,
  onUnsave,
}) {
  const [modalOpen, setModalOpen] = useState(false)

  const handleSave = () => {
    if (isSaved) {
      onUnsave(job.id)
    } else {
      onSave(job.id)
    }
  }

  const postedText =
    job.postedDaysAgo === 0
      ? 'Today'
      : job.postedDaysAgo === 1
        ? '1 day ago'
        : `${job.postedDaysAgo} days ago`

  return (
    <>
      <article className="job-card kn-card">
        <div className="job-card__header">
          <h3 className="job-card__title">{job.title}</h3>
          <div className="job-card__badges">
            {matchScore != null && (
              <span
                className={`job-card__score ${getScoreBadgeClass(matchScore)}`}
                title="Match score"
              >
                {matchScore}
              </span>
            )}
            <span className="job-card__source kn-badge">
              {job.source}
            </span>
          </div>
        </div>
        <p className="job-card__company">{job.company}</p>
        <p className="job-card__meta">
          {job.location} · {job.mode}
        </p>
        <p className="job-card__meta">{job.experience}</p>
        <p className="job-card__salary">{job.salaryRange}</p>
        <p className="job-card__posted">{postedText}</p>

        <div className="job-card__status-row">
          <label className="job-card__status-label">Status</label>
          <select
            value={status}
            onChange={(e) => onStatusChange?.(job.id, e.target.value, job)}
            className={`job-card__status-select kn-input kn-select ${getStatusBadgeClass(status)}`}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="job-card__actions">
          <button
            type="button"
            className="kn-btn kn-btn--secondary"
            onClick={() => setModalOpen(true)}
          >
            View
          </button>
          <button
            type="button"
            className={`kn-btn ${isSaved ? 'kn-btn--primary' : 'kn-btn--secondary'}`}
            onClick={handleSave}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="kn-btn kn-btn--primary"
          >
            Apply
          </a>
        </div>
      </article>

      {modalOpen && (
        <JobModal job={job} onClose={() => setModalOpen(false)} />
      )}
    </>
  )
}

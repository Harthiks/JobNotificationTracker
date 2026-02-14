import { useMemo, useState } from 'react'
import { JOBS } from '../data/jobs'
import { useSavedJobs } from '../hooks/useSavedJobs'
import { usePreferences } from '../hooks/usePreferences'
import { useJobStatus } from '../hooks/useJobStatus'
import { useToast } from '../context/ToastContext'
import { computeMatchScore } from '../utils/matchScore'
import FilterBar from '../components/FilterBar'
import JobCard from '../components/JobCard'

const defaultFilters = {
  keyword: '',
  location: '',
  mode: '',
  experience: '',
  source: '',
  status: '',
  sort: 'latest',
}

function extractSalarySortValue(salaryRange) {
  if (!salaryRange || typeof salaryRange !== 'string') return 0
  const match = salaryRange.match(/(\d+)/)
  if (!match) return 0
  let num = parseInt(match[1], 10)
  if (salaryRange.toLowerCase().includes('lpa')) return num
  if (salaryRange.includes('k') || salaryRange.includes('₹')) return num / 12
  return num
}

function applyFiltersSortAndMatch(
  jobsWithScores,
  filters,
  showOnlyMatches,
  minMatchScore,
  getStatus
) {
  let result = [...jobsWithScores]

  if (filters.keyword.trim()) {
    const kw = filters.keyword.toLowerCase().trim()
    result = result.filter(
      (j) =>
        j.job.title.toLowerCase().includes(kw) ||
        j.job.company.toLowerCase().includes(kw)
    )
  }
  if (filters.location) {
    result = result.filter((j) => j.job.location === filters.location)
  }
  if (filters.mode) {
    result = result.filter((j) => j.job.mode === filters.mode)
  }
  if (filters.experience) {
    result = result.filter((j) => j.job.experience === filters.experience)
  }
  if (filters.source) {
    result = result.filter((j) => j.job.source === filters.source)
  }

  if (filters.status && getStatus) {
    result = result.filter((j) => getStatus(j.job.id) === filters.status)
  }

  if (showOnlyMatches && minMatchScore != null) {
    result = result.filter((j) => j.matchScore >= minMatchScore)
  }

  if (filters.sort === 'latest') {
    result.sort((a, b) => a.job.postedDaysAgo - b.job.postedDaysAgo)
  } else if (filters.sort === 'matchScore') {
    result.sort((a, b) => b.matchScore - a.matchScore)
  } else if (filters.sort === 'salary') {
    result.sort(
      (a, b) =>
        extractSalarySortValue(b.job.salaryRange) -
        extractSalarySortValue(a.job.salaryRange)
    )
  } else {
    result.sort((a, b) => b.job.postedDaysAgo - a.job.postedDaysAgo)
  }

  return result
}

export default function DashboardPage() {
  const [filters, setFilters] = useState(defaultFilters)
  const [showOnlyMatches, setShowOnlyMatches] = useState(false)
  const { save, unsave, isSaved } = useSavedJobs()
  const { preferences, hasPreferences } = usePreferences()
  const { getStatus, setStatus } = useJobStatus()
  const showToast = useToast()

  const jobsWithScores = useMemo(() => {
    return JOBS.map((job) => ({
      job,
      matchScore: computeMatchScore(job, preferences),
    }))
  }, [preferences])

  const filteredJobs = useMemo(
    () =>
      applyFiltersSortAndMatch(
        jobsWithScores,
        filters,
        showOnlyMatches,
        preferences.minMatchScore ?? 40,
        getStatus
      ),
    [jobsWithScores, filters, showOnlyMatches, preferences.minMatchScore, getStatus]
  )

  const handleStatusChange = (jobId, status, job) => {
    setStatus(jobId, status, job)
    if (['Applied', 'Rejected', 'Selected'].includes(status)) {
      showToast(`Status updated: ${status}`)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="app-page">
      <h1 className="app-page__title">Dashboard</h1>
      <p className="app-page__subtext">
        Your matched job notifications.
      </p>

      {!hasPreferences && (
        <div className="app-banner">
          Set your preferences to activate intelligent matching.
        </div>
      )}

      <FilterBar
        jobs={JOBS}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <div className="app-toggle">
        <label className="app-toggle__label">
          <input
            type="checkbox"
            checked={showOnlyMatches}
            onChange={(e) => setShowOnlyMatches(e.target.checked)}
          />
          <span>Show only jobs above my threshold</span>
        </label>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="kn-empty">
          <h2 className="kn-empty__title">No roles match your criteria</h2>
          <p className="kn-empty__description">
            Adjust filters or lower threshold.
          </p>
        </div>
      ) : (
        <div className="job-grid">
          {filteredJobs.map(({ job, matchScore }) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={matchScore}
              status={getStatus(job.id)}
              onStatusChange={handleStatusChange}
              isSaved={isSaved(job.id)}
              onSave={save}
              onUnsave={unsave}
            />
          ))}
        </div>
      )}
    </div>
  )
}

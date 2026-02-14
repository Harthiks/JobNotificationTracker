import { useMemo } from 'react'
import { JOBS } from '../data/jobs'
import { useSavedJobs } from '../hooks/useSavedJobs'
import { usePreferences } from '../hooks/usePreferences'
import { useJobStatus } from '../hooks/useJobStatus'
import { useToast } from '../context/ToastContext'
import { computeMatchScore } from '../utils/matchScore'
import JobCard from '../components/JobCard'

export default function SavedPage() {
  const { savedIds, unsave, isSaved } = useSavedJobs()
  const { preferences } = usePreferences()
  const { getStatus, setStatus } = useJobStatus()
  const showToast = useToast()

  const handleStatusChange = (jobId, status, job) => {
    setStatus(jobId, status, job)
    if (['Applied', 'Rejected', 'Selected'].includes(status)) {
      showToast(`Status updated: ${status}`)
    }
  }

  const savedJobsWithScores = useMemo(() => {
    const set = new Set(savedIds)
    return JOBS.filter((j) => set.has(j.id)).map((job) => ({
      job,
      matchScore: computeMatchScore(job, preferences),
    }))
  }, [savedIds, preferences])

  if (savedJobsWithScores.length === 0) {
    return (
      <div className="app-page">
        <h1 className="app-page__title">Saved</h1>
        <p className="app-page__subtext">
          Jobs you&apos;ve bookmarked for later.
        </p>
        <div className="kn-empty">
          <h2 className="kn-empty__title">Nothing saved yet</h2>
          <p className="kn-empty__description">
            Save jobs from the Dashboard to view them here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-page">
      <h1 className="app-page__title">Saved</h1>
      <p className="app-page__subtext">
        Jobs you&apos;ve bookmarked for later.
      </p>

      <div className="job-grid">
        {savedJobsWithScores.map(({ job, matchScore }) => (
          <JobCard
            key={job.id}
            job={job}
            matchScore={matchScore}
            status={getStatus(job.id)}
            onStatusChange={handleStatusChange}
            isSaved={true}
            onSave={() => {}}
            onUnsave={unsave}
          />
        ))}
      </div>
    </div>
  )
}

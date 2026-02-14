import { useState } from 'react'
import { useTestChecklist } from '../hooks/useTestChecklist'
import { useProofArtifacts } from '../hooks/useProofArtifacts'
import { getProjectStatus } from '../utils/projectStatus'

const STEPS = [
  { id: '1', label: 'Preferences configured' },
  { id: '2', label: 'Match scoring engine' },
  { id: '3', label: 'Dashboard filters & toggle' },
  { id: '4', label: 'Save/Apply workflow' },
  { id: '5', label: 'Status tracking' },
  { id: '6', label: 'Digest generation' },
  { id: '7', label: 'Test checklist passed' },
  { id: '8', label: 'Artifacts submitted' },
]

function getStepStatus(stepId, { allPassed, allLinksProvided }) {
  switch (stepId) {
    case '7':
      return allPassed ? 'Completed' : 'Pending'
    case '8':
      return allLinksProvided ? 'Completed' : 'Pending'
    default:
      return 'Completed'
  }
}

function formatSubmission(artifacts) {
  return `------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${artifacts.lovableLink || '(not provided)'}

GitHub Repository:
${artifacts.githubLink || '(not provided)'}

Live Deployment:
${artifacts.deployedUrl || '(not provided)'}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------`
}

export default function ProofSubmissionPage() {
  const { allPassed } = useTestChecklist()
  const {
    artifacts,
    update,
    lovableValid,
    githubValid,
    deployedValid,
    allLinksProvided,
  } = useProofArtifacts()

  const status = getProjectStatus(allPassed, allLinksProvided)
  const isShipped = status === 'Shipped'

  const handleCopy = async () => {
    const text = formatSubmission(artifacts)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="app-page">
      <h1 className="app-page__title">Proof</h1>
      <p className="app-page__subtext">
        Project 1 — Job Notification Tracker
      </p>

      <div className="proof-status">
        <span className={`proof-status__badge proof-status__badge--${status.toLowerCase().replace(' ', '-')}`}>
          {status}
        </span>
      </div>

      {isShipped && (
        <p className="proof-shipped">
          Project 1 Shipped Successfully.
        </p>
      )}

      <section className="proof-section">
        <h2 className="proof-section__title">Step Completion Summary</h2>
        <ul className="proof-steps">
          {STEPS.map((step) => {
            const stepStatus = getStepStatus(step.id, { allPassed, allLinksProvided })
            return (
              <li key={step.id} className="proof-steps__item">
                <span className="proof-steps__label">{step.label}</span>
                <span className={`proof-steps__status proof-steps__status--${stepStatus.toLowerCase()}`}>
                  {stepStatus}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="proof-section">
        <h2 className="proof-section__title">Artifact Collection</h2>
        <div className="proof-artifacts">
          <div className="proof-artifacts__field">
            <label className="proof-artifacts__label" htmlFor="lovable-link">
              Lovable Project Link
            </label>
            <input
              id="lovable-link"
              type="url"
              className={`kn-input ${!artifacts.lovableLink ? '' : lovableValid ? '' : 'proof-artifacts__input--invalid'}`}
              placeholder="https://..."
              value={artifacts.lovableLink}
              onChange={(e) => update('lovableLink', e.target.value)}
            />
            {artifacts.lovableLink && !lovableValid && (
              <span className="proof-artifacts__hint">Enter a valid URL</span>
            )}
          </div>
          <div className="proof-artifacts__field">
            <label className="proof-artifacts__label" htmlFor="github-link">
              GitHub Repository Link
            </label>
            <input
              id="github-link"
              type="url"
              className={`kn-input ${!artifacts.githubLink ? '' : githubValid ? '' : 'proof-artifacts__input--invalid'}`}
              placeholder="https://github.com/..."
              value={artifacts.githubLink}
              onChange={(e) => update('githubLink', e.target.value)}
            />
            {artifacts.githubLink && !githubValid && (
              <span className="proof-artifacts__hint">Enter a valid URL</span>
            )}
          </div>
          <div className="proof-artifacts__field">
            <label className="proof-artifacts__label" htmlFor="deployed-url">
              Deployed URL (Vercel or equivalent)
            </label>
            <input
              id="deployed-url"
              type="url"
              className={`kn-input ${!artifacts.deployedUrl ? '' : deployedValid ? '' : 'proof-artifacts__input--invalid'}`}
              placeholder="https://..."
              value={artifacts.deployedUrl}
              onChange={(e) => update('deployedUrl', e.target.value)}
            />
            {artifacts.deployedUrl && !deployedValid && (
              <span className="proof-artifacts__hint">Enter a valid URL</span>
            )}
          </div>
        </div>
      </section>

      <div className="proof-actions">
        <button
          type="button"
          className="kn-btn kn-btn--primary"
          onClick={handleCopy}
        >
          Copy Final Submission
        </button>
      </div>
    </div>
  )
}

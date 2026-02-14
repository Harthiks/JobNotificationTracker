import { Link } from 'react-router-dom'
import { useTestChecklist } from '../hooks/useTestChecklist'
import { useProofArtifacts } from '../hooks/useProofArtifacts'
import { getProjectStatus } from '../utils/projectStatus'

export default function ShipPage() {
  const { allPassed } = useTestChecklist()
  const { allLinksProvided } = useProofArtifacts()
  const status = getProjectStatus(allPassed, allLinksProvided)
  const isShipped = status === 'Shipped'

  if (!isShipped) {
    return (
      <div className="app-page">
        <h1 className="app-page__title">Ship</h1>
        <p className="app-page__subtext">
          Complete all requirements to unlock.
        </p>
        <div className="ship-status">
          <span className={`ship-status__badge ship-status__badge--${status.toLowerCase().replace(' ', '-')}`}>
            {status}
          </span>
        </div>
        <div className="ship-lock">
          <p className="ship-lock__message">
            All 10 checklist items must be checked and all 3 artifact links provided before you can ship.
          </p>
          <div className="ship-lock__actions">
            <Link to="/jt/07-test" className="kn-btn kn-btn--primary">
              Go to Test Checklist
            </Link>
            <Link to="/jt/proof" className="kn-btn kn-btn--secondary">
              Go to Proof
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-page">
      <h1 className="app-page__title">Ship</h1>
      <p className="app-page__subtext">
        Project 1 — Job Notification Tracker
      </p>
      <div className="ship-status">
        <span className="ship-status__badge ship-status__badge--shipped">
          Shipped
        </span>
      </div>
      <p className="proof-shipped">
        Project 1 Shipped Successfully.
      </p>
      <div className="ship-unlocked">
        <p className="ship-unlocked__message">
          Your application has passed all quality checks and artifacts are complete.
        </p>
      </div>
    </div>
  )
}

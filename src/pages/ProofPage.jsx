import { Link } from 'react-router-dom'

export default function ProofPage() {
  return (
    <div className="app-page">
      <h1 className="app-page__title">Proof</h1>
      <p className="app-page__subtext">
        Project 1 — Job Notification Tracker
      </p>

      <div className="kn-empty">
        <h2 className="kn-empty__title">Proof &amp; Submission</h2>
        <p className="kn-empty__description">
          Go to the Proof &amp; Submission page for artifact collection and final export.
        </p>
        <Link to="/jt/proof" className="kn-btn kn-btn--primary kn-empty__action">
          Go to Proof &amp; Submission
        </Link>
      </div>
    </div>
  )
}

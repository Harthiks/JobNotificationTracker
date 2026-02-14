import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="app-page app-landing">
      <h1 className="app-landing__headline">
        Stop Missing The Right Jobs.
      </h1>
      <p className="app-landing__subtext">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Link to="/settings" className="kn-btn kn-btn--primary app-landing__cta">
        Start Tracking
      </Link>
    </div>
  )
}

import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="app-page">
      <h1 className="app-page__title">Page not found</h1>
      <p className="app-page__subtext">
        This page doesn&apos;t exist. Use the navigation above to return to a valid section.
      </p>
      <p className="kn-empty__action">
        <Link to="/" className="kn-btn kn-btn--primary">
          Go to Dashboard
        </Link>
      </p>
    </div>
  )
}

export default function JobModal({ job, onClose }) {
  if (!job) return null

  return (
    <div
      className="job-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="job-modal">
        <div className="job-modal__header">
          <h2 id="job-modal-title" className="job-modal__title">{job.title}</h2>
          <button
            type="button"
            className="job-modal__close"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p className="job-modal__company">{job.company}</p>
        <p className="job-modal__description">{job.description}</p>
        <div className="job-modal__skills">
          <span className="job-modal__skills-label">Skills:</span>
          <div className="job-modal__skills-list">
            {job.skills.map((skill) => (
              <span key={skill} className="job-modal__skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

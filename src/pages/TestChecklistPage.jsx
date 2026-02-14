import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTestChecklist, TEST_ITEMS } from '../hooks/useTestChecklist'

export default function TestChecklistPage() {
  const { isChecked, toggle, reset, passedCount, allPassed } = useTestChecklist()
  const [tooltipId, setTooltipId] = useState(null)

  return (
    <div className="app-page">
      <h1 className="app-page__title">Test Checklist</h1>
      <p className="app-page__subtext">
        Verify all features before shipping.
      </p>

      <div className="test-summary">
        <span className="test-summary__count">
          Tests Passed: {passedCount} / {TEST_ITEMS.length}
        </span>
        {passedCount < TEST_ITEMS.length && (
          <p className="test-summary__warning">
            Resolve all issues before shipping.
          </p>
        )}
      </div>

      <div className="test-actions">
        <button
          type="button"
          className="kn-btn kn-btn--secondary"
          onClick={reset}
        >
          Reset Test Status
        </button>
        {allPassed && (
          <Link to="/jt/08-ship" className="kn-btn kn-btn--primary">
            Proceed to Ship
          </Link>
        )}
      </div>

      <ul className="test-checklist">
        {TEST_ITEMS.map((item) => (
          <li key={item.id} className="test-checklist__item">
            <label className="test-checklist__label">
              <input
                type="checkbox"
                checked={isChecked(item.id)}
                onChange={() => toggle(item.id)}
                className="test-checklist__checkbox"
              />
              <span className="test-checklist__text">{item.label}</span>
              {item.howToTest && (
                <span
                  className="test-checklist__hint"
                  title={item.howToTest}
                  onMouseEnter={() => setTooltipId(item.id)}
                  onMouseLeave={() => setTooltipId(null)}
                  aria-label="How to test"
                >
                  ℹ
                </span>
              )}
            </label>
            {item.howToTest && tooltipId === item.id && (
              <p className="test-checklist__tooltip" role="tooltip">{item.howToTest}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

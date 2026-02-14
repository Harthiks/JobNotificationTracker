import { usePreferences } from '../hooks/usePreferences'
import { LOCATIONS, MODES, EXPERIENCE_LEVELS } from '../utils/constants'

export default function SettingsPage() {
  const { preferences, update, loaded } = usePreferences()

  const handleChange = (key, value) => {
    update({ [key]: value })
  }

  const handleLocationToggle = (loc) => {
    const current = preferences.preferredLocations || []
    const next = current.includes(loc)
      ? current.filter((l) => l !== loc)
      : [...current, loc]
    update({ preferredLocations: next })
  }

  const handleModeToggle = (mode) => {
    const current = preferences.preferredMode || []
    const next = current.includes(mode)
      ? current.filter((m) => m !== mode)
      : [...current, mode]
    update({ preferredMode: next })
  }

  if (!loaded) return null

  return (
    <div className="app-page">
      <h1 className="app-page__title">Settings</h1>
      <p className="app-page__subtext">
        Configure your job preferences. Saved automatically.
      </p>

      <div className="app-settings">
        <div className="app-settings__field">
          <label className="app-settings__label" htmlFor="role-keywords">
            Role keywords (comma-separated)
          </label>
          <input
            id="role-keywords"
            type="text"
            className="kn-input"
            placeholder="e.g. Frontend, React, Product Manager"
            value={preferences.roleKeywords}
            onChange={(e) => handleChange('roleKeywords', e.target.value)}
          />
        </div>

        <div className="app-settings__field">
          <label className="app-settings__label">Preferred locations</label>
          <div className="app-settings__multiselect">
            {LOCATIONS.map((loc) => (
              <label key={loc} className="app-settings__checkbox">
                <input
                  type="checkbox"
                  checked={(preferences.preferredLocations || []).includes(loc)}
                  onChange={() => handleLocationToggle(loc)}
                />
                <span>{loc}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="app-settings__field">
          <label className="app-settings__label">Preferred mode</label>
          <div className="app-settings__checkboxes">
            {MODES.map((mode) => (
              <label key={mode} className="app-settings__checkbox">
                <input
                  type="checkbox"
                  checked={(preferences.preferredMode || []).includes(mode)}
                  onChange={() => handleModeToggle(mode)}
                />
                <span>{mode}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="app-settings__field">
          <label className="app-settings__label" htmlFor="experience">
            Experience level
          </label>
          <select
            id="experience"
            className="kn-input kn-select"
            value={preferences.experienceLevel}
            onChange={(e) => handleChange('experienceLevel', e.target.value)}
          >
            <option value="">Select level</option>
            {EXPERIENCE_LEVELS.map((exp) => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </select>
        </div>

        <div className="app-settings__field">
          <label className="app-settings__label" htmlFor="skills">
            Skills (comma-separated)
          </label>
          <input
            id="skills"
            type="text"
            className="kn-input"
            placeholder="e.g. React, Python, SQL"
            value={preferences.skills}
            onChange={(e) => handleChange('skills', e.target.value)}
          />
        </div>

        <div className="app-settings__field">
          <label className="app-settings__label" htmlFor="min-match-score">
            Minimum match score: {preferences.minMatchScore}
          </label>
          <input
            id="min-match-score"
            type="range"
            min="0"
            max="100"
            value={preferences.minMatchScore}
            onChange={(e) =>
              handleChange('minMatchScore', parseInt(e.target.value, 10))
            }
            className="app-settings__slider"
          />
        </div>
      </div>
    </div>
  )
}

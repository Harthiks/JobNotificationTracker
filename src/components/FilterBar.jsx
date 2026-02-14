import { useMemo } from 'react'

export default function FilterBar({
  jobs,
  filters,
  onFilterChange,
}) {
  const options = useMemo(() => {
    const locations = [...new Set(jobs.map((j) => j.location))].sort()
    const modes = [...new Set(jobs.map((j) => j.mode))].sort()
    const experiences = [...new Set(jobs.map((j) => j.experience))].sort()
    const sources = [...new Set(jobs.map((j) => j.source))].sort()
    return { locations, modes, experiences, sources }
  }, [jobs])

  return (
    <div className="filter-bar">
      <input
        type="text"
        className="kn-input filter-bar__search"
        placeholder="Search title or company"
        value={filters.keyword}
        onChange={(e) => onFilterChange('keyword', e.target.value)}
      />
      <select
        className="kn-input kn-select filter-bar__select"
        value={filters.location}
        onChange={(e) => onFilterChange('location', e.target.value)}
      >
        <option value="">All locations</option>
        {options.locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={filters.mode}
        onChange={(e) => onFilterChange('mode', e.target.value)}
      >
        <option value="">All modes</option>
        {options.modes.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={filters.experience}
        onChange={(e) => onFilterChange('experience', e.target.value)}
      >
        <option value="">All experience</option>
        {options.experiences.map((exp) => (
          <option key={exp} value={exp}>
            {exp}
          </option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={filters.source}
        onChange={(e) => onFilterChange('source', e.target.value)}
      >
        <option value="">All sources</option>
        {options.sources.map((src) => (
          <option key={src} value={src}>
            {src}
          </option>
        ))}
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={filters.status || ''}
        onChange={(e) => onFilterChange('status', e.target.value)}
      >
        <option value="">All statuses</option>
        <option value="Not Applied">Not Applied</option>
        <option value="Applied">Applied</option>
        <option value="Rejected">Rejected</option>
        <option value="Selected">Selected</option>
      </select>
      <select
        className="kn-input kn-select filter-bar__select"
        value={filters.sort}
        onChange={(e) => onFilterChange('sort', e.target.value)}
      >
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
        <option value="matchScore">Match Score</option>
        <option value="salary">Salary</option>
      </select>
    </div>
  )
}

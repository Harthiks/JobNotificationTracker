/**
 * Deterministic match score engine.
 * Exact rules per specification.
 * Cap at 100.
 */

export function computeMatchScore(job, preferences) {
  if (!preferences) return 0

  let score = 0

  const roleKeywords = parseCommaList(preferences.roleKeywords)
  const userSkills = parseCommaList(preferences.skills)
  const preferredLocations = preferences.preferredLocations || []
  const preferredMode = preferences.preferredMode || []
  const experienceLevel = preferences.experienceLevel || ''

  const titleLower = (job.title || '').toLowerCase()
  const descLower = (job.description || '').toLowerCase()

  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (roleKeywords.length > 0) {
    const inTitle = roleKeywords.some((kw) =>
      titleLower.includes(kw.toLowerCase().trim())
    )
    if (inTitle) score += 25
  }

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0) {
    const inDesc = roleKeywords.some((kw) =>
      descLower.includes(kw.toLowerCase().trim())
    )
    if (inDesc) score += 15
  }

  // +15 if job.location matches preferredLocations
  if (preferredLocations.length > 0 && job.location) {
    if (preferredLocations.includes(job.location)) score += 15
  }

  // +10 if job.mode matches preferredMode
  if (preferredMode.length > 0 && job.mode) {
    if (preferredMode.includes(job.mode)) score += 10
  }

  // +10 if job.experience matches experienceLevel
  if (experienceLevel && job.experience) {
    if (job.experience === experienceLevel) score += 10
  }

  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0 && job.skills && job.skills.length > 0) {
    const jobSkillsLower = job.skills.map((s) => (s || '').toLowerCase())
    const hasOverlap = userSkills.some((us) => {
      const u = us.toLowerCase().trim()
      return jobSkillsLower.some((js) => js.includes(u) || u.includes(js))
    })
    if (hasOverlap) score += 15
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo != null && job.postedDaysAgo <= 2) {
    score += 5
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5
  }

  return Math.min(score, 100)
}

function parseCommaList(str) {
  if (!str || typeof str !== 'string') return []
  return str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

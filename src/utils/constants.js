import { JOBS } from '../data/jobs'

export const LOCATIONS = [...new Set(JOBS.map((j) => j.location))].sort()
export const MODES = ['Remote', 'Hybrid', 'Onsite']
export const EXPERIENCE_LEVELS = ['Fresher', '0-1', '1-3', '3-5']

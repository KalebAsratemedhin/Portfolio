import { Experience } from '../types/experience'
import { educationData, workExperienceData } from '../data/portfolio'

const byMostRecent = (a: Experience, b: Experience) =>
  new Date(b.from).getTime() - new Date(a.from).getTime()

export function getExperiences(): Experience[] {
  return [...workExperienceData, ...educationData].sort(byMostRecent)
}

export function getWorkExperiences(): Experience[] {
  return [...workExperienceData].sort(byMostRecent)
}

export function getEducations(): Experience[] {
  return [...educationData].sort(byMostRecent)
}

/** The ongoing role, or the most recent one if none is ongoing. */
export function getCurrentRole(): Experience | undefined {
  const work = getWorkExperiences()
  return work.find((w) => !w.to) ?? work[0]
}

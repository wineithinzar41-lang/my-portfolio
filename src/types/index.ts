export type SectionId =
  | 'home'
  | 'about'
  | 'education'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export type SocialIcon = 'email' | 'github' | 'linkedin' | 'facebook'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
}

export interface FocusArea {
  title: string
  description: string
  icon: 'code' | 'network' | 'cpu'
  tags: string[]
}

export interface Profile {
  name: string
  firstName: string
  heading: string
  role: string
  location: string
  email: string
  github: string
  linkedin: string
  facebook: string
  photo: string
  intro: string
  heroDescription: string
  statusLabel: string
  footerDescription: string
  focusAreas: FocusArea[]
}

export interface EducationEntry {
  institution: string
  major: string
  currentYear: string
  startYear: string
  expectedGraduation: string
  achievement: string
  description: string
  learningAreas: string[]
}

export interface ExperienceEntry {
  id: string
  organization: string
  position: string
  duration: string
  type: string
  description: string
  highlights: string[]
  technologies: string[]
  relatedProjects: string[]
}

export type SkillLevel = 'Advanced' | 'Intermediate' | 'Beginner'

export interface SkillTier {
  id: string
  level: SkillLevel
  description: string
  items: string[]
}

export interface SkillSpotlight {
  id: string
  title: string
  description: string
  icon: 'stack' | 'hardware'
  items: string[]
}

export type ProjectCategory =
  | 'Web Development'
  | 'Full-Stack'
  | 'Hardware / IoT'
  | 'Other'

export type ProjectCover = 'recycle' | 'coffee' | 'wallet' | 'hackathon' | 'restaurant'

export interface Project {
  id: string
  name: string
  description: string
  about: string
  category: ProjectCategory
  cover: ProjectCover
  role: string
  tech: string[]
  features: string[]
  sourceUrl: string
  demoUrl?: string
}

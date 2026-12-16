import type { LucideIcon } from 'lucide-react'
import {
  Coffee,
  Recycle,
  Sparkles,
  UtensilsCrossed,
  WalletCards,
} from 'lucide-react'
import type { Project, ProjectCover as CoverKey } from '../../types'

interface CoverTheme {
  word: string
  icon: LucideIcon
  background: string
  glow: string
}

const themes: Record<CoverKey, CoverTheme> = {
  recycle: {
    word: 'Materials → Products',
    icon: Recycle,
    background:
      'linear-gradient(135deg, #0d3b34 0%, #0a231f 55%, #071411 100%)',
    glow: 'rgba(52, 211, 153, 0.34)',
  },
  coffee: {
    word: 'Slow mornings',
    icon: Coffee,
    background:
      'linear-gradient(135deg, #462510 0%, #29150c 55%, #120a06 100%)',
    glow: 'rgba(245, 185, 113, 0.32)',
  },
  wallet: {
    word: 'Move money',
    icon: WalletCards,
    background:
      'linear-gradient(135deg, #2d1a63 0%, #181033 55%, #0a0718 100%)',
    glow: 'rgba(139, 92, 246, 0.4)',
  },
  hackathon: {
    word: 'Build fast',
    icon: Sparkles,
    background:
      'linear-gradient(135deg, #0c314f 0%, #0a2033 55%, #061019 100%)',
    glow: 'rgba(34, 211, 238, 0.3)',
  },
  restaurant: {
    word: 'Made with love',
    icon: UtensilsCrossed,
    background:
      'linear-gradient(135deg, #471a2b 0%, #2b101a 55%, #15070d 100%)',
    glow: 'rgba(244, 114, 182, 0.28)',
  },
}

interface ProjectCoverProps {
  project: Project
  className?: string
}

export function ProjectCover({ project, className = '' }: ProjectCoverProps) {
  const theme = themes[project.cover]
  const Icon = theme.icon

  return (
    <div
      role="img"
      aria-label={`${project.name} project cover — ${project.category} project built with ${project.tech.slice(0, 3).join(', ')}`}
      className={`relative aspect-[16/10] overflow-hidden ${className}`}
      style={{ background: theme.background }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-20 h-64 w-64 rounded-full blur-3xl"
        style={{ background: theme.glow }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)',
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div aria-hidden="true" className="flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/12" />
          </div>
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/45">
            {project.category}
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute h-40 w-40 rounded-full border border-white/8"
          />
          <span
            aria-hidden="true"
            className="absolute h-28 w-28 rounded-full border border-white/12"
          />
          <span
            aria-hidden="true"
            className="absolute h-28 w-28 rounded-full bg-white/5 blur-xl"
          />
          <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white/90 shadow-2xl backdrop-blur-sm">
            <Icon size={32} strokeWidth={1.4} />
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 px-4 pb-4">
          <span className="font-serif text-[1.6rem] italic leading-none text-white/90 sm:text-[1.75rem]">
            {theme.word}
          </span>
          <span className="text-right text-[9px] font-medium uppercase tracking-[0.16em] text-white/45">
            {project.tech.slice(0, 2).join(' · ')}
          </span>
        </div>
      </div>
    </div>
  )
}

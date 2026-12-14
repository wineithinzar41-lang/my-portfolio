import { Eye } from 'lucide-react'
import type { Project } from '../../types'
import { GithubIcon } from '../ui/BrandIcon'
import { ProjectCover } from './ProjectCover'

interface ProjectCardProps {
  project: Project
  onViewDetails: (project: Project) => void
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const visibleTech = project.tech.slice(0, 4)
  const extraTech = project.tech.length - visibleTech.length

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-card/60 hover:shadow-[var(--shadow-card)]">
      <div className="overflow-hidden border-b border-line">
        <ProjectCover
          project={project}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-text">
          {project.name}
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <p className="mt-2 text-[11px] leading-relaxed text-muted-strong">
          <span className="font-semibold text-accent-soft">My role:</span>{' '}
          {project.role}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-surface/80 px-2 py-1 text-[10px] font-medium text-muted"
            >
              {tech}
            </span>
          ))}
          {extraTech > 0 ? (
            <span className="rounded-md border border-line bg-surface/80 px-2 py-1 text-[10px] font-medium text-muted">
              +{extraTech}
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-text px-4 py-2.5 text-xs font-semibold text-bg transition-colors hover:bg-text/90"
          >
            <Eye size={14} />
            View details
          </button>
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface/60 text-muted transition-colors hover:border-accent/50 hover:text-text"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </div>
    </article>
  )
}

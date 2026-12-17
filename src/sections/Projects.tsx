import { useCallback, useState } from 'react'
import { ArrowUpRight, CircuitBoard } from 'lucide-react'
import {
  projectCategories,
  projects,
  type ProjectFilter,
} from '../data/projects'
import { profile } from '../data/profile'
import type { Project } from '../types'
import { Container } from '../components/layout/Container'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectModal } from '../components/projects/ProjectModal'
import { Reveal } from '../components/ui/Reveal'
import { SectionCrossLinks } from '../components/ui/SectionCrossLinks'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const closeModal = useCallback(() => setSelected(null), [])

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter)

  return (
    <section
      id="projects"
      className="relative border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title={
                <>
                  Projects built to{' '}
                  <span className="font-serif font-normal italic text-accent-soft">
                    solve something.
                  </span>
                </>
              }
              description="Verified public repositories from my GitHub profile. Every project links directly to its source."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card/60 px-4 py-2.5 text-xs font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent-soft"
            >
              View GitHub profile
              <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-1.5"
          >
            {projectCategories.map((category) => {
              const isActive = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3.5 py-2 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'border-accent/40 bg-accent/15 text-text'
                      : 'border-line bg-card/40 text-muted hover:border-line-strong hover:text-text'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </Reveal>

        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <Reveal key={project.id} className="h-full">
                <ProjectCard project={project} onViewDetails={setSelected} />
              </Reveal>
            ))}

            {filter === 'All' ? (
              <Reveal delay={0.05} className="h-full">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-dashed border-line bg-card/20 p-6 transition-colors hover:border-accent/40 hover:bg-card/40"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-accent-soft">
                      <ArrowUpRight size={19} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-text">
                      More on GitHub
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Explore the rest of my public repositories, experiments,
                      and learning projects.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft">
                    github.com/wineithinzar41-lang
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </Reveal>
            ) : null}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-card/30 px-6 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface text-cyan">
              <CircuitBoard size={21} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-text">
              No public {filter} repositories yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              My embedded work with ESP32 and Arduino is hands-on project
              experience. There is no public repository in this category yet,
              so nothing is listed here.
            </p>
            <a
              href="#experience"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft hover:text-text"
            >
              See project experience
              <ArrowUpRight size={14} />
            </a>
          </div>
        )}

        <ProjectModal project={selected} onClose={closeModal} />

        <SectionCrossLinks
          ariaLabel="Related sections from Projects"
          links={[
            { href: '#skills', label: 'Skills' },
            { href: '#education', label: 'Education' },
            { href: '#experience', label: 'Experience' },
            { href: '#about', label: 'About' },
          ]}
        />
      </Container>
    </section>
  )
}

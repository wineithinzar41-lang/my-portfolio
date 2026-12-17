import {
  CheckCircle2,
  Clock3,
  FolderGit2,
  UsersRound,
} from 'lucide-react'
import { experience } from '../data/experience'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionCrossLinks } from '../components/ui/SectionCrossLinks'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Experience"
              title={
                <>
                  Leadership through{' '}
                  <span className="font-serif font-normal italic text-accent-soft">
                    projects.
                  </span>
                </>
              }
              description="Collaborative project experience, not a corporate role — built around team projects, hackathons, and hands-on hardware work."
            />
          </Reveal>

          <div className="grid gap-4">
            {experience.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.08}>
                <article className="relative overflow-hidden rounded-3xl border border-line bg-card/40 p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/[0.08] blur-3xl"
                  />

                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                      <UsersRound size={13} />
                      {entry.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <Clock3 size={13} />
                      {entry.duration}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-xl font-semibold tracking-[-0.025em] text-text sm:text-2xl">
                    {entry.organization}
                  </h3>
                  <p className="relative mt-1 text-sm font-medium text-accent-soft">
                    {entry.position}
                  </p>

                  <p className="relative mt-5 max-w-2xl text-sm leading-relaxed text-muted-strong">
                    {entry.description}
                  </p>

                  <ul className="relative mt-5 space-y-2.5">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-emerald"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-6 border-t border-line pt-5">
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                      Technologies
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface/80 px-2.5 py-1.5 text-[11px] font-medium text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative mt-5">
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                      Related projects
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {entry.relatedProjects.map((project) => (
                        <span
                          key={project}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[11px] font-medium text-muted-strong"
                        >
                          <FolderGit2 size={12} className="text-cyan" />
                          {project}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <SectionCrossLinks
          ariaLabel="Related sections from Experience"
          links={[
            { href: '#education', label: 'Education' },
            { href: '#projects', label: 'Projects' },
            { href: '#skills', label: 'Skills' },
            { href: '#about', label: 'About' },
          ]}
        />
      </Container>
    </section>
  )
}

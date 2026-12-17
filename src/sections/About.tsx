import type { ComponentType } from 'react'
import { ArrowUpRight, Code2, Cpu, Network } from 'lucide-react'
import { education } from '../data/education'
import { profile } from '../data/profile'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const iconMap: Record<
  string,
  ComponentType<{ size?: number; className?: string }>
> = {
  code: Code2,
  network: Network,
  cpu: Cpu,
}

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="About Ei Thinzar Win"
              title={
                <>
                  A developer building{' '}
                  <span className="font-serif font-normal italic text-accent-soft">
                    across the stack.
                  </span>
                </>
              }
            />

            <div className="mt-8 rounded-2xl border border-line bg-card/40 p-6 sm:p-7">
              <p className="text-pretty text-[15px] leading-[1.85] text-muted-strong">
                {profile.intro}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-[11px] font-medium text-accent-soft">
                  Third-year student
                </span>
                <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium text-muted">
                  {profile.location}
                </span>
                <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium text-muted">
                  Software + Hardware
                </span>
              </div>

              <h3 className="mt-6 border-t border-line pt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
                At a glance
              </h3>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Role
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-text">
                    {profile.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-text">
                    {profile.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Education
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-text">
                    {education.currentYear} · {education.major},{' '}
                    {education.institution}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Focus
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-text">
                    Full-stack web, networking, and embedded/IoT
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-line pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
                    Explore the portfolio
                  </h3>
                  <a
                    href="/about/"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent-soft transition-colors hover:text-text"
                  >
                    Read the full About page
                    <ArrowUpRight size={13} />
                  </a>
                </div>
                <nav
                  aria-label="Explore portfolio sections"
                  className="mt-3 grid gap-2 sm:grid-cols-2"
                >
                  {[
                    { href: '#education', label: 'Education' },
                    { href: '#experience', label: 'Experience' },
                    { href: '#projects', label: 'Projects' },
                    { href: '#skills', label: 'Skills' },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center justify-between gap-2 rounded-lg border border-line bg-surface/70 px-3 py-2 text-xs font-medium text-muted-strong transition-colors hover:border-accent/40 hover:text-text"
                    >
                      {link.label}
                      <ArrowUpRight size={13} className="text-accent-soft" />
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {profile.focusAreas.map((area, index) => {
              const Icon = iconMap[area.icon] ?? Code2
              return (
                <Reveal key={area.title} delay={index * 0.08}>
                  <article className="group relative overflow-hidden rounded-2xl border border-line bg-card/40 p-5 transition-colors duration-300 hover:border-accent/35 hover:bg-card/65 sm:p-7">
                    <span
                      aria-hidden="true"
                      className="absolute right-5 top-4 font-serif text-3xl italic text-text/[0.06] transition-colors group-hover:text-text/[0.1]"
                    >
                      0{index + 1}
                    </span>

                    <div className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent-soft transition-colors group-hover:border-accent/40">
                        <Icon size={19} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold tracking-[-0.015em] text-text sm:text-[17px]">
                          {area.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                          {area.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {area.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-line bg-surface/80 px-2 py-1 text-[10px] font-medium text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

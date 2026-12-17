import { Award, CalendarDays, GraduationCap } from 'lucide-react'
import { education } from '../data/education'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionCrossLinks } from '../components/ui/SectionCrossLinks'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Education"
              title={
                <>
                  An academic{' '}
                  <span className="font-serif font-normal italic text-accent-soft">
                    foundation.
                  </span>
                </>
              }
              description="Currently studying Computer Technology while building practical software and hardware projects."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-4 py-2 text-[11px] font-medium text-muted">
              <CalendarDays size={14} className="text-accent-soft" />
              {education.startYear} — {education.expectedGraduation} expected
            </span>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-card/40">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
            />

            <div className="relative grid lg:grid-cols-[0.72fr_1.28fr]">
              <div className="border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
                  Timeline
                </p>

                <div className="mt-8 flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="h-3 w-3 rounded-full bg-accent shadow-[0_0_18px_rgba(139,92,246,0.75)]" />
                    <span className="my-2 h-20 w-px bg-gradient-to-b from-accent/70 via-line to-cyan/40" />
                    <span className="h-3 w-3 rounded-full border border-cyan/60 bg-bg" />
                  </div>
                  <div className="flex flex-col justify-between py-0.5">
                    <div>
                      <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-text">
                        {education.startYear}
                      </p>
                      <p className="mt-1 text-xs text-muted">Started</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-text">
                        {education.expectedGraduation}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Expected graduation
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-3 py-1.5 text-[11px] font-medium text-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  {education.currentYear} · In progress
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-accent-soft">
                      <GraduationCap size={22} />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.025em] text-text sm:text-2xl">
                        {education.institution}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Major: {education.major}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/25 bg-amber/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber">
                    <Award size={13} />
                    {education.achievement}
                  </span>
                </div>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
                  {education.description}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-line bg-surface/70 p-3.5">
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Current year
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.currentYear}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-line bg-surface/70 p-3.5">
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Start year
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.startYear}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-line bg-surface/70 p-3.5">
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Graduation
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.expectedGraduation}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-line bg-surface/70 p-3.5">
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Achievement
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.achievement}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 border-t border-line pt-5">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                    Relevant learning areas
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {education.learningAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-line bg-surface/80 px-2.5 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-accent/30 hover:text-text"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <SectionCrossLinks
          ariaLabel="Related sections from Education"
          links={[
            { href: '#experience', label: 'Experience' },
            { href: '#projects', label: 'Projects' },
            { href: '#skills', label: 'Skills' },
            { href: '#about', label: 'About' },
          ]}
        />
      </Container>
    </section>
  )
}

import type { ComponentType } from 'react'
import { Code2, Cpu, Sparkles } from 'lucide-react'
import { skillSpotlights, skillTiers } from '../data/skills'
import type { SkillLevel } from '../types'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionCrossLinks } from '../components/ui/SectionCrossLinks'
import { SectionHeading } from '../components/ui/SectionHeading'

const spotlightIcons: Record<
  string,
  ComponentType<{ size?: number; className?: string }>
> = {
  stack: Code2,
  hardware: Cpu,
}

const levelTone: Record<
  SkillLevel,
  { badge: string; dot: string; glow: string }
> = {
  Advanced: {
    badge: 'border-accent/30 bg-accent/10 text-accent-soft',
    dot: 'bg-accent shadow-[0_0_14px_rgba(139,92,246,0.65)]',
    glow: 'bg-accent/[0.06]',
  },
  Intermediate: {
    badge: 'border-cyan/30 bg-cyan/10 text-cyan',
    dot: 'bg-cyan shadow-[0_0_14px_rgba(34,211,238,0.55)]',
    glow: 'bg-cyan/[0.05]',
  },
  Beginner: {
    badge: 'border-amber/30 bg-amber/10 text-amber',
    dot: 'bg-amber shadow-[0_0_14px_rgba(245,185,113,0.55)]',
    glow: 'bg-amber/[0.05]',
  },
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Technical skills"
              title={
                <>
                  A toolkit for software{' '}
                  <span className="font-serif font-normal italic text-accent-soft">
                    and hardware.
                  </span>
                </>
              }
              description="Grouped by proficiency level. No percentages or invented scores — just the technologies I actually use."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/50 px-4 py-2 text-[11px] font-medium text-muted">
              <Sparkles size={13} className="text-accent-soft" />
              Self-reported proficiency
            </span>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {skillSpotlights.map((spotlight, index) => {
            const Icon = spotlightIcons[spotlight.icon] ?? Code2
            return (
              <Reveal key={spotlight.id} delay={index * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card/40 p-6 transition-colors duration-300 hover:border-accent/35 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-accent/[0.09] blur-3xl"
                  />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-accent-soft transition-colors group-hover:border-accent/40">
                      <Icon size={21} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-text">
                        {spotlight.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                        {spotlight.description}
                      </p>
                    </div>
                  </div>
                  <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-line pt-5">
                    {spotlight.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-surface/80 px-2.5 py-1.5 text-[11px] font-medium text-muted-strong"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-4">
          <div className="overflow-hidden rounded-2xl border border-line bg-card/30">
            {skillTiers.map((tier) => {
              const tone = levelTone[tier.level]
              return (
                <div
                  key={tier.id}
                  className="relative grid border-t border-line first:border-t-0 md:grid-cols-[230px_1fr]"
                >
                  <div className="relative border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full blur-3xl ${tone.glow}`}
                    />
                    <div className="relative flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${tone.dot}`}
                      />
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${tone.badge}`}
                      >
                        {tier.level}
                      </span>
                    </div>
                    <p className="relative mt-3 text-xs leading-relaxed text-muted">
                      {tier.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap content-center gap-1.5 p-5 sm:p-6">
                    {tier.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-surface/70 px-2.5 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-text"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        <SectionCrossLinks
          ariaLabel="Related sections from Skills"
          links={[
            { href: '#projects', label: 'Projects' },
            { href: '#education', label: 'Education' },
            { href: '#experience', label: 'Experience' },
            { href: '#about', label: 'About' },
          ]}
        />
      </Container>
    </section>
  )
}

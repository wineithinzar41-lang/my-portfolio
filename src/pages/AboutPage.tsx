import type { ComponentType } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  UsersRound,
} from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { Reveal } from '../components/ui/Reveal'
import { SectionCrossLinks } from '../components/ui/SectionCrossLinks'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SocialLinks } from '../components/ui/SocialLinks'
import { education } from '../data/education'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillTiers } from '../data/skills'

const iconMap: Record<
  string,
  ComponentType<{ size?: number; className?: string }>
> = {
  code: Code2,
  network: Network,
  cpu: Cpu,
}

const homeLinks = [
  { href: '/#about', label: 'About overview' },
  { href: '/#education', label: 'Education' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
]

export function AboutPage() {
  return (
    <div className="relative flex min-h-svh flex-col bg-bg text-text">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar basePath="/" />
      <main id="main" className="relative flex-1 pt-[72px]">
        <section className="relative overflow-hidden border-b border-line py-16 sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hero-grid"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-accent/[0.1] blur-3xl"
          />

          <Container className="relative">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-[11px] font-medium text-muted"
            >
              <a
                href="/"
                className="transition-colors hover:text-text"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-muted-strong">
                About
              </span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-soft">
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-gradient-to-r from-accent to-transparent"
                  />
                  About Ei Thinzar Win
                </p>
                <h1 className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-text sm:text-4xl lg:text-[3.2rem]">
                  Ei Thinzar Win —{' '}
                  <span className="font-serif font-normal italic tracking-[-0.01em] text-accent-soft">
                    Full-Stack Developer &amp; Networking Engineer
                  </span>{' '}
                  in Myanmar
                </h1>
                <p className="mt-5 max-w-xl text-pretty text-[15px] leading-[1.85] text-muted-strong">
                  {profile.intro}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="font-medium text-text">{profile.role}</span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-muted/60"
                  />
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin size={14} className="text-accent-soft" />
                    {profile.location}
                  </span>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-text px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-text/90"
                  >
                    <Mail size={15} />
                    Email me
                  </a>
                  <a
                    href="/#projects"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-card/40 px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:bg-card"
                  >
                    View projects
                    <ArrowUpRight size={15} className="text-accent-soft" />
                  </a>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-6">
                  <SocialLinks />
                  <p className="text-xs leading-relaxed text-muted">
                    Official profiles: GitHub, LinkedIn, and Facebook.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-3xl border border-line bg-card/40 p-5 shadow-[var(--shadow-card)] sm:p-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={profile.photo}
                      srcSet="/images/profile-512.jpg 512w, /images/profile-768.jpg 768w, /images/profile-1080.jpg 1080w, /images/profile.jpg 1612w"
                      sizes="96px"
                      alt="Portrait of Ei Thinzar Win, Full-Stack Developer and Networking Engineer"
                      width={1612}
                      height={2560}
                      className="h-20 w-20 shrink-0 rounded-2xl border border-line object-cover object-[50%_28%]"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                        Professional identity
                      </p>
                      <p className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-text">
                        {profile.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {profile.role}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Full name
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-text">
                        {profile.name}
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
                        Email
                      </dt>
                      <dd className="mt-1.5 break-all text-sm font-medium text-text">
                        <a
                          href={`mailto:${profile.email}`}
                          className="transition-colors hover:text-accent-soft"
                        >
                          {profile.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Official website
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-text">
                        <a
                          href="https://ei-thinzar-win.vercel.app/"
                          className="transition-colors hover:text-accent-soft"
                        >
                          ei-thinzar-win.vercel.app
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Education
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-text">
                        {education.currentYear}, {education.major} —{' '}
                        {education.institution}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Experience
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-text">
                        {experience[0].position},{' '}
                        {experience[0].organization}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <section className="relative border-b border-line py-16 sm:py-20 lg:py-24">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Professional identity"
                title={
                  <>
                    Who I am and{' '}
                    <span className="font-serif font-normal italic text-accent-soft">
                      what I focus on.
                    </span>
                  </>
                }
                description="This is the detailed About page for Ei Thinzar Win's personal portfolio. It summarizes my background, education, project experience, and technical focus using information from my own work and studies."
              />
            </Reveal>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {profile.focusAreas.map((area, index) => {
                const Icon = iconMap[area.icon] ?? Code2
                return (
                  <Reveal key={area.title} delay={index * 0.06}>
                    <article className="h-full rounded-2xl border border-line bg-card/40 p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-accent-soft">
                        <Icon size={19} />
                      </span>
                      <h3 className="mt-4 text-base font-semibold tracking-[-0.015em] text-text">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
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
                    </article>
                  </Reveal>
                )
              })}
            </div>

            <Reveal className="mt-4">
              <div className="rounded-2xl border border-line bg-card/40 p-6 sm:p-7">
                <h3 className="text-base font-semibold tracking-[-0.015em] text-text">
                  Career goals
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                  My goal is to become a versatile Full-Stack Developer and
                  Networking Engineer by continuously improving my software
                  development skills, exploring emerging technologies, and
                  building meaningful hardware and IoT solutions. I am open to
                  collaboration and learning opportunities that help me
                  contribute to practical, real-world projects.
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        <section
          id="education"
          className="relative scroll-mt-24 border-b border-line py-16 sm:py-20 lg:py-24"
        >
          <Container>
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
                description={education.description}
              />
            </Reveal>

            <Reveal className="mt-8" delay={0.06}>
              <div className="rounded-3xl border border-line bg-card/40 p-6 sm:p-8">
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
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-3 py-1.5 text-[11px] font-medium text-emerald">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                    {education.currentYear} · In progress
                  </span>
                </div>

                <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-line bg-surface/70 p-3.5">
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Started
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.startYear}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-line bg-surface/70 p-3.5">
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Expected graduation
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.expectedGraduation}
                    </dd>
                  </div>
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
                      Achievement
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">
                      {education.achievement}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-line pt-5">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                    Relevant learning areas
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {education.learningAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-line bg-surface/80 px-2.5 py-1.5 text-[11px] font-medium text-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="/#education"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft transition-colors hover:text-text"
                >
                  View Education section on the portfolio
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          </Container>
        </section>

        <section
          id="experience"
          className="relative scroll-mt-24 border-b border-line py-16 sm:py-20 lg:py-24"
        >
          <Container>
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

            <div className="mt-8 grid gap-4">
              {experience.map((entry, index) => (
                <Reveal key={entry.id} delay={index * 0.06}>
                  <article className="rounded-3xl border border-line bg-card/40 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                        <UsersRound size={13} />
                        {entry.type}
                      </span>
                      <span className="text-xs text-muted">{entry.duration}</span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-text sm:text-2xl">
                      {entry.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent-soft">
                      {entry.position}
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-strong">
                      {entry.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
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

                    <div className="mt-6 border-t border-line pt-5">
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

                    <a
                      href="/#experience"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft transition-colors hover:text-text"
                    >
                      View Experience section on the portfolio
                      <ArrowUpRight size={14} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section
          id="projects"
          className="relative scroll-mt-24 border-b border-line py-16 sm:py-20 lg:py-24"
        >
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Projects"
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

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {projects.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.04}>
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-card/40 p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-text">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-muted-strong">
                      <span className="font-semibold text-text">Role:</span>{' '}
                      {project.role}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface/80 px-2 py-1 text-[10px] font-medium text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-5">
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft transition-colors hover:text-text"
                      >
                        View {project.name} on GitHub
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-line bg-card/20 p-5">
                <p className="max-w-2xl text-xs leading-relaxed text-muted">
                  My embedded work with ESP32 and Arduino is hands-on project
                  experience. No public repository for that work is listed yet,
                  so it is described under Experience rather than Projects.
                </p>
                <a
                  href="/#projects"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft transition-colors hover:text-text"
                >
                  View Projects section on the portfolio
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          </Container>
        </section>

        <section
          id="skills"
          className="relative scroll-mt-24 border-b border-line py-16 sm:py-20 lg:py-24"
        >
          <Container>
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
                description="Self-reported proficiency grouped by level. No percentages or invented scores — just the technologies I use and am learning."
              />
            </Reveal>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {skillTiers.map((tier, index) => (
                <Reveal key={tier.id} delay={index * 0.06}>
                  <article className="h-full rounded-2xl border border-line bg-card/40 p-6">
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-text">
                      {tier.level}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {tier.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tier.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-line bg-surface/80 px-2.5 py-1.5 text-[11px] font-medium text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-6">
              <a
                href="/#skills"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-soft transition-colors hover:text-text"
              >
                View Skills section on the portfolio
                <ArrowUpRight size={14} />
              </a>
            </Reveal>
          </Container>
        </section>

        <section className="relative py-16 sm:py-20 lg:py-24">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Official links"
                title={
                  <>
                    Contact and{' '}
                    <span className="font-serif font-normal italic text-accent-soft">
                      official profiles.
                    </span>
                  </>
                }
                description="The website and profile links below represent Ei Thinzar Win's professional portfolio identity."
              />
            </Reveal>

            <Reveal className="mt-8" delay={0.06}>
              <div className="grid gap-4 rounded-3xl border border-line bg-card/40 p-6 sm:p-8 lg:grid-cols-[1fr_1fr]">
                <div>
                  <h3 className="text-sm font-semibold text-text">Contact</h3>
                  <ul className="mt-4 space-y-3 text-sm text-muted">
                    <li>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Email
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-1 inline-flex items-center gap-2 font-medium text-text transition-colors hover:text-accent-soft"
                      >
                        <Mail size={14} className="text-accent-soft" />
                        {profile.email}
                      </a>
                    </li>
                    <li>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Location
                      </span>
                      <span className="mt-1 inline-flex items-center gap-2 font-medium text-text">
                        <MapPin size={14} className="text-accent-soft" />
                        {profile.location}
                      </span>
                    </li>
                    <li>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Website
                      </span>
                      <a
                        href="https://ei-thinzar-win.vercel.app/"
                        className="mt-1 inline-flex items-center gap-2 font-medium text-text transition-colors hover:text-accent-soft"
                      >
                        ei-thinzar-win.vercel.app
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-text">
                    Official profiles
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm">
                    <li>
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-text transition-colors hover:text-accent-soft"
                      >
                        GitHub — wineithinzar41-lang
                        <ArrowUpRight size={13} />
                      </a>
                    </li>
                    <li>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-text transition-colors hover:text-accent-soft"
                      >
                        LinkedIn — Ei Thinzar Win
                        <ArrowUpRight size={13} />
                      </a>
                    </li>
                    <li>
                      <a
                        href={profile.facebook}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-text transition-colors hover:text-accent-soft"
                      >
                        Facebook — Ei Thinzar Win
                        <ArrowUpRight size={13} />
                      </a>
                    </li>
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    All information on this page is based on my own projects,
                    coursework, and experience. No degrees, certifications, or
                    employment beyond what is listed here are claimed.
                  </p>
                </div>
              </div>
            </Reveal>

            <SectionCrossLinks
              ariaLabel="Portfolio section links"
              links={homeLinks}
            />
          </Container>
        </section>
      </main>
      <Footer basePath="/" />
    </div>
  )
}

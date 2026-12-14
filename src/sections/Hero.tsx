import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Mail,
  MapPin,
} from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { Container } from '../components/layout/Container'
import { SocialLinks } from '../components/ui/SocialLinks'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const [photoFailed, setPhotoFailed] = useState(false)
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 700], [0, 34])

  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
  }

  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-cyan/[0.055] blur-3xl animate-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/[0.11] blur-3xl animate-drift [animation-delay:-6s]"
      />

      <Container className="relative grid gap-8 pb-10 pt-12 sm:gap-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-10 lg:gap-y-7 lg:pb-14 lg:pt-16">
        <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-strong backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
              </span>
              {profile.statusLabel}
            </span>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.05, ease: 'easeOut' }}
            className="mt-7 text-sm font-medium tracking-[-0.01em] text-muted-strong sm:text-base"
          >
            Hi, I&apos;m{' '}
            <span className="font-semibold text-text">{profile.name}</span>.
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="mt-3 max-w-2xl text-balance font-display text-[2.55rem] font-semibold leading-[0.99] tracking-[-0.05em] text-text sm:text-[3.4rem] lg:text-[4.1rem]"
          >
            Building{' '}
            <span className="text-gradient">Digital Experiences</span>{' '}
            <span className="text-muted-strong">&amp;</span>{' '}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-accent-soft">
              Connecting Ideas.
            </span>
          </motion.h1>
        </div>

        <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.17, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] sm:text-sm"
          >
            <span className="font-medium text-text">{profile.role}</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-muted/60"
            />
            <span className="inline-flex items-center gap-1.5 text-muted">
              <MapPin size={13} className="text-accent-soft" />
              {profile.location}
            </span>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.23, ease: 'easeOut' }}
            className="mt-5 max-w-lg text-pretty text-[15px] leading-relaxed text-muted"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-text px-5 py-3 text-sm font-semibold text-bg shadow-[var(--shadow-button)] transition-all duration-200 hover:bg-text/90 hover:shadow-accent/10"
            >
              Explore My Projects
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-card/40 px-5 py-3 text-sm font-semibold text-text transition-colors duration-200 hover:border-accent/50 hover:bg-card"
            >
              <Mail size={15} className="text-accent-soft" />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.37, ease: 'easeOut' }}
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6"
          >
            <SocialLinks />
            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-line sm:block"
            />
            <p className="max-w-[15rem] text-xs leading-relaxed text-muted">
              Find my work on GitHub and connect with me on LinkedIn.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: 'easeOut' }}
          className="order-2 relative mx-auto w-full max-w-[460px] lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle_at_52%_42%,rgba(139,92,246,0.2),transparent_66%)] blur-2xl"
          />

          <motion.div
            style={reduceMotion ? undefined : { y: photoY }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rotate-[-3.5deg] rounded-[2.35rem] border border-line bg-text/[0.02]"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rotate-[3.5deg] rounded-[2.35rem] border border-accent/20"
            />

            <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-surface p-2 shadow-[var(--shadow-photo)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-surface">
                {photoFailed ? (
                  <div
                    aria-live="polite"
                    className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-line bg-card font-serif text-4xl italic text-accent-soft">
                      EW
                    </div>
                    <p className="text-sm font-medium text-text">
                      Profile photo unavailable
                    </p>
                    <p className="max-w-[16rem] text-xs leading-relaxed text-muted">
                      The portrait image could not be loaded, so a neutral
                      monogram is shown instead.
                    </p>
                  </div>
                ) : (
                  <img
                    src={profile.photo}
                    srcSet="/images/profile-512.jpg 512w, /images/profile-768.jpg 768w, /images/profile-1080.jpg 1080w, /images/profile.jpg 1612w"
                    sizes="(min-width: 1024px) 520px, (min-width: 640px) 440px, 90vw"
                    alt="Portrait of Ei Thinzar Win, Full-Stack Developer and Networking Engineer"
                    width={1612}
                    height={2560}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out hover:scale-[1.025]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-white/55">
                      Portfolio / 2026
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {profile.name}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-12 hidden items-center gap-2.5 rounded-2xl border border-line-strong bg-surface/90 px-3.5 py-3 shadow-[var(--shadow-float)] backdrop-blur-md sm:flex lg:-left-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
                <Code2 size={17} />
              </span>
              <span>
                <span className="block text-[11px] font-semibold text-text">
                  Full-Stack
                </span>
                <span className="mt-0.5 block text-[10px] text-muted">
                  React · TypeScript
                </span>
              </span>
            </div>

            <div className="animate-float-slow absolute -right-3 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-line-strong bg-surface/90 px-3.5 py-3 shadow-[var(--shadow-float)] backdrop-blur-md sm:flex lg:-right-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <Cpu size={17} />
              </span>
              <span>
                <span className="block text-[11px] font-semibold text-text">
                  Hardware / IoT
                </span>
                <span className="mt-0.5 block text-[10px] text-muted">
                  ESP32 · Arduino
                </span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      <div className="relative hidden flex-col items-center gap-2 pb-8 lg:flex">
        <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-muted/70">
          Scroll
        </span>
        <span
          aria-hidden="true"
          className="relative h-9 w-px overflow-hidden bg-line"
        >
          <span className="animate-scroll-dot absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent-soft" />
        </span>
        <ArrowDown size={12} className="text-muted/50" aria-hidden="true" />
      </div>
    </section>
  )
}

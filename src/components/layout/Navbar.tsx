import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems, sectionIds } from '../../data/site'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useTheme } from '../../hooks/useTheme'
import { GithubIcon } from '../ui/BrandIcon'
import { Logo } from '../ui/Logo'
import { SocialLinks } from '../ui/SocialLinks'
import { Container } from './Container'

interface NavbarProps {
  basePath?: string
}

export function Navbar({ basePath = '' }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const isHomePage = basePath === ''
  const reduceMotion = useReducedMotion()
  const { theme, toggleTheme } = useTheme()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })

  useScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const media = window.matchMedia('(min-width: 1024px)')
    const onMediaChange = () => {
      if (media.matches) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onMediaChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onMediaChange)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gradient-to-r from-accent via-accent-soft to-cyan"
      />

      <div
        className={`border-b transition-colors duration-300 ${
          scrolled || open
            ? 'border-line bg-bg/85 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <a
            href={`${basePath}#home`}
            onClick={() => setOpen(false)}
            aria-label={`${profile.name} — home`}
            className="flex min-w-0 items-center gap-2.5 rounded-full"
          >
            <Logo className="h-9 w-9 shrink-0" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold leading-none tracking-[-0.01em] text-text">
                {profile.name}
              </span>
              <span className="mt-1.5 hidden whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.22em] text-muted sm:block">
                Full-Stack · Networks
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/70 p-1 shadow-[var(--shadow-nav)] backdrop-blur-xl lg:flex"
          >
            {navItems.map((item) => {
              const isActive = isHomePage && active === item.id
              return (
                <a
                  key={item.id}
                  href={`${basePath}#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full border border-line bg-text/[0.06]"
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 30,
                      }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              title={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/60 text-muted transition-colors hover:border-accent/50 hover:bg-card hover:text-text"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, rotate: -35, scale: 0.7 }
                  }
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, rotate: 35, scale: 0.7 }
                  }
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  aria-hidden="true"
                  className="flex items-center justify-center"
                >
                  {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-card/60 text-muted transition-colors hover:border-accent/50 hover:text-text xl:inline-flex"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={`${basePath}#contact`}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-text px-4 py-2.5 text-xs font-semibold text-bg transition-colors hover:bg-text/90 sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/60 text-text transition-colors hover:border-accent/50 hover:bg-card lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[74px] z-40 overflow-y-auto bg-bg/[0.98] backdrop-blur-2xl lg:hidden"
          >
            <Container className="flex min-h-full flex-col py-6">
              <nav aria-label="Mobile primary" className="flex flex-col">
                {navItems.map((item, index) => {
                  const isActive = isHomePage && active === item.id
                  return (
                    <motion.a
                      key={item.id}
                      href={`${basePath}#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.03 * index,
                        duration: 0.25,
                        ease: 'easeOut',
                      }}
                      className="group flex items-center justify-between border-b border-line py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[10px] font-medium tabular-nums text-muted">
                          0{index + 1}
                        </span>
                        <span
                          className={`text-2xl font-medium tracking-[-0.02em] transition-colors ${
                            isActive
                              ? 'text-text'
                              : 'text-muted group-hover:text-text'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-muted transition-colors group-hover:text-accent-soft"
                      />
                    </motion.a>
                  )
                })}
              </nav>

              <div className="mt-auto pt-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
                  Get in touch
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-3 block text-lg font-medium text-text"
                >
                  {profile.email}
                </a>
                <SocialLinks className="mt-5" />
                <p className="mt-6 text-xs leading-relaxed text-muted">
                  {profile.statusLabel}
                  <br />
                  Based in {profile.location}.
                </p>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

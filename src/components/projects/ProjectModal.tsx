import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../../types'
import { useScrollLock } from '../../hooks/useScrollLock'
import { GithubIcon } from '../ui/BrandIcon'
import { ProjectCover } from './ProjectCover'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useScrollLock(project !== null)

  useEffect(() => {
    if (!project) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-5"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[94svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-[var(--shadow-modal)] sm:max-h-[90svh] sm:rounded-3xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
            >
              <X size={18} />
            </button>

            <div className="shrink-0 border-b border-line">
              <ProjectCover project={project} />
            </div>

            <div className="overflow-y-auto p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                  {project.category}
                </span>
                <span className="text-[11px] text-muted">
                  Public repository · verified
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl"
              >
                {project.name}
              </h3>

              <p
                id="project-modal-description"
                className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-strong"
              >
                {project.about}
              </p>

              <div className="mt-5">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  My role
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-strong">
                  {project.role}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Main features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <Check
                        size={14}
                        className="mt-1 shrink-0 text-emerald"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-card px-2.5 py-1.5 text-[11px] font-medium text-muted-strong"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-text px-4 py-2.5 text-xs font-semibold text-bg transition-colors hover:bg-text/90"
                >
                  <GithubIcon size={15} />
                  View source on GitHub
                  <ArrowUpRight size={13} />
                </a>
                <span className="text-[11px] leading-relaxed text-muted">
                  No live demo URL was verified for this repository.
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

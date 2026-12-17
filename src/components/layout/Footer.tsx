import { ArrowUp, Mail } from 'lucide-react'
import { navItems } from '../../data/site'
import { profile } from '../../data/profile'
import { Logo } from '../ui/Logo'
import { SocialLinks } from '../ui/SocialLinks'
import { Container } from './Container'

const currentYear = new Date().getFullYear()

interface FooterProps {
  basePath?: string
}

export function Footer({ basePath = '' }: FooterProps) {
  return (
    <footer className="relative border-t border-line bg-bg-soft">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px hairline"
      />
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
          <div className="max-w-sm">
            <a
              href={`${basePath}#home`}
              className="inline-flex items-center gap-2.5"
              aria-label={`${profile.name} — back to home`}
            >
              <Logo className="h-10 w-10" />
              <span className="text-base font-semibold tracking-tight text-text">
                {profile.name}
              </span>
            </a>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-accent-soft">
              {profile.role}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {profile.footerDescription}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent-soft"
            >
              <Mail size={15} className="text-accent-soft" />
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`${basePath}#${item.id}`}
                    className="text-sm text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/about/"
                  className="text-sm text-muted transition-colors hover:text-text"
                >
                  Full About page
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
              Connect
            </h2>
            <SocialLinks variant="inline" className="mt-4 flex-col items-start" />
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Based in {profile.location}.
              <br />
              Open to collaboration and learning opportunities.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="text-xs text-muted">
              Built with React, TypeScript &amp; Tailwind CSS.
            </p>
            <a
              href={`${basePath}#home`}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card/60 text-muted transition-colors hover:border-accent/50 hover:text-text"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

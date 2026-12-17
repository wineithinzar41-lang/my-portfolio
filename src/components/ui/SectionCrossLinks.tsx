import { ArrowUpRight } from 'lucide-react'

export interface CrossLink {
  href: string
  label: string
}

interface SectionCrossLinksProps {
  links: CrossLink[]
  ariaLabel?: string
  className?: string
}

export function SectionCrossLinks({
  links,
  ariaLabel = 'Related sections',
  className = '',
}: SectionCrossLinksProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={`mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6 ${className}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
        Related
      </span>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card/40 px-3 py-1.5 text-[11px] font-medium text-muted-strong transition-colors hover:border-accent/40 hover:text-text"
        >
          {link.label}
          <ArrowUpRight size={12} className="text-accent-soft" />
        </a>
      ))}
    </nav>
  )
}

import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  className?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}
    >
      <p
        className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-soft ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="h-px w-7 bg-gradient-to-r from-accent to-transparent"
        />
        {eyebrow}
      </p>
      <h2 className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-text sm:text-4xl lg:text-[2.9rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  )
}

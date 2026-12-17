import type { ComponentType } from 'react'
import { Mail } from 'lucide-react'
import { socialLinks } from '../../data/site'
import type { SocialIcon } from '../../types'
import { FacebookIcon, GithubIcon, LinkedinIcon } from './BrandIcon'

type IconComponent = ComponentType<{
  size?: number
  className?: string
}>

const iconMap: Record<SocialIcon, IconComponent> = {
  email: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
}

interface SocialLinksProps {
  className?: string
  variant?: 'icon' | 'inline'
  size?: number
}

export function SocialLinks({
  className = '',
  variant = 'icon',
  size = 17,
}: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = iconMap[link.icon]
        const external = link.href.startsWith('http')

        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(external
                ? { target: '_blank', rel: 'me noopener noreferrer' }
                : {})}
              aria-label={
                variant === 'icon'
                  ? `${link.label}${external ? ' (opens in a new tab)' : ''}`
                  : undefined
              }
              title={variant === 'icon' ? link.label : undefined}
              className={
                variant === 'icon'
                  ? 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/60 text-muted transition-colors duration-200 hover:border-accent/50 hover:bg-card hover:text-text'
                  : 'inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-text'
              }
            >
              <Icon size={size} />
              {variant === 'inline' ? <span>{link.label}</span> : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

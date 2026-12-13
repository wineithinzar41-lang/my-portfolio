import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
  id?: string
}

export function Container({ children, className = '', id }: ContainerProps) {
  return (
    <div id={id} className={`container-page ${className}`}>
      {children}
    </div>
  )
}

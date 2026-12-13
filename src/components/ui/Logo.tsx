interface LogoProps {
  className?: string
}

export function Logo({ className = 'h-9 w-9' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient
          id="logo-edge"
          x1="4"
          y1="4"
          x2="60"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#B49AFC" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient
          id="logo-fill"
          x1="12"
          y1="8"
          x2="52"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#181426" />
          <stop offset="1" stopColor="#0A0A10" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#logo-fill)" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="17"
        fill="none"
        stroke="url(#logo-edge)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <path
        d="M21 19v26M21 20h18M21 32h12M21 44h18"
        stroke="#F3F1EB"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="20" r="3" fill="#22D3EE" />
    </svg>
  )
}

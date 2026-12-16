import type { ReactNode } from 'react'

export default function Icon({
  name,
  className = '',
}: {
  name: 'arrow' | 'pin' | 'tune' | 'wheel' | 'up' | 'close' | 'menu'
  className?: string
}) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
    up: <path d="M12 20V4M6 10l6-6 6 6" />,
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    tune: (
      <>
        <path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10" />
        <circle cx="9" cy="6" r="2" />
        <circle cx="15" cy="12" r="2" />
        <circle cx="9" cy="18" r="2" />
      </>
    ),
    wheel: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="11" r="3" />
        <path d="m9 11-6-1m12 1 6-1m-9 4v7" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  }
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

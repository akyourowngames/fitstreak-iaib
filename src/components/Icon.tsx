export type IconName =
  | 'bolt'
  | 'flame'
  | 'walk'
  | 'run'
  | 'cycle'
  | 'sports'
  | 'yoga'
  | 'swim'
  | 'strength'
  | 'dance'
  | 'pencil'
  | 'trash'
  | 'plus'
  | 'minus'
  | 'x'
  | 'check'
  | 'trend'
  | 'target'
  | 'calendar'
  | 'clock'
  | 'sparkle'
  | 'note'
  | 'lock'
  | 'download'
  | 'reset'
  | 'search'
  | 'stamp'
  | 'trophy'
  | 'play'
  | 'pause'
  | 'flag'
  | 'alert'
  | 'arrow-right'
  | 'chevron-down'

import type { ReactNode } from 'react'

const paths: Record<IconName, ReactNode> = {
  bolt: <path d="M13.2 2.5 5 13.8h5.1L9 21.5l9.8-11.3h-5.2l.6-7.7Z" />,
  flame: (
    <path d="M12 2.8c.9 3.2 4.4 5.3 4.4 9a4.4 4.4 0 1 1-8.8 0c0-1.9 1-3.5 2.2-4.9.3 1.2.9 2.1 1.8 2.7.2-2.5.1-4.7.4-6.8Z" />
  ),
  walk: (
    <>
      <circle cx="13" cy="4.2" r="1.7" />
      <path d="M12.8 7.2 11 12l2.4 2.6.9 4.4M11 12l-2.4 2.6-1.2 4M13.4 14.6l2.6 1.8 2.4 1.6" />
    </>
  ),
  run: (
    <>
      <circle cx="14.5" cy="4" r="1.7" />
      <path d="M13.6 7.2 11.4 11l2.8 2 .8 5M8 10.5l3.4.5M12 8.6l3.4-.6 2.4-2M14.2 13l-2.6 2.6-2.3 3.9" />
    </>
  ),
  cycle: (
    <>
      <circle cx="6.5" cy="16.2" r="3.6" />
      <circle cx="17.5" cy="16.2" r="3.6" />
      <path d="M6.5 16.2 10 9.2h4l3.5 7M10 9.2l2.5 7H6.5M14 9.2h3.2" />
    </>
  ),
  sports: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 3.4c2.5 2.8 3.8 5.6 3.8 8.6s-1.3 5.8-3.8 8.6M12 3.4C9.5 6.2 8.2 9 8.2 12s1.3 5.8 3.8 8.6M3.5 9.4c2.7 1 5.5 1.5 8.5 1.5s5.8-.5 8.5-1.5M3.5 14.6c2.7-1 5.5-1.5 8.5-1.5s5.8.5 8.5 1.5" />
    </>
  ),
  yoga: (
    <>
      <circle cx="12" cy="4.3" r="1.7" />
      <path d="M12 6.3v4.2M7.2 8.2c1.6 2 3.2 2.9 4.8 2.9s3.2-.9 4.8-2.9M8 13.8c1.1 1.5 2.4 2.2 4 2.2s2.9-.7 4-2.2M7.4 19.6c1.5-2 2.9-2.6 4.6-2.6s3.1.6 4.6 2.6c-1.6 1-3.1 1.4-4.6 1.4s-3-.4-4.6-1.4Z" />
    </>
  ),
  swim: (
    <>
      <circle cx="16.4" cy="6.6" r="1.6" />
      <path d="M3.6 14.4c1.5-2 3-2.9 4.5-2.9 2 0 3-1.7 5-3.4 1.4-1.2 3-1.5 4.2-.4M3.4 18.8c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0 3-1.4 4.5 0 2.4 1.2 3.6.4" />
    </>
  ),
  strength: (
    <>
      <path d="M7.2 8.2v7.6M16.8 8.2v7.6M4.2 10v4M19.8 10v4M7.2 12h9.6" />
    </>
  ),
  dance: (
    <>
      <circle cx="12" cy="4" r="1.7" />
      <path d="M12 5.8v4.6M12 7.6 8.2 6.2M12 7.6l4.4-2M12 10.4l-3 3.8 1 4.6M12 10.4l3 3.4-.6 5" />
    </>
  ),
  pencil: <path d="M4 20l4.2-1L19 8.2 15.8 5 5 15.8 4 20ZM13.4 7.4l3.2 3.2" />,
  trash: (
    <path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M4.5 12.5 10 18 20 6.5" />,
  trend: <path d="M4 16.5 10 10.5l4 4L20 8M15 8h5v5" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="0.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.2" width="16" height="15" rx="2.4" />
      <path d="M4 10h16M8.4 3.2v4M15.6 3.2v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.4V12l3.2 2" />
    </>
  ),
  sparkle: (
    <path d="M12 3.2 13.8 9l5.8 1.8-5.8 1.8L12 18.4l-1.8-5.8L4.4 10.8 10.2 9 12 3.2ZM18.6 16.2l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.4Z" />
  ),
  note: <path d="M5.4 4.2h13.2v10.6l-5.2 5.2H5.4V4.2ZM13.4 20v-5.2h5.2" />,
  lock: (
    <>
      <rect x="5.6" y="10.8" width="12.8" height="9" rx="2.2" />
      <path d="M8.4 10.8V8a3.6 3.6 0 0 1 7.2 0v2.8M12 14.4v2.2" />
    </>
  ),
  download: <path d="M12 4v10.5M7 10l5 5 5-5M5 20h14" />,
  reset: <path d="M3.6 12a8.4 8.4 0 1 0 2.5-6M3.2 3.6V9h5.4" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.2" />
      <path d="M15.4 15.4 20 20" />
    </>
  ),
  stamp: (
    <>
      <path d="M9.4 9.2V6.6a2.6 2.6 0 0 1 5.2 0v2.6l1.9 3.4H7.5l1.9-3.4Z" />
      <path d="M6.4 16.4h11.2v3.2H6.4z" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v4.4a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5.4H5v1.2a3 3 0 0 0 3 3M16 5.4h3v1.2a3 3 0 0 1-3 3M12 12.4v3.8M9 19.6h6M10.2 16.2h3.6v3.4h-3.6z" />
    </>
  ),
  play: <path d="M8 5.6 18.4 12 8 18.4V5.6Z" />,
  pause: <path d="M8.4 5.6v12.8M15.6 5.6v12.8" />,
  flag: <path d="M6 21V3.6M6 4.4c4-2 8 2 12 0v9c-4 2-8-2-12 0" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6V13M12 16.2v.1" />
    </>
  ),
  'arrow-right': <path d="M4 12h15M14 6.5l5.5 5.5-5.5 5.5" />,
  'chevron-down': <path d="M6 9.5 12 15.5 18 9.5" />,
}

interface IconProps {
  name: IconName
  size?: number
  filled?: boolean
  className?: string
}

export function Icon({ name, size = 20, filled = false, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}

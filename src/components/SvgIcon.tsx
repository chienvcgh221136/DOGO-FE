/**
 * SvgIcon — thư viện icon line-art dùng nhất quán toàn site
 * strokeWidth="1.6", strokeLinecap="round", strokeLinejoin="round"
 */

interface IconProps {
  size?: number
  className?: string
  style?: React.CSSProperties
}

const base = (path: React.ReactNode, size = 20) =>
  ({ size: sz = size, className, style }: IconProps) => (
    <svg
      width={sz} height={sz}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      {path}
    </svg>
  )

export const IconPhone = base(
  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.83 19.79 19.79 0 01.07 1.18 2 2 0 012.07 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
)

export const IconCart = base(<>
  <circle cx="9" cy="21" r="1"/>
  <circle cx="20" cy="21" r="1"/>
  <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/>
</>)

export const IconChat = base(<>
  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
</>)

export const IconMail = base(<>
  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
  <polyline points="22,6 12,13 2,6"/>
</>)

export const IconMapPin = base(<>
  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
  <circle cx="12" cy="10" r="3"/>
</>)

export const IconZalo = ({ size = 20, className, style }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.46 13.89c-.18.27-.46.43-.77.43-.17 0-.35-.05-.51-.15l-2.5-1.66a.71.71 0 01-.32-.6V9.5a.72.72 0 011.44 0v4.05l2.32 1.54a.72.72 0 01.34.8z"/>
  </svg>
)

export const IconMessenger = ({ size = 20, className, style }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M12 2C6.48 2 2 6.48 2 12c0 2.88 1.17 5.49 3.07 7.39L4 22l2.61-1.07A9.95 9.95 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
    <path d="M8 13l2.5-3 2.5 2 2.5-3"/>
  </svg>
)

export const IconTruck = base(<>
  <rect x="1" y="3" width="15" height="13" rx="1"/>
  <path d="M16 8h4l3 3v5h-7V8z"/>
  <circle cx="5.5" cy="18.5" r="2.5"/>
  <circle cx="18.5" cy="18.5" r="2.5"/>
</>)

export const IconCheck = base(
  <polyline points="20 6 9 17 4 12"/>
)

export const IconStar = base(<>
  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
</>)

export const IconLocation = base(<>
  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
  <circle cx="12" cy="10" r="3"/>
</>)

export const IconClock = base(<>
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
</>)

export const IconAlertTriangle = base(<>
  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
  <line x1="12" y1="9" x2="12" y2="13"/>
  <line x1="12" y1="17" x2="12.01" y2="17"/>
</>)

export const IconCheckCircle = base(<>
  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
  <polyline points="22 4 12 14.01 9 11.01"/>
</>)

export const IconBot = base(<>
  <rect x="3" y="11" width="18" height="10" rx="2" />
  <circle cx="12" cy="5" r="2" />
  <path d="M12 7v4" />
  <line x1="8" y1="16" x2="8.01" y2="16" strokeWidth="2" strokeLinecap="round" />
  <line x1="16" y1="16" x2="16.01" y2="16" strokeWidth="2" strokeLinecap="round" />
</>)

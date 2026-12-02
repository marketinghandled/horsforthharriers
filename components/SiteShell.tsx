'use client'

import { usePathname } from 'next/navigation'
import Navigation from './Navigation'

interface Props {
  children: React.ReactNode
  footer: React.ReactNode
  logoUrl: string | null
  horseUrl: string | null
}

export default function SiteShell({ children, footer, logoUrl, horseUrl }: Props) {
  const pathname = usePathname()

  if (pathname.startsWith('/studio')) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation logoUrl={logoUrl} horseUrl={horseUrl} />
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  )
}

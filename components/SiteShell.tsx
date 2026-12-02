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
    <>
      <Navigation logoUrl={logoUrl} horseUrl={horseUrl} />
      <main>{children}</main>
      {footer}
    </>
  )
}

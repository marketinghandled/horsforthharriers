import type { Metadata } from 'next'
import { client } from '@/sanity/client'
import { clubChampionshipsPageQuery } from '@/sanity/queries'
import CompetitionPage from '@/components/CompetitionPage'

export const metadata: Metadata = { title: 'Club Championships' }
export const revalidate = 300

export default async function ClubChampionshipsPage() {
  const page = await client.fetch<Record<string, any>>(clubChampionshipsPageQuery)

  return (
    <CompetitionPage
      headline={page?.pageHeadline ?? 'Club Championships'}
      subheading={page?.pageSubheading ?? 'Race throughout the year to earn points and claim the club championship title.'}
      heroImage={page?.heroImage}
      bodyText={page?.bodyText ?? null}
      keyPointsHeading="Key Points"
      keyPoints={page?.keyPoints ?? []}
      racesHeading={page?.racesHeading ?? 'Championship Races'}
      races={page?.races ?? []}
      emptyScheduleText="Race schedule coming soon — check back later."
      showLeagueTable={page?.showLeagueTable}
      leagueTableLabel={page?.leagueTableLabel}
      leagueTableUrl={page?.leagueTableUrl ?? page?.leagueTableFileUrl}
      showWinners={page?.showWinners}
      winnersHeading={page?.winnersHeading}
      winners={page?.winners ?? []}
    />
  )
}

import type { Metadata } from 'next'
import { client } from '@/sanity/client'
import { parkrunLeaguePageQuery } from '@/sanity/queries'
import CompetitionPage, { type CompetitionRace } from '@/components/CompetitionPage'
import { urlFor } from '@/sanity/image'

export const metadata: Metadata = {
  title: 'parkrun League',
  description: 'The Horsforth Harriers parkrun League — ten age-graded parkruns across the year, with four Club parkruns to run together as a club.',
}
export const revalidate = 300

// Shown until the parkrun League page is filled in on Sanity
const defaultRaces: CompetitionRace[] = [
  { monthLabel: 'MAR', dateLabel: '6th', raceName: 'Roundhay', isClubRun: true },
  { monthLabel: 'APR', dateLabel: '17th', raceName: 'Middleton', isClubRun: true },
  { monthLabel: 'MAY', raceName: 'Potternewton' },
  { monthLabel: 'JUNE', raceName: 'Bramley' },
  { monthLabel: 'JULY', dateLabel: '17th', raceName: 'Armley', isClubRun: true },
  { monthLabel: 'AUG', raceName: 'Chevin Forest' },
  { monthLabel: 'SEPT', raceName: 'Temple Newsam' },
  { monthLabel: 'OCT', dateLabel: '9th', raceName: 'Robert’s Park', isClubRun: true },
  { monthLabel: 'NOV', raceName: 'Cross Flatts' },
  { monthLabel: 'DEC', raceName: 'Anything goes!' },
]

const defaultRules = [
  'There are 10 qualifying parkruns in the year; your best 8 scores will count. Run 7, all 7 will count etc.',
  'There will be a male and female league with prizes for the winner and runner-up of each.',
  'You can take part if you have either a competitive or non-competitive HH membership (i.e. not social).',
  'You must have Horsforth Harriers selected as your main affiliation on your parkrun profile.',
  'Scores are calculated based on your age-grade percentage as per parkrun results.',
  'Highest age graded Harrier earns 50pts, second highest 49 points, third 48 points and so on.',
  'There are 4 parkruns that are ‘Club runs’ so your result will only count if you run that parkrun on the selected date – this is to encourage us to all get together as a club, wearing our club vests/t-shirts. If you would prefer to volunteer at any of these ‘set’ events in a non-running/walking role, you will score 25 points.',
  'For the ‘Club runs’ we have picked events with cafes to encourage some socialising afterwards, with a picnic at Armley in July.',
  'The other parkruns can be run on any Saturday of the allocated month – if you run that parkrun more than once your best age-grade parkrun for that month will be counted.',
  'In December, with many people away visiting friends/family, you can submit your best age-grade from any parkrun you have done in the month by 31st December!',
  'THEN THERE’S THE JOKER 🤡! You can opt to play your ONE joker and double your score from any parkrun in the series – the only catch is you must have let Louise know by midnight on the Friday BEFORE you run that parkrun.',
  'And finally, 10 bonus points will be awarded if your age grade score that counts is your best-ever age grade for that particular parkrun (provided you have run that parkrun at least once before).',
  'In the event of a tie, the person with the highest average age-grade percentage across the 8 scoring parkruns will be the winner 🥇',
]

export default async function ParkrunLeaguePage() {
  const page = await client.fetch<Record<string, any>>(parkrunLeaguePageQuery)

  return (
    <CompetitionPage
      headline={page?.pageHeadline ?? 'parkrun League'}
      subheading={page?.pageSubheading ?? 'Ten age-graded parkruns across the year — run your best, get together as a club and play your joker wisely.'}
      heroImage={page?.heroImage}
      bodyText={page?.bodyText ?? null}
      keyPointsHeading={page?.keyPointsHeading ?? 'Rules'}
      keyPoints={page?.keyPoints ?? defaultRules}
      racesHeading={page?.racesHeading ?? 'parkrun League 2027'}
      scheduleLogoUrl={page?.scheduleLogo ? urlFor(page.scheduleLogo).height(208).url() : '/parkrun-logo.png'}
      races={page?.races ?? defaultRaces}
      scheduleNote={page?.scheduleNote ?? 'Club parkruns must be run on the set date. All other parkruns can be run on any Saturday in that month.'}
      emptyScheduleText="parkrun schedule coming soon — check back later."
      clubRunLabel="Club parkrun"
      showLeagueTable={page?.showLeagueTable}
      leagueTableLabel={page?.leagueTableLabel}
      leagueTableUrl={page?.leagueTableUrl ?? page?.leagueTableFileUrl}
      showWinners={page?.showWinners}
      winnersHeading={page?.winnersHeading}
      winners={page?.winners ?? []}
    />
  )
}

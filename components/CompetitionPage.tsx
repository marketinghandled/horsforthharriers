import Image from 'next/image'
import { ArrowDown, ExternalLink, Trophy } from 'lucide-react'
import PortableText from '@/components/PortableText'
import { urlFor } from '@/sanity/image'

export type CompetitionRace = {
  monthLabel?: string
  dateLabel?: string
  raceName: string
  url?: string
  isClubRun?: boolean
}

export type CompetitionWinners = {
  year?: string
  femaleWinner?: string
  femaleRunnerUp?: string
  maleWinner?: string
  maleRunnerUp?: string
}

interface Props {
  headline: string
  subheading?: string | null
  heroImage?: object | null
  bodyText?: any
  keyPointsHeading: string
  keyPoints: string[]
  racesHeading: string
  scheduleLogoUrl?: string | null
  races: CompetitionRace[]
  scheduleNote?: string | null
  emptyScheduleText: string
  clubRunLabel?: string
  showLeagueTable?: boolean
  leagueTableLabel?: string | null
  leagueTableUrl?: string | null
  showWinners?: boolean
  winnersHeading?: string | null
  winners?: CompetitionWinners[]
}

export default function CompetitionPage({
  headline,
  subheading,
  heroImage,
  bodyText,
  keyPointsHeading,
  keyPoints,
  racesHeading,
  scheduleLogoUrl,
  races,
  scheduleNote,
  emptyScheduleText,
  clubRunLabel = 'Club run',
  showLeagueTable,
  leagueTableLabel,
  leagueTableUrl,
  showWinners,
  winnersHeading,
  winners = [],
}: Props) {
  // Group consecutive races by month label
  const groupedRaces: { month: string; entries: CompetitionRace[] }[] = []
  for (const race of races) {
    const month = race.monthLabel ?? ''
    const last = groupedRaces[groupedRaces.length - 1]
    if (last && last.month === month) {
      last.entries.push(race)
    } else {
      groupedRaces.push({ month, entries: [race] })
    }
  }

  const heroImageUrl: string | null = heroImage ? urlFor(heroImage).width(600).url() : null
  const hasDates = races.some((r) => r.dateLabel)
  const leagueTableVisible = !!showLeagueTable && !!leagueTableUrl
  const visibleWinners = showWinners
    ? winners
        .filter((w) => w.year && (w.femaleWinner || w.femaleRunnerUp || w.maleWinner || w.maleRunnerUp))
        .sort((a, b) => (b.year ?? '').localeCompare(a.year ?? '', undefined, { numeric: true }))
    : []

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: headline,
    organizer: {
      '@type': 'SportsOrganization',
      name: 'Horsforth Harriers',
      url: 'https://www.horsforthharriers.co.uk',
    },
    performer: {
      '@type': 'SportsOrganization',
      name: 'Horsforth Harriers',
      url: 'https://www.horsforthharriers.co.uk',
    },
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-brand-light py-5 border-b border-brand-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p className="text-brand-blue font-semibold text-xs uppercase tracking-widest mb-1">Club Competitions</p>
              <h1 className="text-xl font-bold text-brand-blue">{headline}</h1>
              {subheading && <p className="mt-1 text-sm text-gray-600">{subheading}</p>}
            </div>
            {visibleWinners.length > 0 && (
              <a
                href="#winners"
                className="inline-flex items-center gap-2 self-start sm:self-auto flex-none px-4 py-2 bg-brand-blue text-white font-semibold text-sm hover:bg-brand-dark transition-colors"
              >
                <Trophy className="w-4 h-4" /> {winnersHeading || 'Winners'} <ArrowDown className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">

            {/* Left — intro + key info */}
            <div className="space-y-8 pb-12 lg:pb-0 lg:pr-12">
              {bodyText && (
                <div>
                  <span className="text-brand-blue font-semibold text-xs uppercase tracking-widest">About</span>
                  <div className="mt-3">
                    <PortableText value={bodyText} />
                  </div>
                </div>
              )}

              {keyPoints.length > 0 && (
                <div className="border border-gray-200 p-5 space-y-3">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">{keyPointsHeading}</h3>
                  <ul className="space-y-2">
                    {keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-brand-blue flex-none mt-1.5" />
                        <span className="whitespace-pre-line">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right — schedule */}
            <div className="space-y-8 pt-12 lg:pt-0 lg:pl-12">
              {heroImageUrl && (
                <Image src={heroImageUrl} alt={headline} width={600} height={400} className="w-full h-auto" />
              )}

              {leagueTableVisible && (
                <div className="bg-brand-blue text-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-sm uppercase tracking-wide">League Table</h3>
                    <p className="text-blue-100 text-sm mt-1">See the latest standings.</p>
                  </div>
                  <a
                    href={leagueTableUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-brand-blue font-semibold text-sm hover:bg-blue-50 transition-colors self-start sm:self-auto"
                  >
                    {leagueTableLabel || 'View League Table'} <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              <div>
                {scheduleLogoUrl && (
                  <Image src={scheduleLogoUrl} alt="" width={240} height={80} className="h-12 w-auto mb-5" />
                )}
                <span className="text-brand-blue font-semibold text-xs uppercase tracking-widest">Schedule</span>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">{racesHeading}</h2>
              </div>

              {groupedRaces.length > 0 ? (
                <div className="border-l-2 border-gray-300 ml-24">
                  {groupedRaces.map((group, gi) =>
                    group.entries.map((entry, ei) => (
                      <div key={`${gi}-${ei}`} className="flex items-baseline gap-4 py-2 relative">
                        {/* Month — positioned left of the border, only for first entry */}
                        <div className="absolute right-full pr-4 w-24 text-right">
                          {ei === 0 && (
                            <span className="font-bold text-gray-900 text-sm uppercase tracking-wide">{group.month}</span>
                          )}
                        </div>

                        {/* Date — sits just after the vertical line */}
                        {hasDates && (
                          <span className="text-sm text-gray-500 w-14 flex-none pl-4">{entry.dateLabel}</span>
                        )}

                        <div className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 ${hasDates ? '' : 'pl-4'}`}>
                          {entry.url ? (
                            <a
                              href={entry.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-medium text-brand-blue hover:underline"
                            >
                              {entry.raceName}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-gray-900">{entry.raceName}</p>
                          )}
                          {entry.isClubRun && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-brand-blue px-1.5 py-0.5">
                              {clubRunLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">{emptyScheduleText}</p>
              )}

              {scheduleNote && <p className="text-xs text-gray-500 leading-relaxed">{scheduleNote}</p>}
            </div>

          </div>
        </div>
      </section>

      {visibleWinners.length > 0 && (
        <section
          id="winners"
          className="py-12 bg-brand-light border-t border-brand-blue/20"
          style={{ scrollMarginTop: 'var(--nav-h, 85px)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{winnersHeading || 'Winners'}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleWinners.map((w, i) => (
                <div key={`${w.year}-${i}`} className="bg-white border border-brand-blue/20 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Trophy className="w-5 h-5 text-brand-blue" />
                    <h3 className="text-xl font-bold text-brand-blue">{w.year}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Female', winner: w.femaleWinner, runnerUp: w.femaleRunnerUp },
                      { label: 'Male', winner: w.maleWinner, runnerUp: w.maleRunnerUp },
                    ].map((cat) => (
                      <div key={cat.label}>
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">{cat.label}</p>
                        {cat.winner && (
                          <p className="text-sm text-gray-900">
                            <span className="block text-[11px] uppercase tracking-wide text-brand-blue font-semibold">Winner</span>
                            {cat.winner}
                          </p>
                        )}
                        {cat.runnerUp && (
                          <p className="text-sm text-gray-900 mt-2">
                            <span className="block text-[11px] uppercase tracking-wide text-brand-blue font-semibold">Runner-up</span>
                            {cat.runnerUp}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

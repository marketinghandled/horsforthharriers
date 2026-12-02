import { defineField } from 'sanity'

// Shared fields for the Club Competitions pages (Club Championships, parkrun League).
// Both the league table link and the winners list stay hidden on the site until
// their "Show…" switch is turned on.
export const competitionExtraGroups = [
  { name: 'leagueTable', title: 'League Table' },
  { name: 'winners', title: 'Winners' },
]

export const competitionExtraFields = [
  defineField({
    name: 'showLeagueTable',
    title: 'Show League Table link on the website',
    type: 'boolean',
    initialValue: false,
    group: 'leagueTable',
    description: 'Leave off to keep the link hidden. The button only appears once a link or file is added below.',
    validation: (r) =>
      r.custom((show, ctx) => {
        const doc = ctx.document as { leagueTableUrl?: string; leagueTableFile?: { asset?: unknown } } | undefined
        if (show && !doc?.leagueTableUrl && !doc?.leagueTableFile?.asset) {
          return 'Add a League Table Link or upload a file — the button stays hidden until you do.'
        }
        return true
      }).warning(),
  }),
  defineField({
    name: 'leagueTableLabel',
    title: 'Button Label',
    type: 'string',
    group: 'leagueTable',
    description: 'e.g. View the 2027 League Table',
  }),
  defineField({
    name: 'leagueTableUrl',
    title: 'League Table Link',
    type: 'url',
    group: 'leagueTable',
    description: 'Link to a Google Sheet, PDF or other page with the latest standings.',
  }),
  defineField({
    name: 'leagueTableFile',
    title: 'Or upload a League Table file',
    type: 'file',
    group: 'leagueTable',
    description: 'Used if no link is entered above (e.g. a PDF).',
  }),
  defineField({
    name: 'showWinners',
    title: 'Show Winners on the website',
    type: 'boolean',
    initialValue: false,
    group: 'winners',
    description: 'Leave off to keep the winners hidden.',
  }),
  defineField({
    name: 'winnersHeading',
    title: 'Winners Section Heading',
    type: 'string',
    group: 'winners',
    description: 'Defaults to "Winners"',
  }),
  defineField({
    name: 'winners',
    title: 'Winners by Year',
    type: 'array',
    group: 'winners',
    description: 'Add one entry per year. The most recent year is shown first.',
    of: [{
      type: 'object',
      name: 'winnersYear',
      fields: [
        defineField({ name: 'year', title: 'Year', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'femaleWinner', title: 'Female Winner', type: 'string' }),
        defineField({ name: 'femaleRunnerUp', title: 'Female Runner-up', type: 'string' }),
        defineField({ name: 'maleWinner', title: 'Male Winner', type: 'string' }),
        defineField({ name: 'maleRunnerUp', title: 'Male Runner-up', type: 'string' }),
      ],
      preview: {
        select: { year: 'year', f: 'femaleWinner', m: 'maleWinner' },
        prepare: ({ year, f, m }: { year?: string; f?: string; m?: string }) => ({
          title: year ?? 'Year',
          subtitle: [f, m].filter(Boolean).join(' · '),
        }),
      },
    }],
  }),
]

export const competitionExtraQuery = `
  showLeagueTable, leagueTableLabel, leagueTableUrl,
  "leagueTableFileUrl": leagueTableFile.asset->url,
  showWinners, winnersHeading,
  winners[] { year, femaleWinner, femaleRunnerUp, maleWinner, maleRunnerUp }
`

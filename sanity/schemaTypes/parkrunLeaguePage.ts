import { defineType, defineField } from 'sanity'
import { competitionExtraFields, competitionExtraGroups } from './competitionFields'

export const parkrunLeaguePage = defineType({
  name: 'parkrunLeaguePage',
  title: 'parkrun League Page',
  type: 'document',
  groups: [
    { name: 'header', title: 'Page Header' },
    { name: 'body', title: 'Content' },
    ...competitionExtraGroups,
  ],
  fields: [
    defineField({ name: 'pageHeadline', title: 'Page Headline', type: 'string', group: 'header' }),
    defineField({ name: 'pageSubheading', title: 'Page Subheading', type: 'text', rows: 2, group: 'header' }),
    defineField({ name: 'heroImage', title: 'Hero Image (optional)', type: 'image', options: { hotspot: true }, group: 'header' }),
    defineField({
      name: 'bodyText', title: 'Intro Text', type: 'array',
      of: [{ type: 'block' }], group: 'body',
    }),
    defineField({ name: 'keyPointsHeading', title: 'Rules Box Heading', type: 'string', group: 'body', description: 'Defaults to "Rules"' }),
    defineField({
      name: 'keyPoints', title: 'Rules', type: 'array', group: 'body',
      of: [{ type: 'text', rows: 3 }],
      description: 'One bullet point per rule',
    }),
    defineField({
      name: 'scheduleLogo', title: 'Schedule Logo', type: 'image', group: 'body',
      description: 'Shown above the schedule. Defaults to the parkrun logo.',
    }),
    defineField({ name: 'racesHeading', title: 'Schedule Heading', type: 'string', group: 'body', description: 'e.g. parkrun League 2027' }),
    defineField({
      name: 'races', title: 'League parkruns', type: 'array', group: 'body',
      of: [{
        type: 'object',
        options: { modal: { type: 'popover' } },
        fields: [
          defineField({ name: 'monthLabel', title: 'Month (e.g. MAR)', type: 'string' }),
          defineField({ name: 'dateLabel', title: 'Date (only for Club parkruns, e.g. 6th)', type: 'string' }),
          defineField({ name: 'raceName', title: 'parkrun', type: 'string' }),
          defineField({ name: 'isClubRun', title: 'Club parkrun (set date)', type: 'boolean', initialValue: false }),
          defineField({ name: 'url', title: 'parkrun Link', type: 'url' }),
        ],
        preview: {
          select: { title: 'raceName', month: 'monthLabel', club: 'isClubRun' },
          prepare: ({ title, month, club }: { title?: string; month?: string; club?: boolean }) => ({
            title, subtitle: [month, club ? 'Club parkrun' : null].filter(Boolean).join(' · '),
          }),
        },
      }],
    }),
    defineField({ name: 'scheduleNote', title: 'Schedule Footnote', type: 'text', rows: 2, group: 'body', description: 'Small note shown under the schedule' }),
    ...competitionExtraFields,
  ],
  preview: { prepare: () => ({ title: 'parkrun League Page' }) },
})

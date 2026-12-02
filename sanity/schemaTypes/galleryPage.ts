import { defineType, defineField } from 'sanity'

export const galleryPage = defineType({
  name: 'galleryPage',
  title: 'Gallery Page',
  type: 'document',
  fields: [
    defineField({ name: 'pageHeadline', title: 'Page Headline', type: 'string', description: 'Defaults to "Gallery"' }),
    defineField({ name: 'pageSubheading', title: 'Page Subheading', type: 'text', rows: 2 }),
    defineField({
      name: 'years',
      title: 'Years',
      type: 'array',
      description: 'One entry per year. Drag to reorder — the top year is shown first.',
      of: [{
        type: 'object',
        name: 'galleryYear',
        fields: [
          defineField({ name: 'year', title: 'Year', type: 'string', validation: (r) => r.required() }),
          defineField({ name: 'description', title: 'Short description (optional)', type: 'text', rows: 2 }),
          defineField({
            name: 'photos',
            title: 'Photos',
            type: 'array',
            description: 'Up to 18 photos for this year.',
            options: { layout: 'grid' },
            of: [{
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({ name: 'caption', title: 'Caption (optional)', type: 'string' }),
                defineField({ name: 'alt', title: 'Image description (for accessibility)', type: 'string' }),
              ],
            }],
            validation: (r) => r.max(18),
          }),
        ],
        preview: {
          select: { title: 'year', photos: 'photos', media: 'photos.0' },
          prepare: ({ title, photos, media }: { title?: string; photos?: unknown[]; media?: any }) => ({
            title,
            subtitle: `${photos?.length ?? 0} photo${photos?.length === 1 ? '' : 's'}`,
            media,
          }),
        },
      }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Gallery Page' }) },
})

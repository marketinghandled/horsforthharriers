import { defineType, defineField } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'clubName', title: 'Club Name', type: 'string' }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image' }),
    defineField({
      name: 'horseLogo', title: 'Horse Logo', type: 'image',
      description: 'White horse shown next to the logo in the header and footer. Use a white image with a transparent background.',
    }),
    defineField({
      name: 'footerDescription', title: 'Footer Description', type: 'text', rows: 2,
      description: 'Short blurb shown in the website footer',
    }),
    defineField({
      name: 'emailFromAddress',
      title: 'Email From Address',
      type: 'string',
      description: 'Must be a @horsforthharriers.co.uk address, e.g. noreply@horsforthharriers.co.uk. The domain must be verified in Resend.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
})

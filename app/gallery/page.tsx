import type { Metadata } from 'next'
import { client } from '@/sanity/client'
import { galleryPageQuery } from '@/sanity/queries'
import { urlFor } from '@/sanity/image'
import GalleryYears, { type GalleryYear } from '@/components/GalleryYears'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from Horsforth Harriers races, club runs and socials, year by year.',
}
export const revalidate = 300

export default async function GalleryPage() {
  const page = await client.fetch<Record<string, any>>(galleryPageQuery)

  const headline = page?.pageHeadline ?? 'Gallery'
  const subheading = page?.pageSubheading ?? 'Races, club runs and socials — a look back at our year.'

  const years: GalleryYear[] = (page?.years ?? [])
    .map((y: any) => ({
      key: y._key ?? y.year,
      year: y.year ?? '',
      description: y.description ?? null,
      photos: (y.photos ?? [])
        .filter((p: any) => p?.asset)
        .map((p: any) => {
          const dims = p.asset?.metadata?.dimensions
          const ratio = dims?.width && dims?.height ? dims.width / dims.height : 1.5
          const fullW = Math.min(2000, dims?.width ?? 2000)
          return {
            key: p._key,
            thumb: urlFor(p).width(600).height(600).fit('crop').url(),
            full: urlFor(p).width(fullW).fit('max').url(),
            width: fullW,
            height: Math.round(fullW / ratio),
            alt: p.alt ?? p.caption ?? '',
            caption: p.caption ?? null,
          }
        }),
    }))
    .filter((y: GalleryYear) => y.year && y.photos.length > 0)

  return (
    <>
      <div className="bg-brand-light py-5 border-b border-brand-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-bold text-brand-blue">{headline}</h1>
          {subheading && <p className="mt-1 text-sm text-gray-600">{subheading}</p>}
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {years.length > 0 ? (
            <GalleryYears years={years} />
          ) : (
            <p className="text-gray-500 text-sm">Photos coming soon — check back later.</p>
          )}
        </div>
      </section>
    </>
  )
}

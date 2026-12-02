'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export type GalleryPhoto = {
  key: string
  thumb: string
  full: string
  width: number
  height: number
  alt: string
  caption: string | null
}

export type GalleryYear = {
  key: string
  year: string
  description: string | null
  photos: GalleryPhoto[]
}

export default function GalleryYears({ years }: { years: GalleryYear[] }) {
  const [activeKey, setActiveKey] = useState(years[0]?.key)
  const [open, setOpen] = useState<number | null>(null)
  const active = years.find((y) => y.key === activeKey) ?? years[0]
  const photos = active?.photos ?? []

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, step])

  const current = open !== null ? photos[open] : null

  return (
    <>
      {years.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Choose a year">
          {years.map((y) => (
            <button
              key={y.key}
              role="tab"
              aria-selected={y.key === active?.key}
              onClick={() => setActiveKey(y.key)}
              className={`px-5 py-2 text-sm font-semibold border transition-colors ${
                y.key === active?.key
                  ? 'bg-brand-blue border-brand-blue text-white'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-brand-blue hover:text-brand-blue'
              }`}
            >
              {y.year}
            </button>
          ))}
        </div>
      )}

      {active && (
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{active.year}</h2>
          {active.description && <p className="mt-2 text-gray-600 max-w-2xl">{active.description}</p>}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {photos.map((p, i) => (
              <button
                key={p.key}
                onClick={() => setOpen(i)}
                className="group relative aspect-square overflow-hidden bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-label={p.alt ? `Open photo: ${p.alt}` : `Open photo ${i + 1}`}
              >
                <Image
                  src={p.thumb}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {current && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button onClick={close} className="absolute top-4 right-4 p-2 text-white/80 hover:text-white" aria-label="Close">
            <X className="w-7 h-7" />
          </button>
          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); step(-1) }}
                className="absolute left-2 sm:left-4 p-2 text-white/80 hover:text-white"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-9 h-9" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); step(1) }}
                className="absolute right-2 sm:right-4 p-2 text-white/80 hover:text-white"
                aria-label="Next photo"
              >
                <ChevronRight className="w-9 h-9" />
              </button>
            </>
          )}
          <figure className="max-w-5xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.full}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="max-h-[80vh] w-auto h-auto object-contain"
              sizes="(min-width: 1024px) 1024px, 100vw"
            />
            <figcaption className="mt-3 text-sm text-white/80 text-center">
              {current.caption && <span>{current.caption} · </span>}
              {open! + 1} / {photos.length}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}

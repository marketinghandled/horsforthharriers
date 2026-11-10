import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse, after } from 'next/server'

// Keep the function alive long enough for the delayed second rebuild
export const maxDuration = 60

// Sanity's CDN can still serve the old content for a few seconds after a
// publish, so a rebuild fired instantly can cache stale data. Rebuild now,
// then again once the CDN has caught up.
const SECOND_PASS_DELAY_MS = 30_000

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')

  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 })
  }

  revalidatePath('/', 'layout')

  after(async () => {
    await new Promise((resolve) => setTimeout(resolve, SECOND_PASS_DELAY_MS))
    revalidatePath('/', 'layout')
  })

  return NextResponse.json({ revalidated: true, now: Date.now() })
}

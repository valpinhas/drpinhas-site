import { createClient } from 'next-sanity'
import { SITE_URL } from './site'

// Local dev without env vars falls back to a placeholder so the client
// constructs; every fetch goes through sanityFetch, which catches errors.
// Production builds are guarded by the env check in next.config.mjs.
export const client = createClient({
  projectId:
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
    (console.error(
      `[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID missing — content queries will fail on ${SITE_URL}`,
    ),
    'placeholder'),
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-22',
  useCdn: false,
})

export async function sanityFetch<T = any>(query: string, params: Record<string, any> = {}): Promise<T | null> {
  try {
    return await client.fetch<T>(query, params)
  } catch (err) {
    console.warn('Sanity fetch failed:', (err as Error).message)
    return null
  }
}

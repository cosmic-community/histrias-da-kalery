import { createBucketClient } from '@cosmicjs/sdk'
import { Historia } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all stories
export async function getHistorias(): Promise<Historia[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'historias' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Historia[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch stories')
  }
}

// Fetch single story by slug
export async function getHistoriaBySlug(slug: string): Promise<Historia | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'historias',
        slug,
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    if (!response.object) {
      return null
    }
    
    return response.object as Historia
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch story')
  }
}
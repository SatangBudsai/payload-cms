import type { Media } from '@/payload-types'

/**
 * Debug utility to log video information
 */
export const debugVideoInfo = (media: Media | null | undefined, context: string = '') => {
  if (!media || typeof media !== 'object') {
    console.log(`[VideoDebug${context ? ` - ${context}` : ''}] No media object`)
    return
  }

  console.log(`[VideoDebug${context ? ` - ${context}` : ''}] Media info:`, {
    id: media.id,
    filename: media.filename,
    mimeType: media.mimeType,
    url: media.url,
    thumbnailURL: media.thumbnailURL,
    sizes: media.sizes ? Object.keys(media.sizes) : [],
    thumbnail: media.thumbnail
      ? typeof media.thumbnail === 'object'
        ? media.thumbnail.url
        : media.thumbnail
      : null,
  })
}

/**
 * Get the actual video URL for debugging
 */
export const getVideoUrlForDebug = (media: Media): string | null => {
  if (!media || typeof media !== 'object') return null

  // Log all possible URL sources
  console.log('[VideoURLDebug] URL sources:', {
    'media.url': media.url,
    'media.filename': media.filename,
    'media.mimeType': media.mimeType,
  })

  return media.url || null
}

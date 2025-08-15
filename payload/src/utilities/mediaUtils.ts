import type { Media } from '@/payload-types'

export const isVideoMedia = (media: Media | string | number | null | undefined): boolean => {
  if (!media || typeof media !== 'object') return false
  return media.mimeType?.includes('video') || false
}

export const isImageMedia = (media: Media | string | number | null | undefined): boolean => {
  if (!media || typeof media !== 'object') return false
  return media.mimeType?.includes('image') || false
}

export const getMediaType = (
  media: Media | string | number | null | undefined,
): 'video' | 'image' | 'unknown' => {
  if (isVideoMedia(media)) return 'video'
  if (isImageMedia(media)) return 'image'
  return 'unknown'
}

export const getVideoThumbnail = (media: Media): string | null => {
  if (!isVideoMedia(media)) return null

  // Check if there's a custom thumbnail
  if (media.thumbnail && typeof media.thumbnail === 'object' && media.thumbnail.url) {
    return media.thumbnail.url
  }

  // Use default thumbnailURL if available
  if (media.thumbnailURL) {
    return media.thumbnailURL
  }

  // Return the video URL itself for poster frame
  return media.url || null
}

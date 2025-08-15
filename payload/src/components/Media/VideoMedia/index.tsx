'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef, useState } from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'
import { getVideoThumbnail } from '@/utilities/mediaUtils'

export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { onClick, resource, videoClassName, className, fill } = props

  const videoRef = useRef<HTMLVideoElement>(null)
  const [showControls, setShowControls] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isPoster, setIsPoster] = useState(true) // Start with poster mode

  useEffect(() => {
    const { current: video } = videoRef
    if (video) {
      video.addEventListener('loadeddata', () => {
        setIsLoaded(true)
      })

      video.addEventListener('suspend', () => {
        console.warn('Video was suspended.')
      })

      video.addEventListener('error', (e) => {
        console.error('Video error:', e)
      })

      // Set video to show first frame as thumbnail
      video.addEventListener('loadedmetadata', () => {
        video.currentTime = 0.1
      })
    }
  }, [])

  const handlePlay = () => {
    setIsPoster(false)
    setShowControls(true)
    const video = videoRef.current
    if (video) {
      video.play()
    }
  }

  if (resource && typeof resource === 'object') {
    const { filename, mimeType, url } = resource
    const thumbnailUrl = getVideoThumbnail(resource)

    // Use resource.url directly since we're using S3/MinIO storage
    const videoUrl = url || ''

    if (!videoUrl) {
      return <div className="text-gray-500">Video URL not available</div>
    }

    return (
      <div
        className={cn('relative w-full', className, {
          'absolute inset-0': fill,
        })}
        onMouseEnter={() => !isPoster && setShowControls(true)}
        onMouseLeave={() => !isPoster && setShowControls(false)}
      >
        <video
          ref={videoRef}
          className={cn('w-full h-auto rounded-lg', videoClassName, {
            'w-full h-full object-cover': fill,
          })}
          controls={showControls && !isPoster}
          preload="metadata"
          onClick={onClick}
          onLoadedData={() => setIsLoaded(true)}
          muted
          playsInline
          poster={thumbnailUrl || undefined}
        >
          <source src={videoUrl} type={mimeType || undefined} />
          Your browser does not support the video tag.
        </video>

        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
              <p className="text-sm text-gray-600">Loading video...</p>
            </div>
          </div>
        )}

        {/* Video play button overlay */}
        {isLoaded && isPoster && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              className="bg-black bg-opacity-50 rounded-full p-4 hover:bg-opacity-70 transition-all"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                handlePlay()
              }}
            >
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Video indicator for thumbnails */}
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 rounded px-2 py-1">
          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
          </svg>
        </div>
      </div>
    )
  }

  return null
}

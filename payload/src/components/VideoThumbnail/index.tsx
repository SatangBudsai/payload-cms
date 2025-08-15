'use client'

import React from 'react'
import { getMediaUrl } from '@/utilities/getMediaUrl'

interface VideoThumbnailProps {
  src: string
  className?: string
}

export const VideoThumbnail: React.FC<VideoThumbnailProps> = ({ src, className }) => {
  return (
    <div className={`relative ${className || ''}`}>
      <video
        className="w-full h-full object-cover"
        preload="metadata"
        muted
        onLoadedMetadata={(e) => {
          const video = e.currentTarget
          // Set video to show first frame
          video.currentTime = 0.1
        }}
      >
        <source src={getMediaUrl(src)} />
      </video>

      {/* Video icon overlay */}
      <div className="absolute top-2 right-2 bg-black bg-opacity-70 rounded-full p-1">
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
  )
}

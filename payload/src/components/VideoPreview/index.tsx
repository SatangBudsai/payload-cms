'use client'

import React from 'react'
import { useField } from '@payloadcms/ui'

export const VideoPreview: React.FC = () => {
  const { value: mimeType } = useField<string>({ path: 'mimeType' })
  const { value: url } = useField<string>({ path: 'url' })
  const { value: filename } = useField<string>({ path: 'filename' })

  if (!mimeType?.includes('video') || !url) {
    return null
  }

  return (
    <div className="video-preview" style={{ marginTop: '1rem' }}>
      <div className="video-preview__label" style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Video Preview:
      </div>
      <div className="video-preview__container" style={{ position: 'relative', maxWidth: '300px' }}>
        <video
          controls
          preload="metadata"
          style={{
            width: '100%',
            height: 'auto',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
          }}
        >
          <source src={url} type={mimeType} />
          Your browser does not support the video tag.
        </video>

        {/* Video info */}
        <div
          style={{
            marginTop: '0.5rem',
            fontSize: '0.875rem',
            color: '#6b7280',
          }}
        >
          {filename}
        </div>
      </div>
    </div>
  )
}

export default VideoPreview

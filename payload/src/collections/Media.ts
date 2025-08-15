import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'filename',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (data, siblingData) => {
          // Show thumbnail field only for videos
          return siblingData?.mimeType?.includes('video')
        },
        description:
          'Upload a thumbnail image for video files (optional - will use video frame if not provided)',
      },
    },
    {
      name: 'videoPreview',
      type: 'ui',
      admin: {
        components: {
          Field: '@/components/VideoPreview',
        },
        condition: (data, siblingData) => {
          return siblingData?.mimeType?.includes('video')
        },
      },
    },
  ],
  upload: {
    adminThumbnail: ({ doc }: { doc: any }) => {
      // For videos, use custom thumbnail if available, otherwise show video icon
      if (doc.mimeType && typeof doc.mimeType === 'string' && doc.mimeType.includes('video')) {
        return doc.thumbnail?.url || doc.url
      }
      // For images, use the thumbnail size
      return doc.sizes?.thumbnail?.url || doc.url
    },
    focalPoint: true,
    mimeTypes: ['image/*', 'video/*', 'application/pdf'],
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
}

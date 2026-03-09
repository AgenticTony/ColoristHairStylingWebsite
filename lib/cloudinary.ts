// ========================================
// Cloudinary Image Utilities
// Elite Hair Colorist Website
// ========================================

// Initialize Cloudinary with environment variables
const getCloudinaryConfig = () => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'luminous-hair'
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'hair_analysis'

  return {
    cloudName,
    uploadPreset,
    apiKey: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY || '',
  }
}

/**
 * Upload an image to Cloudinary and return the secure URL
 */
export async function uploadToCloudinary(
  file: File
): Promise<{ secureUrl: string; publicId: string; format: string }> {
  const formData = new FormData()

  formData.append('file', file)
  formData.append('upload_preset', getCloudinaryConfig().uploadPreset)
  formData.append('folder', 'hair-analysis')

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${getCloudinaryConfig().cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error?.message || 'Failed to upload image')
  }

  const data = await response.json()

  return {
    secureUrl: data.secure_url,
    publicId: data.public_id,
    format: data.format,
  }
}

/**
 * Generate optimized Cloudinary URL with transformations
 */
export function getCloudinaryUrl(
  publicId: string,
  transformations: {
    width?: number
    height?: number
    crop?: string
    quality?: number
    format?: string
    fetchFormat?: 'auto' | 'avif' | 'webp'
  } = {}
): string {
  const cloudName = getCloudinaryConfig().cloudName

  let url = `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}`

  const params = new URLSearchParams()

  if (transformations.width) params.append('w', transformations.width.toString())
  if (transformations.height) params.append('h', transformations.height.toString())
  if (transformations.crop) params.append('c', transformations.crop)
  if (transformations.quality) params.append('q', transformations.quality.toString())
  if (transformations.format) params.append('f', transformations.format)
  if (transformations.fetchFormat) params.append('f', transformations.fetchFormat)

  if (params.toString()) {
    url += '?' + params.toString()
  }

  return url
}

/**
 * Get a thumbnail URL for preview
 */
export function getThumbnailUrl(publicId: string): string {
  return getCloudinaryUrl(publicId, {
    width: 400,
    height: 500,
    crop: 'fill',
    quality: 80,
    fetchFormat: 'auto',
  })
}

/**
 * Get an analysis-optimized URL (higher quality for AI processing)
 */
export function getAnalysisImageUrl(publicId: string): string {
  return getCloudinaryUrl(publicId, {
    width: 1200,
    quality: 95,
    fetchFormat: 'auto',
  })
}

/**
 * Extract public ID from Cloudinary URL
 */
export function getPublicIdFromUrl(cloudinaryUrl: string): string | null {
  const match = cloudinaryUrl.match(/\/v\d+\/([^/]+)\./)
  return match ? match[1] : null
}

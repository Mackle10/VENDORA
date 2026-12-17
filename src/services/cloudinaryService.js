const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export const uploadProductImage = async (file) => {
  if (!file) {
    throw new Error('Please select an image.')
  }

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ]

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Only JPG, PNG and WEBP images are allowed.')
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image size must not exceed 5MB.')
  }

  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error('Cloudinary configuration is missing.')
  }

  const formData = new FormData()

  formData.append('file', file)
  formData.append('upload_preset', UPLOAD_PRESET)
  formData.append('folder', 'vendora/products')

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error?.message || 'Image upload failed.')
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
  }
}

export const uploadProductImages = async (files) => {
  if (!files || files.length === 0) {
    throw new Error('Please select at least one image.')
  }

  const uploadedImages = await Promise.all(
    Array.from(files).map((file) => uploadProductImage(file))
  )

  return uploadedImages
}
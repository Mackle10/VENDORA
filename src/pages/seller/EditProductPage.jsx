import { useState, useEffect, useContext, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Save,
  Upload,
  X,
  ImagePlus,
  Star,
} from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'
import {
  getProductById,
  updateProduct,
} from '../../services/productService'
import { uploadProductImages } from '../../services/cloudinaryService'

function EditProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser, userProfile } = useContext(AuthContext)

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    condition: 'New',
    location: '',
    image: '',
    description: '',
  })
  const [existingImages, setExistingImages] = useState([])
  const [newImageFiles, setNewImageFiles] = useState([])
  const [newImagePreviews, setNewImagePreviews] = useState([])
  const [mainImageIndex, setMainImageIndex] = useState(0)

  const fileInputRef = useRef(null)
  const previewUrlsRef = useRef([])
  useEffect(() => {
  return () => {
    previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url))
  }
}, [])

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const product = await getProductById(id)

        if (!product) {
          setError('Product not found.')
          return
        }

        if (
          !currentUser ||
          product.sellerId !== currentUser.uid
        ) {
          setError('You are not allowed to edit this product.')
          return
        }

        setFormData({
          name: product.name || '',
          price: product.price || '',
          category: product.category || '',
          condition: product.condition || 'New',
          location: product.location || '',
          image: product.image || '',
          description: product.description || '',
        })
        const savedImages =
  Array.isArray(product.images) && product.images.length > 0
    ? product.images.map((image) =>
        typeof image === 'string'
          ? { url: image, publicId: null }
          : image
      )
    : product.image
      ? [{
          url: product.image,
          publicId: product.imagePublicId || null,
        }]
      : []

setExistingImages(savedImages)

const primaryIndex = savedImages.findIndex(
  (image) => image.url === product.image
)

setMainImageIndex(primaryIndex >= 0 ? primaryIndex : 0)
      } catch (err) {
        console.error('Error loading product:', err)
        setError('Unable to load this product.')
      } finally {
        setLoading(false)
      }
    }

    if (currentUser) {
      fetchProduct()
    }
  }, [id, currentUser])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
  const handleImageSelect = (event) => {
  const selectedFiles = Array.from(event.target.files || [])

  if (!selectedFiles.length) return

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ]

  for (const file of selectedFiles) {
    if (!allowedTypes.includes(file.type)) {
      alert('Only JPG, PNG and WEBP images are allowed.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(`${file.name} exceeds the 5MB limit.`)
      event.target.value = ''
      return
    }
  }

  const totalImages =
    existingImages.length + newImageFiles.length + selectedFiles.length

  if (totalImages > 5) {
    alert('You can only have a maximum of 5 product images.')
    event.target.value = ''
    return
  }

  const previews = selectedFiles.map((file) =>
    URL.createObjectURL(file)
  )

  previewUrlsRef.current.push(...previews)

  setNewImageFiles((previous) => [...previous, ...selectedFiles])
  setNewImagePreviews((previous) => [...previous, ...previews])

  event.target.value = ''
}

const handleRemoveExistingImage = (index) => {
  setExistingImages((previous) =>
    previous.filter((_, imageIndex) => imageIndex !== index)
  )

  setMainImageIndex((previous) => {
    if (index === previous) return 0
    if (index < previous) return previous - 1
    return previous
  })
}

const handleRemoveNewImage = (index) => {
  const previewUrl = newImagePreviews[index]

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl)

    previewUrlsRef.current = previewUrlsRef.current.filter(
      (url) => url !== previewUrl
    )
  }

  setNewImageFiles((previous) =>
    previous.filter((_, imageIndex) => imageIndex !== index)
  )

  setNewImagePreviews((previous) =>
    previous.filter((_, imageIndex) => imageIndex !== index)
  )

  const removedIndex = existingImages.length + index

  setMainImageIndex((previous) => {
    if (removedIndex === previous) return 0
    if (removedIndex < previous) return previous - 1
    return previous
  })
}

const handleSetMainImage = (index) => {
  setMainImageIndex(index)
}

const allImages = [
  ...existingImages.map((image) => ({
    url: image.url,
    isNew: false,
  })),
  ...newImagePreviews.map((url) => ({
    url,
    isNew: true,
  })),
]
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!currentUser || userProfile?.role !== 'seller') {
      setError('Only registered sellers can edit products.')
      return
    }

    if (!formData.name.trim() || Number(formData.price) <= 0) {
      setError('Please enter a valid product name and price.')
      return
    }

    try {
      setSaving(true)

      const uploadedImages = newImageFiles.length
  ? await uploadProductImages(newImageFiles)
  : []

const finalImages = [
  ...existingImages,
  ...uploadedImages,
]

const selectedMainImage =
  finalImages[mainImageIndex] || finalImages[0] || null

await updateProduct(id, {
  ...formData,
  name: formData.name.trim(),
  price: Number(formData.price),
  images: finalImages,
  image: selectedMainImage?.url || '',
  imagePublicId: selectedMainImage?.publicId || null,
})

      navigate('/seller/products')
    } catch (err) {
      console.error('Error updating product:', err)
      setError('Unable to update your product. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-8 text-center">Loading product...</div>
  }

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-8">
      <div className="mx-auto max-w-3xl">

        <Link
          to="/seller/products"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#5425B5]"
        >
          <ArrowLeft size={18} />
          Back to My Listings
        </Link>

        <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6 shadow-sm sm:p-8">

          <h1 className="mb-2 text-2xl font-bold text-[#202124]">
            Edit Product
          </h1>

          <p className="mb-6 text-sm text-[#737782]">
            Update your product information.
          </p>

          {error && (
            <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Price (UGX)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="1"
                required
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              >
                {[
                  'Electronics',
                  'Fashion',
                  'Furniture',
                  'Home & Garden',
                  'Vehicles',
                  'Property',
                  'Sports',
                  'Beauty',
                  'Other',
                ].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Condition
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              >
                <option value="New">New</option>
                <option value="Used">Used</option>
                <option value="Refurbished">Refurbished</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              />
            </div>

            <div>
  <div className="flex items-center justify-between mb-3">
    <label className="block text-sm font-medium text-gray-700">
      Product Images
    </label>

    <span className="text-xs text-gray-500">
      {allImages.length}/5 images
    </span>
  </div>

  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {allImages.map((image, index) => (
      <div
        key={`${image.url}-${index}`}
        className={`relative rounded-xl overflow-hidden border-2 ${
          mainImageIndex === index
            ? 'border-purple-600'
            : 'border-gray-200'
        }`}
      >
        <img
          src={image.url}
          alt={`Product ${index + 1}`}
          className="w-full h-32 object-cover"
        />

        {mainImageIndex === index && (
          <span className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
            Main Image
          </span>
        )}

        <button
          type="button"
          onClick={() => handleSetMainImage(index)}
          className="absolute bottom-2 left-2 bg-white p-2 rounded-full shadow"
          title="Set as main image"
        >
          <Star
            size={16}
            className={
              mainImageIndex === index
                ? 'text-orange-500 fill-orange-500'
                : 'text-gray-500'
            }
          />
        </button>

        <button
          type="button"
          onClick={() =>
            image.isNew
              ? handleRemoveNewImage(
                  index - existingImages.length
                )
              : handleRemoveExistingImage(index)
          }
          className="absolute top-2 right-2 bg-white text-red-500 p-1.5 rounded-full shadow"
          title="Remove image"
        >
          <X size={16} />
        </button>
      </div>
    ))}

    {allImages.length < 5 && (
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-500 hover:border-purple-500 hover:text-purple-600 transition"
      >
        <ImagePlus size={26} />
        <span className="text-sm font-medium">Add Image</span>
      </button>
    )}
  </div>

  <input
    ref={fileInputRef}
    type="file"
    accept="image/jpeg,image/png,image/webp"
    multiple
    onChange={handleImageSelect}
    className="hidden"
  />

  <p className="text-xs text-gray-500 mt-3">
    JPG, PNG or WEBP. Maximum 5 images, 5MB each.
    Click the star to select your main image.
  </p>
</div>
            <div>
              <label className="mb-2 block text-sm font-medium">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5425B5] py-3 font-semibold text-white transition hover:bg-[#431C94] disabled:opacity-60"
            >
              <Save size={18} />
              {saving ? 'Saving Changes...' : 'Save Changes'}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default EditProductPage
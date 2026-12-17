import { useState, useContext, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, PackagePlus, ImagePlus, X } from 'lucide-react'
import { createProduct } from '../../services/productService'
import { uploadProductImages } from '../../services/cloudinaryService'
import { AuthContext } from '../../context/AuthContext'

function AddProductPage() {
  const navigate = useNavigate()
  const { currentUser, userProfile } = useContext(AuthContext)

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    condition: 'New',
    location: '',
    description: '',
  })

  const [imageFiles, setImageFiles] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const previewUrlsRef = useRef([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
  return () => {
    previewUrlsRef.current.forEach((preview) => {
      URL.revokeObjectURL(preview)
    })
  }
}, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || [])

    if (selectedFiles.length === 0) return

    if (imageFiles.length + selectedFiles.length > 5) {
      setError('You can upload a maximum of 5 images.')
      e.target.value = ''
      return
    }

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ]

    for (const file of selectedFiles) {
      if (!allowedTypes.includes(file.type)) {
        setError('Only JPG, PNG and WEBP images are allowed.')
        e.target.value = ''
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        setError('Each image must not exceed 5MB.')
        e.target.value = ''
        return
      }
    }

    setError('')

    setImageFiles((prev) => [...prev, ...selectedFiles])

    const newPreviews = selectedFiles.map((file) =>
  URL.createObjectURL(file)
)

previewUrlsRef.current.push(...newPreviews)

setImagePreviews((prev) => [...prev, ...newPreviews])

    e.target.value = ''
  }

  const removeImage = (index) => {
    URL.revokeObjectURL(imagePreviews[index])

previewUrlsRef.current = previewUrlsRef.current.filter(
  (preview) => preview !== imagePreviews[index]
)
    setImageFiles((prev) => prev.filter((_, i) => i !== index))

    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!currentUser || userProfile?.role !== 'seller') {
      setError('Only registered sellers can add products.')
      return
    }

    if (Number(formData.price) <= 0) {
      setError('Please enter a valid product price.')
      return
    }

    if (imageFiles.length === 0) {
      setError('Please select at least one product image.')
      return
    }

    try {
      setLoading(true)

      // Upload all product images to Cloudinary
      const uploadedImages = await uploadProductImages(imageFiles)

      // Save product information to Firestore
      await createProduct({
        ...formData,
        price: Number(formData.price),

        // First image is the main product image
        image: uploadedImages[0].url,
        imagePublicId: uploadedImages[0].publicId,

        // Store all uploaded images
        images: uploadedImages,

        seller: userProfile.fullName || currentUser.email,
      })

      // Redirect to the correct seller dashboard
      navigate(
        userProfile.sellerType === 'business'
          ? '/seller/business'
          : '/seller/individual'
      )
    } catch (err) {
      console.error('Error creating product:', err)
      setError(err.message || 'Unable to add your product. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-vendora-bg px-4 py-10">
      <div className="mx-auto max-w-3xl">

        <Link
          to="/seller"
          className="mb-6 inline-flex items-center gap-2 font-medium text-vendora-purple"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="rounded-2xl border border-vendora-border bg-white p-6 sm:p-8">

          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3">
              <PackagePlus size={26} className="text-vendora-purple" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-vendora-dark">
                Add New Product
              </h1>

              <p className="mt-1 text-sm text-vendora-muted">
                List a new product on Vendora.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {error && (
              <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Product Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Product Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. iPhone 13 Pro 256GB"
                required
                className="w-full rounded-xl border border-vendora-border px-4 py-3 outline-none focus:border-vendora-purple"
              />
            </div>

            {/* Product Price */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Price (UGX)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 1850000"
                min="1"
                required
                className="w-full rounded-xl border border-vendora-border px-4 py-3 outline-none focus:border-vendora-purple"
              />
            </div>

            {/* Product Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-vendora-border bg-white px-4 py-3 outline-none focus:border-vendora-purple"
              >
                <option value="">Select a category</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Furniture">Furniture</option>
                <option value="Home & Garden">Home & Garden</option>
                <option value="Vehicles">Vehicles</option>
                <option value="Property">Property</option>
                <option value="Sports">Sports</option>
                <option value="Beauty">Beauty</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Product Condition */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Product Condition
              </label>

              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-vendora-border bg-white px-4 py-3 outline-none focus:border-vendora-purple"
              >
                <option value="New">Brand New</option>
                <option value="Used">Used</option>
                <option value="Refurbished">Refurbished</option>
              </select>
            </div>

            {/* Product Location */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Kampala, Ntinda, Entebbe"
                required
                className="w-full rounded-xl border border-vendora-border px-4 py-3 outline-none focus:border-vendora-purple"
              />
            </div>

            {/* Product Images */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Product Images
              </label>

              <p className="mb-3 text-xs text-vendora-muted">
                Upload up to 5 images. The first image will be your main product image.
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                {imagePreviews.map((preview, index) => (
                  <div
                    key={preview}
                    className="relative overflow-hidden rounded-xl border border-vendora-border"
                  >
                    <img
                      src={preview}
                      alt={`Product preview ${index + 1}`}
                      className="h-36 w-full bg-gray-50 object-contain"
                    />

                    {index === 0 && (
                      <span className="absolute bottom-0 left-0 right-0 bg-vendora-purple px-2 py-1 text-center text-xs font-semibold text-white">
                        Main Image
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-500 shadow hover:bg-red-50"
                      aria-label={`Remove image ${index + 1}`}
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))}

                {imageFiles.length < 5 && (
                  <label
                    htmlFor="productImage"
                    className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-vendora-border p-4 text-center transition hover:border-vendora-purple hover:bg-purple-50"
                  >
                    <ImagePlus
                      size={32}
                      className="mb-2 text-vendora-purple"
                    />

                    <span className="text-sm font-semibold text-vendora-dark">
                      Add Images
                    </span>

                    <span className="mt-1 text-xs text-vendora-muted">
                      {imageFiles.length}/5 selected
                    </span>

                    <input
                      id="productImage"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}

              </div>

              <p className="mt-3 text-xs text-vendora-muted">
                JPG, PNG or WEBP · Maximum 5MB per image
              </p>
            </div>

            {/* Product Description */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-vendora-dark">
                Product Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product, its features and any important details..."
                rows={5}
                required
                className="w-full resize-none rounded-xl border border-vendora-border px-4 py-3 outline-none focus:border-vendora-purple"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-vendora-purple py-3.5 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Uploading & Publishing...' : 'Publish Product'}
            </button>

          </form>

        </div>
      </div>
    </div>
  )
}

export default AddProductPage
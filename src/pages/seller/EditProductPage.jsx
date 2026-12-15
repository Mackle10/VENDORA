import { useState, useEffect, useContext } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'
import {
  getProductById,
  updateProduct,
} from '../../services/productService'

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

      await updateProduct(id, {
        ...formData,
        name: formData.name.trim(),
        price: Number(formData.price),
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
              <label className="mb-2 block text-sm font-medium">
                Product Image URL
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#E8EAF0] p-3 outline-none focus:border-[#5425B5]"
              />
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
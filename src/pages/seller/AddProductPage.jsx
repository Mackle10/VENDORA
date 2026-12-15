import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, PackagePlus } from 'lucide-react'
import { createProduct } from '../../services/productService'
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
    image: '',
    description: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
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
    setError('Only registered sellers can add products.')
    return
  }

  if (Number(formData.price) <= 0) {
    setError('Please enter a valid product price.')
    return
  }

  try {
    setLoading(true)

    await createProduct({
      ...formData,
      price: Number(formData.price),
      seller: userProfile.fullName || currentUser.email,
    })

    navigate('/seller')
  } catch (err) {
    console.error('Error creating product:', err)
    setError('Unable to add your product. Please try again.')
  } finally {
    setLoading(false)
  }
}
return (
  <div className="min-h-screen bg-vendora-bg py-10 px-4">
    <div className="max-w-3xl mx-auto">

      <Link
        to="/seller"
        className="inline-flex items-center gap-2 text-vendora-purple mb-6 font-medium"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      <div className="bg-white rounded-2xl border border-vendora-border p-6 sm:p-8">

        <div className="flex items-center gap-3 mb-8">
          <div className="bg-purple-50 p-3 rounded-xl">
            <PackagePlus size={26} className="text-vendora-purple" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-vendora-dark">
              Add New Product
            </h1>
            <p className="text-sm text-vendora-muted mt-1">
              List a new product on Vendora.
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">

  {error && (
    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">
      {error}
    </div>
  )}

  {/* Product Name */}
  <div>
    <label className="block text-sm font-semibold text-vendora-dark mb-2">
      Product Name
    </label>

    <input
      type="text"
      name="name"
      value={formData.name}
      onChange={handleChange}
      placeholder="e.g. iPhone 13 Pro 256GB"
      required
      className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple"
    />
  </div>
  {/* Product Price */}
<div>
  <label className="block text-sm font-semibold text-vendora-dark mb-2">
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
    className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple"
  />
</div>
{/* Product Category */}
<div>
  <label className="block text-sm font-semibold text-vendora-dark mb-2">
    Category
  </label>

  <select
    name="category"
    value={formData.category}
    onChange={handleChange}
    required
    className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple bg-white"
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
  <label className="block text-sm font-semibold text-vendora-dark mb-2">
    Product Condition
  </label>

  <select
    name="condition"
    value={formData.condition}
    onChange={handleChange}
    required
    className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple bg-white"
  >
    <option value="New">Brand New</option>
    <option value="Used">Used</option>
    <option value="Refurbished">Refurbished</option>
  </select>
</div>
{/* Product Location */}
<div>
  <label className="block text-sm font-semibold text-vendora-dark mb-2">
    Location
  </label>

  <input
    type="text"
    name="location"
    value={formData.location}
    onChange={handleChange}
    placeholder="e.g. Kampala, Ntinda, Entebbe"
    required
    className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple"
  />
</div>
{/* Product Image */}
<div>
  <label className="block text-sm font-semibold text-vendora-dark mb-2">
    Product Image URL
  </label>

  <input
    type="url"
    name="image"
    value={formData.image}
    onChange={handleChange}
    placeholder="https://example.com/product-image.jpg"
    required
    className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple"
  />

  <p className="text-xs text-vendora-muted mt-2">
    Enter a direct link to your product image.
  </p>
</div>

{/* Product Description */}
<div>
  <label className="block text-sm font-semibold text-vendora-dark mb-2">
    Product Description
  </label>

  <textarea
    name="description"
    value={formData.description}
    onChange={handleChange}
    placeholder="Describe your product, its features and any important details..."
    rows={5}
    required
    className="w-full border border-vendora-border rounded-xl px-4 py-3 outline-none focus:border-vendora-purple resize-none"
  />
</div>

{/* Submit Button */}
<button
  type="submit"
  disabled={loading}
  className="w-full bg-vendora-purple text-white py-3.5 rounded-xl font-semibold hover:bg-purple-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? 'Publishing Product...' : 'Publish Product'}
</button>


</form>

      </div>
    </div>
  </div>
)
}

export default AddProductPage
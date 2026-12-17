import { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  Search,
  Filter,
  CheckCircle,
  PauseCircle,
  XCircle,
} from 'lucide-react'
import {
  getProductsBySeller,
  deleteProduct,
  updateProductStatus,
} from '../../services/productService'
import { AuthContext } from '../../context/AuthContext'
import ProductCard from '../../components/products/ProductCard'

function MyProductsPage() {
  const { currentUser } = useContext(AuthContext)

  const [myProducts, setMyProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [updatingProduct, setUpdatingProduct] = useState(null)
  const handleDelete = async (productId) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this product? This action cannot be undone.'
  )

  if (!confirmed) return

  try {
    await deleteProduct(productId)

    setMyProducts((prev) =>
      prev.filter((product) => product.id !== productId)
    )
  } catch (err) {
    console.error('Error deleting product:', err)
    setError('Unable to delete this product. Please try again.')
  }
}
const handleStatusChange = async (productId, newStatus) => {
  try {
    setUpdatingProduct(productId)
    setError('')

    await updateProductStatus(productId, newStatus)

    setMyProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? { ...product, status: newStatus }
          : product
      )
    )
  } catch (err) {
    console.error('Error updating product status:', err)
    setError('Unable to update product status. Please try again.')
  } finally {
    setUpdatingProduct(null)
  }
}

  useEffect(() => {
  const fetchMyProducts = async () => {
    if (!currentUser) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)

      const products = await getProductsBySeller(currentUser.uid)

      setMyProducts(products)
    } catch (err) {
      console.error('Error fetching seller products:', err)
      setError('Unable to load your products. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  fetchMyProducts()
}, [currentUser])

const filteredProducts = myProducts.filter((product) => {
  const matchesSearch =
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.location?.toLowerCase().includes(searchTerm.toLowerCase())

  const productStatus = product.status || 'active'

  const matchesStatus =
    statusFilter === 'all' || productStatus === statusFilter

  return matchesSearch && matchesStatus
})
const totalListings = myProducts.length

const activeListings = myProducts.filter(
  (product) => (product.status || 'active') === 'active'
).length

const pausedListings = myProducts.filter(
  (product) => product.status === 'paused'
).length

const soldListings = myProducts.filter(
  (product) => product.status === 'sold'
).length

return (
  <div className="min-h-screen bg-vendora-bg py-10 px-4">
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold text-vendora-purple mb-2">
            SELLER CENTRE
          </p>

          <h1 className="text-3xl font-bold text-vendora-dark">
            My Listings
          </h1>

          <p className="text-vendora-muted mt-2">
            Manage all the products you've published on Vendora.
          </p>
        </div>

        <Link
          to="/seller/products/new"
          className="inline-flex items-center justify-center gap-2 bg-vendora-purple text-white px-5 py-3 rounded-xl font-semibold hover:bg-purple-800 transition"
        >
          <Plus size={18} />
          Add New Product
        </Link>
      </div>

      {/* Product Statistics */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

  {/* Total Listings */}
  <div className="bg-white border border-vendora-border rounded-2xl p-5">
    <p className="text-sm text-vendora-muted">Total Listings</p>
    <h2 className="text-3xl font-bold text-vendora-dark mt-2">
      {totalListings}
    </h2>
  </div>

  {/* Active */}
  <div className="bg-white border border-vendora-border rounded-2xl p-5">
    <p className="text-sm text-vendora-muted">Active</p>
    <h2 className="text-3xl font-bold text-green-600 mt-2">
      {activeListings}
    </h2>
  </div>

  {/* Paused */}
  <div className="bg-white border border-vendora-border rounded-2xl p-5">
    <p className="text-sm text-vendora-muted">Paused</p>
    <h2 className="text-3xl font-bold text-orange-500 mt-2">
      {pausedListings}
    </h2>
  </div>

  {/* Sold */}
  <div className="bg-white border border-vendora-border rounded-2xl p-5">
    <p className="text-sm text-vendora-muted">Sold</p>
    <h2 className="text-3xl font-bold text-vendora-purple mt-2">
      {soldListings}
    </h2>
  </div>

</div>

      {/* Search and Filters */}
<div className="bg-white border border-vendora-border rounded-2xl p-5 mb-8">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    {/* Search */}
    <div className="relative">
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-vendora-muted"
      />

      <input
        type="text"
        placeholder="Search products, categories or locations..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-12 pr-4 py-3 border border-vendora-border rounded-xl outline-none focus:border-vendora-purple"
      />
    </div>

    {/* Status Filter */}
    <div className="relative">
      <Filter
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-vendora-muted"
      />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-full pl-12 pr-4 py-3 border border-vendora-border rounded-xl outline-none focus:border-vendora-purple bg-white"
      >
        <option value="all">All Listings</option>
        <option value="active">Active</option>
        <option value="paused">Paused</option>
        <option value="sold">Sold</option>
        <option value="draft">Draft</option>
      </select>
    </div>

  </div>
</div>

      {/* Loading */}
      {loading && (
        <p className="text-vendora-muted text-center py-10">
          Loading your listings...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && myProducts.length === 0 && (
        <div className="bg-white border border-vendora-border rounded-2xl p-12 text-center">
          <Package size={45} className="text-vendora-purple mx-auto mb-4" />

          <h2 className="text-xl font-bold text-vendora-dark">
            No products yet
          </h2>

          <p className="text-vendora-muted mt-2 mb-6">
            Start selling by adding your first product.
          </p>

          <Link
            to="/seller/products/new"
            className="inline-flex items-center gap-2 bg-vendora-purple text-white px-5 py-3 rounded-xl font-semibold"
          >
            <Plus size={18} />
            Add Your First Product
          </Link>
        </div>
      )}

      {/* Products Grid */}
{!loading && filteredProducts.length > 0 && (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {filteredProducts.map((product) => (
      <div key={product.id} className="relative">

        <ProductCard product={product} />

        {/* Edit and Delete Actions */}
        <div className="absolute right-3 top-3 z-10 flex gap-2">
          <Link
            to={`/seller/products/edit/${product.id}`}
            className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#5425B5] shadow-md hover:bg-purple-50"
          >
            <Pencil size={16} />
            Edit
          </Link>

          <button
            onClick={() => handleDelete(product.id)}
            className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-red-600 shadow-md hover:bg-red-50"
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>

        {/* Product Availability */}
        <div className="mt-3 bg-white border border-vendora-border rounded-xl p-3">
          <label className="block text-sm font-medium text-vendora-dark mb-2">
            Availability
          </label>

          <select
            value={product.status || 'active'}
            onChange={(e) =>
              handleStatusChange(product.id, e.target.value)
            }
            disabled={updatingProduct === product.id}
            className="w-full border border-vendora-border rounded-lg px-3 py-2 text-sm outline-none focus:border-vendora-purple disabled:opacity-50"
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="sold">Sold</option>
            <option value="draft">Draft</option>
          </select>

          {updatingProduct === product.id && (
            <p className="text-xs text-vendora-muted mt-2">
              Updating status...
            </p>
          )}
        </div>

      </div>
    ))}
  </div>
)}

{/* No Search Results */}
{!loading && myProducts.length > 0 && filteredProducts.length === 0 && (
  <div className="bg-white border border-vendora-border rounded-2xl p-12 text-center">
    <Package size={40} className="text-vendora-muted mx-auto mb-4" />

    <h2 className="text-xl font-bold text-vendora-dark">
      No listings found
    </h2>

    <p className="text-vendora-muted mt-2">
      Try changing your search term or status filter.
    </p>
  </div>
)}
    </div>
  </div>
)
}

export default MyProductsPage

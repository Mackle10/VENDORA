import { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import { Package, Plus, Pencil, Trash2 } from 'lucide-react'
import {
  getProductsBySeller,
  deleteProduct,
} from '../../services/productService'
import { AuthContext } from '../../context/AuthContext'
import ProductCard from '../../components/products/ProductCard'

function MyProductsPage() {
  const { currentUser } = useContext(AuthContext)

  const [myProducts, setMyProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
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

      {/* Product Count */}
      <div className="bg-white border border-vendora-border rounded-2xl p-5 mb-8">
        <p className="text-sm text-vendora-muted">Total Listings</p>
        <h2 className="text-3xl font-bold text-vendora-dark mt-1">
          {myProducts.length}
        </h2>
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
      {!loading && myProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         {myProducts.map((product) => (
  <div key={product.id} className="relative">
    <ProductCard product={product} />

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
  </div>
))}
        </div>
      )}

    </div>
  </div>
)
}

export default MyProductsPage
import { useEffect, useState } from 'react'
import {
  Search,
  RefreshCw,
  Package,
  CheckCircle,
  PauseCircle,
  ShoppingBag,
} from 'lucide-react'
import { getAllProducts } from '../../services/adminService'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadProducts() {
    try {
      setLoading(true)
      setError('')

      const data = await getAllProducts()
      setProducts(data)
    } catch (err) {
      console.error('Error loading products:', err)
      setError('Unable to load products.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const getStatus = (product) => product.status || 'active'

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.seller?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || getStatus(product) === statusFilter

    return matchesSearch && matchesStatus
  })

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      icon: Package,
    },
    {
      label: 'Active Listings',
      value: products.filter((p) => getStatus(p) === 'active').length,
      icon: CheckCircle,
    },
    {
      label: 'Paused Listings',
      value: products.filter((p) => getStatus(p) === 'paused').length,
      icon: PauseCircle,
    },
    {
      label: 'Sold Products',
      value: products.filter((p) => getStatus(p) === 'sold').length,
      icon: ShoppingBag,
    },
  ]

  const formatDate = (timestamp) => {
    if (!timestamp) return '—'

    const date = timestamp.toDate
      ? timestamp.toDate()
      : new Date(timestamp)

    return date.toLocaleDateString()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">
            Products Management
          </h2>
          <p className="text-sm text-[#737782] mt-1">
            View and monitor all marketplace listings.
          </p>
        </div>

        <button
          onClick={loadProducts}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF0] text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="bg-white border border-[#E8EAF0] rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#737782]">{stat.label}</p>
                <div className="p-2 rounded-xl bg-purple-50 text-[#5425B5]">
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#202124] mt-3">
                {loading ? '...' : stat.value}
              </h3>
            </div>
          )
        })}
      </div>

      <div className="bg-white border border-[#E8EAF0] rounded-2xl p-5">
        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search products, categories or sellers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="sold">Sold</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          {loading ? (
            <p className="text-center py-12 text-[#737782]">
              Loading products...
            </p>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 mb-3">{error}</p>
              <button
                onClick={loadProducts}
                className="text-[#5425B5] font-medium"
              >
                Try again
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <p className="text-center py-12 text-[#737782]">
              No products found.
            </p>
          ) : (
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-[#E8EAF0] text-xs text-[#737782] uppercase">
                  <th className="py-4 px-3">Product</th>
                  <th className="py-4 px-3">Category</th>
                  <th className="py-4 px-3">Price</th>
                  <th className="py-4 px-3">Seller</th>
                  <th className="py-4 px-3">Status</th>
                  <th className="py-4 px-3">Date Added</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-[#E8EAF0] last:border-0 hover:bg-gray-50"
                  >
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image || '/placeholder.png'}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover bg-gray-100"
                        />

                        <div>
                          <p className="font-medium text-[#202124]">
                            {product.name || 'Unnamed product'}
                          </p>
                          <p className="text-xs text-[#737782]">
                            ID: {product.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-3 text-sm text-[#737782]">
                      {product.category || '—'}
                    </td>

                    <td className="py-4 px-3 text-sm font-semibold text-[#202124]">
                      UGX {Number(product.price || 0).toLocaleString()}
                    </td>

                    <td className="py-4 px-3 text-sm text-[#737782]">
                      {product.seller || product.sellerId || '—'}
                    </td>

                    <td className="py-4 px-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        {getStatus(product)}
                      </span>
                    </td>

                    <td className="py-4 px-3 text-sm text-[#737782]">
                      {formatDate(product.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {!loading && !error && (
          <p className="text-sm text-[#737782] mt-4">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        )}
      </div>
    </div>
  )
}

export default ProductsPage
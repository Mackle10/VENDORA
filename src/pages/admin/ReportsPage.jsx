import { useEffect, useState } from 'react'
import {
  Users,
  Store,
  Package,
  TrendingUp,
  RefreshCw,
} from 'lucide-react'

import {
  getAllUsers,
  getAllSellers,
  getAllProducts,
} from '../../services/adminService'

function ReportsPage() {
  const [users, setUsers] = useState([])
  const [sellers, setSellers] = useState([])
  const [products, setProducts] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [lastUpdated, setLastUpdated] = useState(null)

async function loadReportData() {
  try {
    setLoading(true)
    setError('')

    const [usersData, sellersData, productsData] = await Promise.all([
      getAllUsers(),
      getAllSellers(),
      getAllProducts(),
    ])

    setUsers(usersData)
    setSellers(sellersData)
    setProducts(productsData)
    setLastUpdated(new Date())
  } catch (err) {
    console.error('Error loading reports:', err)
    setError('Unable to load marketplace reports.')
  } finally {
    setLoading(false)
  }
}

useEffect(() => {
  loadReportData()
}, [])

const totalCustomers = users.filter(
  (user) => user.role === 'customer'
).length

const totalSellers = sellers.length

const individualSellers = sellers.filter(
  (seller) => seller.sellerType === 'individual'
).length

const businessSellers = sellers.filter(
  (seller) => seller.sellerType === 'business'
).length

const activeProducts = products.filter(
  (product) => (product.status || 'active') === 'active'
).length

const pausedProducts = products.filter(
  (product) => product.status === 'paused'
).length

const soldProducts = products.filter(
  (product) => product.status === 'sold'
).length

const draftProducts = products.filter(
  (product) => product.status === 'draft'
).length

const reportCards = [
  {
    label: 'Total Users',
    value: users.length,
    icon: Users,
    description: `${totalCustomers} customers`,
  },
  {
    label: 'Total Sellers',
    value: totalSellers,
    icon: Store,
    description: `${individualSellers} individual · ${businessSellers} business`,
  },
  {
    label: 'Total Products',
    value: products.length,
    icon: Package,
    description: `${activeProducts} active listings`,
  },
  {
    label: 'Products Sold',
    value: soldProducts,
    icon: TrendingUp,
    description: `${pausedProducts} paused · ${draftProducts} drafts`,
  },
]

 return (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">
          Marketplace Reports
        </h2>
        <p className="text-sm text-[#737782] mt-1">
          Monitor marketplace growth and activity.
        </p>
      </div>

      <button
        onClick={loadReportData}
        disabled={loading}
        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF0] text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
      >
        <RefreshCw size={16} />
        Refresh Reports
      </button>
    </div>

    {error && (
      <div className="bg-red-50 text-red-600 rounded-xl p-4 text-sm">
        {error}
      </div>
    )}

    {/* Statistics Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {reportCards.map((card) => {
        const Icon = card.icon

        return (
          <div
            key={card.label}
            className="bg-white border border-[#E8EAF0] rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">
                {card.label}
              </p>

              <div className="p-2 rounded-xl bg-purple-50 text-[#5425B5]">
                <Icon size={19} />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-[#202124] mt-3">
              {loading ? '...' : card.value.toLocaleString()}
            </h3>

            <p className="text-xs text-[#737782] mt-2">
              {loading ? 'Loading data...' : card.description}
            </p>
          </div>
        )
      })}
    </div>

    {/* Product Status Report */}
    <div className="bg-white border border-[#E8EAF0] rounded-2xl p-6">
      <h3 className="text-lg font-bold text-[#202124]">
        Product Status Breakdown
      </h3>

      <p className="text-sm text-[#737782] mt-1">
        Overview of marketplace listing statuses.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {[
          { label: 'Active', value: activeProducts },
          { label: 'Paused', value: pausedProducts },
          { label: 'Sold', value: soldProducts },
          { label: 'Draft', value: draftProducts },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-[#F8F9FC] rounded-xl p-4"
          >
            <p className="text-sm text-[#737782]">
              {item.label}
            </p>

            <p className="text-2xl font-bold text-[#202124] mt-2">
              {loading ? '...' : item.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Seller Report */}
    <div className="bg-white border border-[#E8EAF0] rounded-2xl p-6">
      <h3 className="text-lg font-bold text-[#202124]">
        Seller Distribution
      </h3>

      <div className="space-y-5 mt-6">
        {[
          {
            label: 'Individual Sellers',
            value: individualSellers,
            total: totalSellers,
          },
          {
            label: 'Business Sellers',
            value: businessSellers,
            total: totalSellers,
          },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[#737782]">
                {item.label}
              </span>

              <span className="font-semibold text-[#202124]">
                {loading ? '...' : item.value}
              </span>
            </div>

            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#5425B5] rounded-full transition-all"
                style={{
                  width: `${
                    item.total > 0
                      ? (item.value / item.total) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>

    {lastUpdated && !loading && (
      <p className="text-xs text-[#737782] text-right">
        Last updated: {lastUpdated.toLocaleString()}
      </p>
    )}
  </div>
)
}

export default ReportsPage
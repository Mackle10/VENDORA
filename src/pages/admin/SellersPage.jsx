import { useEffect, useState } from 'react'
import {
  Search,
  Store,
  UserRound,
  Building2,
  RefreshCw,
  Package,
} from 'lucide-react'

import { getAllSellers } from '../../services/adminService'

function SellersPage() {
  const [sellers, setSellers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sellerFilter, setSellerFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadSellers() {
    try {
      setLoading(true)
      setError('')

      const data = await getAllSellers()
      setSellers(data)
    } catch (error) {
      console.error('Error loading sellers:', error)
      setError('Unable to load sellers. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSellers()
  }, [])

  const filteredSellers = sellers.filter((seller) => {
    const matchesSearch =
      (seller.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (seller.email || '').toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType =
      sellerFilter === 'all' || seller.sellerType === sellerFilter

    return matchesSearch && matchesType
  })

  const individualSellers = sellers.filter(
    (seller) => seller.sellerType === 'individual'
  ).length

  const businessSellers = sellers.filter(
    (seller) => seller.sellerType === 'business'
  ).length

  return (
    <div>
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#202124]">
            Seller Management
          </h1>

          <p className="text-sm text-[#737782] mt-2">
            Monitor and manage individual and business sellers.
          </p>
        </div>

        <button
          onClick={loadSellers}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF0] bg-white text-sm font-medium text-[#5425B5] hover:bg-purple-50 transition disabled:opacity-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {[
          {
            title: 'Total Sellers',
            value: sellers.length,
            icon: Store,
            color: 'bg-purple-50 text-[#5425B5]',
          },
          {
            title: 'Individual Sellers',
            value: individualSellers,
            icon: UserRound,
            color: 'bg-blue-50 text-blue-600',
          },
          {
            title: 'Business Sellers',
            value: businessSellers,
            icon: Building2,
            color: 'bg-orange-50 text-[#FF8A35]',
          },
        ].map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="bg-white border border-[#E8EAF0] rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-[#737782]">
                  {stat.title}
                </span>

                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#202124]">
                {loading ? '...' : stat.value.toLocaleString()}
              </h3>
            </div>
          )
        })}
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-[#E8EAF0] rounded-2xl p-5 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A3AB]"
            />

            <input
              type="text"
              placeholder="Search sellers by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#E8EAF0] outline-none focus:border-[#5425B5] text-sm"
            />
          </div>

          <select
            value={sellerFilter}
            onChange={(e) => setSellerFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-[#E8EAF0] outline-none focus:border-[#5425B5] text-sm bg-white text-[#737782]"
          >
            <option value="all">All Sellers</option>
            <option value="individual">Individual Sellers</option>
            <option value="business">Business Sellers</option>
          </select>
        </div>
      </div>

      {/* Sellers Table */}
      <div className="bg-white border border-[#E8EAF0] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[#E8EAF0]">
          <h3 className="font-bold text-[#202124]">
            Registered Sellers
          </h3>

          <p className="text-xs text-[#737782] mt-1">
            {loading
              ? 'Loading sellers...'
              : `${filteredSellers.length} sellers found`}
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#737782]">
            Loading sellers...
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <p className="text-sm text-red-500 mb-4">{error}</p>

            <button
              onClick={loadSellers}
              className="text-sm text-[#5425B5] font-semibold"
            >
              Try again
            </button>
          </div>
        ) : filteredSellers.length === 0 ? (
          <div className="py-16 text-center">
            <Store size={35} className="mx-auto text-[#D5D7DE]" />

            <p className="text-sm text-[#737782] mt-3">
              No sellers found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F8F9FC]">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    SELLER
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    EMAIL
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    SELLER TYPE
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    JOINED
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8EAF0]">
                {filteredSellers.map((seller) => (
                  <tr
                    key={seller.id}
                    className="hover:bg-[#F8F9FC] transition"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-50 text-[#5425B5] flex items-center justify-center font-bold">
                          {(seller.fullName || 'S')
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <span className="text-sm font-semibold text-[#202124] whitespace-nowrap">
                          {seller.fullName || 'Unnamed Seller'}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#737782]">
                      {seller.email || 'No email'}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap ${
                          seller.sellerType === 'business'
                            ? 'bg-orange-50 text-[#FF8A35]'
                            : 'bg-blue-50 text-blue-600'
                        }`}
                      >
                        {seller.sellerType === 'business'
                          ? 'Business Seller'
                          : 'Individual Seller'}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#737782] whitespace-nowrap">
                      {seller.createdAt?.toDate
                        ? seller.createdAt.toDate().toLocaleDateString()
                        : 'Unavailable'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default SellersPage
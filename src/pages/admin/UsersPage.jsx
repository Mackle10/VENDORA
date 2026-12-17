import { useEffect, useState } from 'react'
import {
  Search,
  Users,
  UserRound,
  Store,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react'

import { getAllUsers } from '../../services/adminService'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadUsers() {
    try {
      setLoading(true)
      setError('')

      const data = await getAllUsers()
      setUsers(data)
    } catch (error) {
      console.error('Error loading users:', error)
      setError('Unable to load users. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      (user.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.email || '').toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole =
      roleFilter === 'all' ||
      (roleFilter === 'seller' && user.role === 'seller') ||
      (roleFilter === 'individual' &&
        user.role === 'seller' &&
        user.sellerType === 'individual') ||
      (roleFilter === 'business' &&
        user.role === 'seller' &&
        user.sellerType === 'business') ||
      user.role === roleFilter

    return matchesSearch && matchesRole
  })

  function getAccountType(user) {
    if (user.role === 'admin') return 'Administrator'

    if (user.role === 'seller') {
      return user.sellerType === 'business'
        ? 'Business Seller'
        : 'Individual Seller'
    }

    return 'Customer'
  }

  function getRoleStyle(user) {
    if (user.role === 'admin') {
      return 'bg-purple-50 text-[#5425B5]'
    }

    if (user.role === 'seller') {
      return 'bg-orange-50 text-[#FF8A35]'
    }

    return 'bg-blue-50 text-blue-600'
  }

  return (
    <div>
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#202124]">
            User Management
          </h1>

          <p className="text-sm text-[#737782] mt-2">
            View and manage all registered Vendora accounts.
          </p>
        </div>

        <button
          onClick={loadUsers}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF0] bg-white text-sm font-medium text-[#5425B5] hover:bg-purple-50 transition disabled:opacity-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* User Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {[
          {
            title: 'Total Users',
            value: users.length,
            icon: Users,
            color: 'bg-blue-50 text-blue-600',
          },
          {
            title: 'Customers',
            value: users.filter((user) => user.role === 'customer').length,
            icon: UserRound,
            color: 'bg-green-50 text-green-600',
          },
          {
            title: 'Sellers',
            value: users.filter((user) => user.role === 'seller').length,
            icon: Store,
            color: 'bg-orange-50 text-[#FF8A35]',
          },
          {
            title: 'Administrators',
            value: users.filter((user) => user.role === 'admin').length,
            icon: ShieldCheck,
            color: 'bg-purple-50 text-[#5425B5]',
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

      {/* Search and Filters */}
      <div className="bg-white border border-[#E8EAF0] rounded-2xl p-5 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A3AB]"
            />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#E8EAF0] outline-none focus:border-[#5425B5] text-sm"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-[#E8EAF0] outline-none focus:border-[#5425B5] text-sm bg-white text-[#737782]"
          >
            <option value="all">All Account Types</option>
            <option value="customer">Customers</option>
            <option value="individual">Individual Sellers</option>
            <option value="business">Business Sellers</option>
            <option value="admin">Administrators</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border border-[#E8EAF0] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[#E8EAF0]">
          <h3 className="font-bold text-[#202124]">
            Registered Accounts
          </h3>

          <p className="text-xs text-[#737782] mt-1">
            {loading ? 'Loading accounts...' : `${filteredUsers.length} accounts found`}
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#737782]">
            Loading users...
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <p className="text-sm text-red-500 mb-4">{error}</p>

            <button
              onClick={loadUsers}
              className="text-sm text-[#5425B5] font-semibold"
            >
              Try again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="py-16 text-center">
            <Users size={35} className="mx-auto text-[#D5D7DE]" />

            <p className="text-sm text-[#737782] mt-3">
              No users found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F8F9FC]">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    USER
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    EMAIL
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    ACCOUNT TYPE
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[#737782]">
                    REGISTRATION DATE
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8EAF0]">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-[#F8F9FC] transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-50 text-[#5425B5] flex items-center justify-center font-bold">
                          {(user.fullName || 'U').charAt(0).toUpperCase()}
                        </div>

                        <span className="text-sm font-semibold text-[#202124] whitespace-nowrap">
                          {user.fullName || 'Unnamed User'}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#737782]">
                      {user.email || 'No email'}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap ${getRoleStyle(user)}`}>
                        {getAccountType(user)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#737782] whitespace-nowrap">
                      {user.createdAt?.toDate
                        ? user.createdAt.toDate().toLocaleDateString()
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

export default UsersPage
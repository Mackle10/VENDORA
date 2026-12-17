import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  Tags,
  Flag,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  ChevronDown,
  LogOut,
  ShieldCheck,
} from 'lucide-react'
import {
  getAdminStats,
  getRecentUsers,
  getRecentProducts,
} from '../../services/adminService'
import UsersPage from './UsersPage'
import SellersPage from './SellersPage'
import ProductsPage from './ProductsPage'
import CategoriesPage from './CategoriesPage'
import ReportsPage from './ReportsPage'
import SettingsPage from './SettingsPage'

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Users', icon: Users },
  { name: 'Sellers', icon: Store },
  { name: 'Products', icon: Package },
  { name: 'Categories', icon: Tags },
  { name: 'Reports', icon: Flag },
  { name: 'Settings', icon: Settings },
]

function AdminDashboard() {
  const [activePage, setActivePage] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [stats, setStats] = useState({
  totalUsers: 0,
  totalSellers: 0,
  totalProducts: 0,
  activeListings: 0,
})

const [recentUsers, setRecentUsers] = useState([])
const [recentProducts, setRecentProducts] = useState([])
const [dataLoading, setDataLoading] = useState(true)
const [dataError, setDataError] = useState('')

useEffect(() => {
  async function loadDashboardData() {
    try {
      setDataLoading(true)
      setDataError('')

      const [statsData, usersData, productsData] = await Promise.all([
        getAdminStats(),
        getRecentUsers(),
        getRecentProducts(),
      ])

      setStats(statsData)
      setRecentUsers(usersData)
      setRecentProducts(productsData)
    } catch (error) {
      console.error('Error loading admin dashboard:', error)
      setDataError('Unable to load dashboard data.')
    } finally {
      setDataLoading(false)
    }
  }

  loadDashboardData()
}, [])

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E8EAF0] flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-[#E8EAF0]">
          <div>
            <h1 className="text-2xl font-bold text-[#5425B5]">
              Vendora<span className="text-[#FF8A35]">.</span>
            </h1>
            <p className="text-xs text-[#737782] mt-0.5">
              Administration Panel
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#737782]"
          >
            <X size={22} />
          </button>
        </div>

        {/* Admin Profile */}
        <div className="p-5">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FC]">
            <div className="w-10 h-10 rounded-full bg-[#5425B5] text-white flex items-center justify-center">
              <ShieldCheck size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#202124]">
                Administrator
              </p>
              <p className="text-xs text-[#737782]">
                Platform Management
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-2 space-y-1">
          <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-[#A0A3AB]">
            Main Menu
          </p>

          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.name

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name)
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#5425B5] text-white shadow-md shadow-purple-200'
                    : 'text-[#737782] hover:bg-[#F8F9FC] hover:text-[#5425B5]'
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            )
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#E8EAF0]">
          <button
            onClick={() => window.location.href = '/login'}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
          >
            <LogOut size={19} />
            Sign Out
          </button>

          <p className="text-xs text-center text-[#A0A3AB] mt-4">
            Vendora Admin © 2026
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-[#E8EAF0] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#737782]"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#202124]">
                {activePage}
              </h2>
              <p className="hidden sm:block text-xs text-[#737782]">
                Manage and monitor your marketplace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button className="hidden sm:flex items-center gap-2 bg-[#F8F9FC] px-4 py-2.5 rounded-xl text-sm text-[#737782]">
              <Search size={17} />
              Search
            </button>

            <button className="relative text-[#737782] hover:text-[#5425B5]">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#FF8A35]" />
            </button>

            <div className="flex items-center gap-2 border-l border-[#E8EAF0] pl-3 sm:pl-5">
              <div className="w-9 h-9 rounded-full bg-purple-100 text-[#5425B5] flex items-center justify-center font-bold text-sm">
                A
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-[#202124]">
                  Admin
                </p>
                <p className="text-xs text-[#737782]">
                  Administrator
                </p>
              </div>

              <ChevronDown size={16} className="hidden sm:block text-[#737782]" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8">

          {activePage === 'Overview' ? (
            <>
              {/* Welcome Section */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-[#202124]">
                  Welcome to Vendora Admin 👋
                </h1>

                <p className="text-sm text-[#737782] mt-2">
                  Here's an overview of your marketplace.
                </p>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {[
                  {
                    title: 'Total Users',
                    icon: Users,
                    color: 'bg-blue-50 text-blue-600',
                  },
                  {
                    title: 'Total Sellers',
                    icon: Store,
                    color: 'bg-purple-50 text-[#5425B5]',
                  },
                  {
                    title: 'Total Products',
                    icon: Package,
                    color: 'bg-orange-50 text-[#FF8A35]',
                  },
                  {
                    title: 'Active Listings',
                    icon: Tags,
                    color: 'bg-green-50 text-green-600',
                  },
                ].map((stat) => {
                  const Icon = stat.icon

                  return (
                    <div
                      key={stat.title}
                      className="bg-white border border-[#E8EAF0] rounded-2xl p-5"
                    >
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-sm text-[#737782]">
                          {stat.title}
                        </span>

                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                          <Icon size={21} />
                        </div>
                      </div>

                      <h3 className="text-3xl font-bold text-[#202124]">
  {dataLoading
    ? '...'
    : dataError
      ? '--'
      : stats[
          stat.title === 'Total Users'
            ? 'totalUsers'
            : stat.title === 'Total Sellers'
              ? 'totalSellers'
              : stat.title === 'Total Products'
                ? 'totalProducts'
                : 'activeListings'
        ].toLocaleString()
  }
</h3>

<p className="text-xs text-[#A0A3AB] mt-2">
  {dataLoading
    ? 'Loading data...'
    : dataError
      ? 'Data unavailable'
      : 'Live marketplace data'
  }
</p>
                    </div>
                  )
                })}
              </div>

              {/* Activity Sections */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                <div className="bg-white border border-[#E8EAF0] rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-bold text-[#202124]">
                        Recent Registrations
                      </h3>
                      <p className="text-xs text-[#737782] mt-1">
                        Latest users joining Vendora
                      </p>
                    </div>

                    <Users size={21} className="text-[#5425B5]" />
                  </div>

                  <div className="space-y-4">
  {dataLoading ? (
    <p className="text-sm text-center text-[#737782] py-8">
      Loading registrations...
    </p>
  ) : dataError ? (
    <p className="text-sm text-center text-red-500 py-8">
      Unable to load registrations.
    </p>
  ) : recentUsers.length === 0 ? (
    <p className="text-sm text-center text-[#737782] py-8">
      No registrations found.
    </p>
  ) : (
    recentUsers.map((user) => (
      <div
        key={user.id}
        className="flex items-center justify-between gap-3 py-3 border-b border-[#E8EAF0] last:border-0"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#202124] truncate">
            {user.fullName || 'Unnamed User'}
          </p>

          <p className="text-xs text-[#737782] truncate mt-1">
            {user.email}
          </p>
        </div>

        <span className="text-xs font-medium px-3 py-1 rounded-full bg-purple-50 text-[#5425B5] capitalize">
          {user.role || 'customer'}
        </span>
      </div>
    ))
      )}
</div>
</div>

<div className="bg-white border border-[#E8EAF0] rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-bold text-[#202124]">
                        Recently Listed Products
                      </h3>
                      <p className="text-xs text-[#737782] mt-1">
                        Latest products added to the marketplace
                      </p>
                    </div>

                    <Package size={21} className="text-[#FF8A35]" />
                  </div>

                  <div className="space-y-4">
  {dataLoading ? (
    <p className="text-sm text-center text-[#737782] py-8">
      Loading products...
    </p>
  ) : dataError ? (
    <p className="text-sm text-center text-red-500 py-8">
      Unable to load products.
    </p>
  ) : recentProducts.length === 0 ? (
    <p className="text-sm text-center text-[#737782] py-8">
      No products found.
    </p>
  ) : (
    recentProducts.map((product) => (
      <div
        key={product.id}
        className="flex items-center gap-3 py-3 border-b border-[#E8EAF0] last:border-0"
      >
        <img
          src={product.image || '/placeholder.png'}
          alt={product.name}
          className="w-12 h-12 rounded-lg object-cover bg-[#F8F9FC]"
        />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#202124] truncate">
            {product.name}
          </p>

          <p className="text-xs text-[#737782] mt-1">
            {product.category || 'Uncategorized'}
          </p>
        </div>

        <p className="text-sm font-semibold text-[#5425B5] whitespace-nowrap">
          UGX {Number(product.price || 0).toLocaleString()}
        </p>
      </div>
    ))
  )}
</div>
                </div>

              </div>
            </>

          ) : activePage === 'Users' ? (
  <UsersPage />
) : activePage === 'Sellers' ? (
  <SellersPage />
) : activePage === 'Products' ? (
  <ProductsPage />
) : activePage === 'Categories' ? (
  <CategoriesPage />
) : activePage === 'Reports' ? (
  <ReportsPage />
) : activePage === 'Settings' ? (
  <SettingsPage />
) : (
  <div className="bg-white border border-[#E8EAF0] rounded-2xl p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#5425B5] flex items-center justify-center mx-auto mb-4">
                {(() => {
                  const Icon = navigation.find(
                    (item) => item.name === activePage
                  )?.icon

                  return Icon ? <Icon size={26} /> : null
                })()}
              </div>

              <h3 className="text-lg font-bold text-[#202124]">
                {activePage}
              </h3>

              <p className="text-sm text-[#737782] mt-2">
                This section will be built in the next steps.
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
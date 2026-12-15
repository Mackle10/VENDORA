import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Plus,
  MessageCircle,
  ChartNoAxesCombined,
  Store,
  Settings,
  ShoppingBag,
  Eye,
  ArrowUpRight,
  UserRound,
} from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'
import { getProductsBySeller } from '../../services/productService'

function IndividualSellerDashboard() {
  const { currentUser, userProfile } = useContext(AuthContext)

  const [totalProducts, setTotalProducts] = useState(0)
  const [loading, setLoading] = useState(true)

  const sellerName =
    userProfile?.fullName ||
    currentUser?.displayName ||
    'Seller'

  useEffect(() => {
    const fetchProducts = async () => {
      if (!currentUser) {
        setLoading(false)
        return
      }

      try {
        const products = await getProductsBySeller(currentUser.uid)
        setTotalProducts(products.length)
      } catch (error) {
        console.error('Unable to load seller products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [currentUser])

  const navigation = [
    { name: 'Overview', icon: LayoutDashboard, link: '/seller/individual' },
    { name: 'My Listings', icon: Package, link: '/seller/products' },
    { name: 'Add Product', icon: Plus, link: '/seller/products/new' },
    { name: 'Messages', icon: MessageCircle, link: '/seller/messages' },
    { name: 'Performance', icon: ChartNoAxesCombined, link: '/seller/performance' },
    { name: 'Store Profile', icon: Store, link: '/seller/profile' },
    { name: 'Settings', icon: Settings, link: '/seller/settings' },
  ]

  return (
    <div className="min-h-screen bg-[#F8F9FC] md:flex">

      {/* Sidebar */}
      <aside className="w-full border-r border-[#E8EAF0] bg-white md:min-h-screen md:w-64">

        <div className="border-b border-[#E8EAF0] p-6">
          <Link to="/" className="text-2xl font-bold text-[#5425B5]">
            Vendora<span className="text-[#FF8A35]">.</span>
          </Link>

          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#737782]">
            Individual Seller Centre
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.name}
                to={item.link}
                className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-purple-50 hover:text-[#5425B5]"
              >
                <Icon size={19} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="hidden border-t border-[#E8EAF0] p-5 md:block">
          <Link
            to="/products"
            className="text-sm font-medium text-[#5425B5] hover:underline"
          >
            Visit Marketplace →
          </Link>
        </div>

      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-sm font-medium text-[#737782]">
              SELLER OVERVIEW
            </p>

            <h1 className="mt-1 text-2xl font-bold text-[#202124] sm:text-3xl">
              Welcome, {sellerName}!
            </h1>

            <p className="mt-2 text-sm text-[#737782]">
              Manage your products and grow your business on Vendora.
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-[#5425B5]">
            <UserRound size={22} />
          </div>

        </div>

        {/* Quick Action */}
        <div className="mb-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#5425B5] p-6 text-white sm:flex-row sm:items-center">

          <div>
            <h2 className="text-xl font-bold">
              Ready to sell something new?
            </h2>

            <p className="mt-2 text-sm text-purple-100">
              Publish another product and reach more customers.
            </p>
          </div>

          <Link
            to="/seller/products/new"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#5425B5] hover:bg-purple-50"
          >
            <Plus size={18} />
            Add Product
          </Link>

        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Total Listings</p>
              <Package className="text-[#5425B5]" size={22} />
            </div>

            <h3 className="mt-4 text-3xl font-bold text-[#202124]">
              {loading ? '...' : totalProducts}
            </h3>

            <p className="mt-2 text-xs text-[#737782]">
              Products in your store
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Customer Enquiries</p>
              <MessageCircle className="text-orange-500" size={22} />
            </div>

            <h3 className="mt-4 text-3xl font-bold text-[#202124]">0</h3>

            <p className="mt-2 text-xs text-[#737782]">
              Enquiries received
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Store Performance</p>
              <ChartNoAxesCombined className="text-green-600" size={22} />
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[#202124]">
              Getting Started
            </h3>

            <p className="mt-2 text-xs text-[#737782]">
              Performance analytics coming soon
            </p>
          </div>

        </div>

        {/* Management Sections */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#202124]">
            Manage Your Store
          </h2>

          <p className="mt-1 text-sm text-[#737782]">
            Quick access to your seller tools.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <Link
            to="/seller/products"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Package className="mb-4 text-[#5425B5]" size={28} />

            <h3 className="font-semibold text-[#202124]">
              My Listings
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              View, edit and manage your products.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Manage Products <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/products/new"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Plus className="mb-4 text-green-600" size={28} />

            <h3 className="font-semibold text-[#202124]">
              Add New Product
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Publish a new product on Vendora.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Add Product <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/products"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Eye className="mb-4 text-orange-500" size={28} />

            <h3 className="font-semibold text-[#202124]">
              View Marketplace
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              See how customers discover products.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Explore Products <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/messages"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <MessageCircle className="mb-4 text-blue-600" size={28} />

            <h3 className="font-semibold text-[#202124]">
              Customer Messages
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Manage conversations with potential buyers.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              View Messages <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/profile"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Store className="mb-4 text-purple-600" size={28} />

            <h3 className="font-semibold text-[#202124]">
              Store Profile
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Manage your public seller information.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Manage Profile <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/performance"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <ChartNoAxesCombined className="mb-4 text-green-600" size={28} />

            <h3 className="font-semibold text-[#202124]">
              Product Performance
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Monitor how your listings perform.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              View Performance <ArrowUpRight size={16} />
            </span>
          </Link>

        </div>

      </main>
    </div>
  )
}

export default IndividualSellerDashboard
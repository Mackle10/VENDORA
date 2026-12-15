import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Plus,
  ShoppingCart,
  Users,
  ChartNoAxesCombined,
  Store,
  Settings,
  Boxes,
  ClipboardList,
  ArrowUpRight,
  Building2,
} from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'
import { getProductsBySeller } from '../../services/productService'

function BusinessSellerDashboard() {
  const { currentUser, userProfile } = useContext(AuthContext)

  const [totalProducts, setTotalProducts] = useState(0)
  const [loading, setLoading] = useState(true)

  const businessName =
    userProfile?.businessName ||
    userProfile?.fullName ||
    currentUser?.displayName ||
    'Your Business'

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
        console.error('Unable to load business products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [currentUser])

  const navigation = [
    { name: 'Business Overview', icon: LayoutDashboard, link: '/seller/business' },
    { name: 'Product Catalogue', icon: Package, link: '/seller/products' },
    { name: 'Add Product', icon: Plus, link: '/seller/products/new' },
    { name: 'Inventory', icon: Boxes, link: '/seller/inventory' },
    { name: 'Orders', icon: ShoppingCart, link: '/seller/orders' },
    { name: 'Customers', icon: Users, link: '/seller/customers' },
    { name: 'Sales Analytics', icon: ChartNoAxesCombined, link: '/seller/analytics' },
    { name: 'Business Profile', icon: Building2, link: '/seller/profile' },
    { name: 'Store Settings', icon: Settings, link: '/seller/settings' },
  ]

  return (
    <div className="min-h-screen bg-[#F8F9FC] md:flex">

      {/* Business Sidebar */}
      <aside className="w-full border-r border-[#E8EAF0] bg-white md:min-h-screen md:w-72">

        <div className="border-b border-[#E8EAF0] p-6">
          <Link to="/" className="text-2xl font-bold text-[#5425B5]">
            Vendora<span className="text-[#FF8A35]">.</span>
          </Link>

          <div className="mt-4 flex items-center gap-3 rounded-xl bg-purple-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5425B5] text-white">
              <Building2 size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-[#202124]">
                Business Centre
              </p>
              <p className="text-xs text-[#737782]">
                Business Seller Account
              </p>
            </div>
          </div>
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
            <p className="text-sm font-medium uppercase tracking-wider text-[#737782]">
              BUSINESS MANAGEMENT
            </p>

            <h1 className="mt-1 text-2xl font-bold text-[#202124] sm:text-3xl">
              {businessName}
            </h1>

            <p className="mt-2 text-sm text-[#737782]">
              Manage your business operations and grow your store on Vendora.
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-[#5425B5]">
            <Building2 size={24} />
          </div>

        </div>

        {/* Business Banner */}
        <div className="mb-8 flex flex-col justify-between gap-6 rounded-2xl bg-[#202124] p-7 text-white md:flex-row md:items-center">

          <div>
            <p className="mb-2 text-sm font-medium text-purple-300">
              VENDORA BUSINESS CENTRE
            </p>

            <h2 className="text-2xl font-bold">
              Run your store with confidence.
            </h2>

            <p className="mt-2 max-w-xl text-sm text-gray-300">
              Manage your product catalogue, monitor inventory and organise
              your business operations from one place.
            </p>
          </div>

          <Link
            to="/seller/products/new"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF8A35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <Plus size={19} />
            Add Product
          </Link>

        </div>

        {/* Business Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Total Products</p>
              <Package className="text-[#5425B5]" size={22} />
            </div>

            <h3 className="mt-4 text-3xl font-bold text-[#202124]">
              {loading ? '...' : totalProducts}
            </h3>

            <p className="mt-2 text-xs text-[#737782]">
              Products in your catalogue
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Total Orders</p>
              <ShoppingCart className="text-orange-500" size={22} />
            </div>

            <h3 className="mt-4 text-3xl font-bold text-[#202124]">0</h3>

            <p className="mt-2 text-xs text-[#737782]">
              Order management coming soon
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Customers</p>
              <Users className="text-blue-600" size={22} />
            </div>

            <h3 className="mt-4 text-3xl font-bold text-[#202124]">0</h3>

            <p className="mt-2 text-xs text-[#737782]">
              Customer management coming soon
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#737782]">Inventory</p>
              <Boxes className="text-green-600" size={22} />
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[#202124]">
              Getting Started
            </h3>

            <p className="mt-2 text-xs text-[#737782]">
              Inventory tracking coming soon
            </p>
          </div>

        </div>

        {/* Business Management */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#202124]">
            Business Operations
          </h2>

          <p className="mt-1 text-sm text-[#737782]">
            Manage the different areas of your business.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <Link
            to="/seller/products"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Package className="mb-4 text-[#5425B5]" size={29} />

            <h3 className="font-semibold text-[#202124]">
              Product Catalogue
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Organise and manage all your business products.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Manage Catalogue <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/inventory"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Boxes className="mb-4 text-green-600" size={29} />

            <h3 className="font-semibold text-[#202124]">
              Inventory Management
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Monitor product availability and stock levels.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Manage Inventory <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/orders"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <ClipboardList className="mb-4 text-orange-500" size={29} />

            <h3 className="font-semibold text-[#202124]">
              Orders Management
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Review and manage customer orders.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Manage Orders <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/customers"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Users className="mb-4 text-blue-600" size={29} />

            <h3 className="font-semibold text-[#202124]">
              Customer Management
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Manage customer relationships and enquiries.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              View Customers <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/analytics"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <ChartNoAxesCombined className="mb-4 text-purple-600" size={29} />

            <h3 className="font-semibold text-[#202124]">
              Sales Analytics
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Monitor business performance and sales trends.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              View Analytics <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            to="/seller/profile"
            className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <Store className="mb-4 text-orange-500" size={29} />

            <h3 className="font-semibold text-[#202124]">
              Business Profile
            </h3>

            <p className="mt-2 text-sm text-[#737782]">
              Manage your business identity and store information.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5425B5]">
              Manage Business <ArrowUpRight size={16} />
            </span>
          </Link>

        </div>

      </main>
    </div>
  )
}

export default BusinessSellerDashboard
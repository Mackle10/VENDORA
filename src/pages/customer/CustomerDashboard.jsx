import { useContext } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Heart,
  MessageCircle,
  Clock,
  Star,
  Settings,
  Search,
  ArrowRight,
  UserRound,
} from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'

function CustomerDashboard() {
  const { userProfile, currentUser } = useContext(AuthContext)

  const customerName =
    userProfile?.fullName ||
    currentUser?.displayName ||
    'Customer'

  const dashboardItems = [
    {
      title: 'My Orders',
      description: 'Track and manage your purchases.',
      icon: ShoppingBag,
      link: '/customer/orders',
    },
    {
      title: 'My Wishlist',
      description: 'Products you have saved for later.',
      icon: Heart,
      link: '/wishlist',
    },
    {
      title: 'Messages',
      description: 'Communicate with sellers.',
      icon: MessageCircle,
      link: '/customer/messages',
    },
    {
      title: 'Recently Viewed',
      description: 'Find products you viewed recently.',
      icon: Clock,
      link: '/customer/recently-viewed',
    },
    {
      title: 'My Reviews',
      description: 'Manage your product reviews.',
      icon: Star,
      link: '/customer/reviews',
    },
    {
      title: 'Account Settings',
      description: 'Manage your personal information.',
      icon: Settings,
      link: '/customer/settings',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F8F9FC]">

      {/* Header */}
      <header className="border-b border-[#E8EAF0] bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <Link to="/" className="text-2xl font-bold text-[#5425B5]">
            Vendora<span className="text-[#FF8A35]">.</span>
          </Link>

          <div className="flex items-center gap-4">

            <Link
              to="/products"
              className="hidden items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#5425B5] sm:flex"
            >
              <Search size={18} />
              Continue Shopping
            </Link>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-[#5425B5]">
              <UserRound size={20} />
            </div>

          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Welcome Section */}
        <div className="mb-10">

          <p className="mb-2 text-sm font-medium text-[#5425B5]">
            CUSTOMER ACCOUNT
          </p>

          <h1 className="text-3xl font-bold text-[#202124]">
            Welcome back, {customerName}!
          </h1>

          <p className="mt-2 text-[#737782]">
            Manage your purchases, saved products and account activity.
          </p>

        </div>

        {/* Shopping Banner */}
        <div className="mb-10 flex flex-col justify-between gap-6 rounded-2xl bg-[#5425B5] p-8 text-white md:flex-row md:items-center">

          <div>
            <h2 className="text-2xl font-bold">
              Discover something amazing.
            </h2>

            <p className="mt-2 text-purple-100">
              Explore thousands of products from sellers across Uganda.
            </p>

            <Link
              to="/products"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-[#5425B5] transition hover:bg-purple-50"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hidden md:block">
            <ShoppingBag size={100} className="text-purple-200 opacity-80" />
          </div>

        </div>

        {/* Dashboard Section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#202124]">
            Your Account
          </h2>

          <p className="mt-1 text-sm text-[#737782]">
            Everything you need to manage your shopping experience.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {dashboardItems.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.title}
                to={item.link}
                className="group rounded-2xl border border-[#E8EAF0] bg-white p-6 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md"
              >

                <div className="mb-5 flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-[#5425B5]">
                    <Icon size={23} />
                  </div>

                  <ArrowRight
                    size={19}
                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#5425B5]"
                  />

                </div>

                <h3 className="text-lg font-semibold text-[#202124]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[#737782]">
                  {item.description}
                </p>

              </Link>
            )
          })}

        </div>

      </main>
    </div>
  )
}

export default CustomerDashboard
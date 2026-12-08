import { Link } from 'react-router-dom'
import {
  Search,
  ShoppingBag,
  UserRound,
  Heart
} from 'lucide-react'

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-vendora-border">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between gap-8">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">

            <div className="bg-vendora-purple p-2 rounded-xl">
              <ShoppingBag className="text-white" size={24} />
            </div>

            <span className="text-2xl font-bold text-vendora-dark">
              Vendora<span className="text-vendora-orange">.</span>
            </span>

          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl">

            <div className="flex items-center w-full bg-vendora-bg border border-vendora-border rounded-xl px-4">

              <Search size={20} className="text-vendora-muted" />

              <input
                type="text"
                placeholder="Search for products, brands and more..."
                className="w-full bg-transparent px-3 py-3 outline-none text-sm"
              />

              <button className="bg-vendora-purple text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-purple-800 transition">
                Search
              </button>

            </div>

          </div>

          {/* Navigation Actions */}
          <div className="flex items-center gap-5">

            <button className="hidden sm:flex items-center gap-2 text-vendora-muted hover:text-vendora-purple">
              <Heart size={20} />
              <span className="text-sm">Wishlist</span>
            </button>

            <Link
              to="/login"
              className="flex items-center gap-2 text-vendora-dark hover:text-vendora-purple"
            >
              <UserRound size={20} />
              <span className="hidden sm:inline text-sm">Sign In</span>
            </Link>

            <Link
              to="/register"
              className="bg-vendora-orange text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-orange-600 transition whitespace-nowrap"
            >
              Sell Product
            </Link>

          </div>

        </div>

      </div>

    </header>
  )
}

export default Navbar
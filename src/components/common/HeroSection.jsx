import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Users
} from 'lucide-react'

function HeroSection() {
  return (
    <section className="bg-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div>

            <div className="inline-flex items-center gap-2 bg-purple-50 text-vendora-purple px-4 py-2 rounded-full text-sm font-medium mb-7">
              <TrendingUp size={16} />
              Your marketplace, reimagined
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-vendora-dark leading-tight tracking-tight">

              Discover More.
              <br />

              <span className="text-vendora-purple">
                Shop Smarter.
              </span>

              <br />

              Sell Freely.

            </h1>

            <p className="mt-6 text-lg text-vendora-muted leading-relaxed max-w-lg">

              Find products you'll love, connect with trusted sellers
              and grow your business. Everything you need, all in
              one marketplace.

            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-vendora-purple text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-purple-800 transition"
              >
                Explore Products
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 border border-vendora-border text-vendora-dark px-7 py-3.5 rounded-xl font-semibold hover:border-vendora-purple hover:text-vendora-purple transition"
              >
                Start Selling
              </Link>

            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-7 mt-12">

              <div className="flex items-center gap-2">
                <ShieldCheck className="text-vendora-purple" size={21} />
                <span className="text-sm text-vendora-muted">
                  Trusted Marketplace
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Users className="text-vendora-purple" size={21} />
                <span className="text-sm text-vendora-muted">
                  Multiple Sellers
                </span>
              </div>

            </div>

          </div>

          {/* Right Visual */}
          <div className="relative">

            <div className="absolute -top-10 -right-10 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-70" />

            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-70" />

            <div className="relative bg-vendora-bg rounded-3xl p-8 sm:p-12 border border-vendora-border">

              <div className="flex items-center justify-between mb-10">

                <div>
                  <p className="text-sm text-vendora-muted">
                    Welcome to
                  </p>

                  <h2 className="text-2xl font-bold text-vendora-dark">
                    Vendora.
                  </h2>
                </div>

                <div className="bg-white p-3 rounded-2xl shadow-sm">
                  <ShoppingBag
                    size={28}
                    className="text-vendora-purple"
                  />
                </div>

              </div>

              {/* Marketplace Cards */}
              <div className="grid grid-cols-2 gap-4">

                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="bg-purple-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <ShoppingBag
                      size={23}
                      className="text-vendora-purple"
                    />
                  </div>

                  <h3 className="font-semibold text-vendora-dark">
                    Discover
                  </h3>

                  <p className="text-sm text-vendora-muted mt-1">
                    Explore products
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <TrendingUp
                      size={23}
                      className="text-vendora-orange"
                    />
                  </div>

                  <h3 className="font-semibold text-vendora-dark">
                    Grow
                  </h3>

                  <p className="text-sm text-vendora-muted mt-1">
                    Grow your business
                  </p>
                </div>

              </div>

              <div className="bg-vendora-purple rounded-2xl p-6 mt-5 text-white">

                <p className="text-sm text-purple-200">
                  Your next great deal starts here.
                </p>

                <h3 className="text-xl font-bold mt-2">
                  Discover. Connect. Trade.
                </h3>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default HeroSection
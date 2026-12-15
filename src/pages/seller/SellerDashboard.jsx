import { Link } from 'react-router-dom'
import {
  Package,
  PlusCircle,
  MessageCircle,
  Store,
  ArrowRight
} from 'lucide-react'

function SellerDashboard() {
  return (
    <div className="min-h-screen bg-vendora-bg p-6 sm:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-vendora-purple mb-2">
            SELLER CENTRE
          </p>

          <h1 className="text-3xl font-bold text-vendora-dark">
            Seller Dashboard
          </h1>

          <p className="text-vendora-muted mt-2">
            Manage your store, products and customer enquiries.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl border border-vendora-border">
            <Package className="text-vendora-purple mb-4" size={26} />
            <p className="text-sm text-vendora-muted">Active Listings</p>
            <h2 className="text-2xl font-bold text-vendora-dark mt-1">0</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-vendora-border">
            <MessageCircle className="text-vendora-purple mb-4" size={26} />
            <p className="text-sm text-vendora-muted">Customer Enquiries</p>
            <h2 className="text-2xl font-bold text-vendora-dark mt-1">0</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-vendora-border">
            <Store className="text-vendora-purple mb-4" size={26} />
            <p className="text-sm text-vendora-muted">Store Status</p>
            <h2 className="text-lg font-bold text-orange-500 mt-1">
              Setup Pending
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-vendora-border">
            <PlusCircle className="text-vendora-purple mb-4" size={26} />
            <p className="text-sm text-vendora-muted">Quick Action</p>
            <h2 className="text-lg font-bold text-vendora-dark mt-1">
              Add a Product
            </h2>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-vendora-border p-6">
          <h2 className="text-xl font-bold text-vendora-dark mb-6">
            Manage Your Business
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Link
              to="/seller/products/new"
              className="flex items-center justify-between p-5 rounded-xl bg-vendora-bg hover:bg-purple-50 transition"
            >
              <div>
                <h3 className="font-semibold text-vendora-dark">
                  Add New Product
                </h3>
                <p className="text-sm text-vendora-muted mt-1">
                  List a new product on Vendora.
                </p>
              </div>
              <ArrowRight className="text-vendora-purple" />
            </Link>

            <Link
              to="/seller/products"
              className="flex items-center justify-between p-5 rounded-xl bg-vendora-bg hover:bg-purple-50 transition"
            >
              <div>
                <h3 className="font-semibold text-vendora-dark">
                  My Listings
                </h3>
                <p className="text-sm text-vendora-muted mt-1">
                  View and manage your products.
                </p>
              </div>
              <ArrowRight className="text-vendora-purple" />
            </Link>

          </div>
        </div>

      </div>
    </div>
  )
}

export default SellerDashboard
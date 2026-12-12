import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-white border-t border-vendora-border mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <Link to="/" className="flex items-center gap-2 mb-5">

              <div className="bg-vendora-purple p-2 rounded-xl">
                <ShoppingBag className="text-white" size={23} />
              </div>

              <span className="text-2xl font-bold text-vendora-dark">
                Vendora<span className="text-vendora-orange">.</span>
              </span>

            </Link>

            <p className="text-sm text-vendora-muted leading-relaxed">
              Discover. Connect. Trade. Vendora brings buyers and sellers
              together in one convenient marketplace.
            </p>

          </div>

          {/* Marketplace */}
          <div>

            <h3 className="font-bold text-vendora-dark mb-5">
              Marketplace
            </h3>

            <div className="flex flex-col gap-3 text-sm text-vendora-muted">

              <Link to="/products" className="hover:text-vendora-purple">
                Browse Products
              </Link>

              <Link to="/products" className="hover:text-vendora-purple">
                Electronics
              </Link>

              <Link to="/products" className="hover:text-vendora-purple">
                Fashion
              </Link>

              <Link to="/products" className="hover:text-vendora-purple">
                Furniture
              </Link>

              <Link to="/products" className="hover:text-vendora-purple">
                Vehicles
              </Link>

            </div>

          </div>

          {/* Sellers */}
          <div>

            <h3 className="font-bold text-vendora-dark mb-5">
              For Sellers
            </h3>

            <div className="flex flex-col gap-3 text-sm text-vendora-muted">

              <Link to="/register" className="hover:text-vendora-purple">
                Start Selling
              </Link>

              <Link to="/login" className="hover:text-vendora-purple">
                Seller Login
              </Link>

              <Link to="/seller" className="hover:text-vendora-purple">
                Seller Dashboard
              </Link>

              <Link to="/register" className="hover:text-vendora-purple">
                Create an Account
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="font-bold text-vendora-dark mb-5">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm text-vendora-muted">

              <div className="flex items-center gap-3">
                <Mail size={17} className="text-vendora-purple" />
                <span>support@vendora.ug</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={17} className="text-vendora-purple" />
                <span>+256 700 000 000</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={17} className="text-vendora-purple" />
                <span>Kampala, Uganda</span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-vendora-border mt-12 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-vendora-muted">
            © {new Date().getFullYear()} Vendora. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-vendora-muted">

            <Link to="/privacy" className="hover:text-vendora-purple">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-vendora-purple">
              Terms of Service
            </Link>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
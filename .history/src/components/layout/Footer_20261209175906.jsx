import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-white border-t border-vendora-border mt-16">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 w-fit">
              <div className="bg-vendora-purple p-2 rounded-xl">
                <ShoppingBag className="text-white" size={24} />
              </div>

              <span className="text-2xl font-bold text-vendora-dark">
                Vendora<span className="text-vendora-orange">.</span>
              </span>
            </Link>

            <p className="text-vendora-muted mt-5 leading-relaxed max-w-sm">
              Discover amazing products, connect with trusted sellers
              and grow your business. Your marketplace for everything
              that matters.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <a href="#" aria-label="Facebook" className="p-3 bg-vendora-bg rounded-xl text-vendora-muted hover:text-vendora-purple transition">
                <Facebook size={19} />
              </a>

              <a href="#" aria-label="Instagram" className="p-3 bg-vendora-bg rounded-xl text-vendora-muted hover:text-vendora-purple transition">
                <Instagram size={19} />
              </a>

              <a href="#" aria-label="Twitter" className="p-3 bg-vendora-bg rounded-xl text-vendora-muted hover:text-vendora-purple transition">
                <Twitter size={19} />
              </a>
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="font-bold text-vendora-dark mb-5">
              Marketplace
            </h3>

            <ul className="space-y-4 text-sm text-vendora-muted">
              <li><Link to="/products" className="hover:text-vendora-purple">Browse Products</Link></li>
              <li><Link to="/products" className="hover:text-vendora-purple">Electronics</Link></li>
              <li><Link to="/products" className="hover:text-vendora-purple">Fashion</Link></li>
              <li><Link to="/products" className="hover:text-vendora-purple">Vehicles</Link></li>
              <li><Link to="/products" className="hover:text-vendora-purple">Property</Link></li>
            </ul>
          </div>

          {/* For Sellers */}
          <div>
            <h3 className="font-bold text-vendora-dark mb-5">
              For Sellers
            </h3>

            <ul className="space-y-4 text-sm text-vendora-muted">
              <li><Link to="/register" className="hover:text-vendora-purple">Start Selling</Link></li>
              <li><Link to="/seller" className="hover:text-vendora-purple">Seller Dashboard</Link></li>
              <li><Link to="/register" className="hover:text-vendora-purple">Create Store</Link></li>
              <li><Link to="/register" className="hover:text-vendora-purple">Seller Registration</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-vendora-dark mb-5">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm text-vendora-muted">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-vendora-purple shrink-0" />
                Uganda
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="text-vendora-purple shrink-0" />
                Contact Support
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="text-vendora-purple shrink-0" />
                Email Support
              </li>
            </ul>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 text-vendora-purple font-semibold text-sm mt-6 hover:gap-3 transition-all"
            >
              Join Vendora <ArrowRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-vendora-border mt-14 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">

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

          <p className="text-sm font-medium text-vendora-purple">
            Discover. Connect. Trade.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
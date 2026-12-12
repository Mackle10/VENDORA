import { Link } from 'react-router-dom'
import {
  Store,
  TrendingUp,
  Users,
  ShieldCheck,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

function BecomeSeller() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden bg-vendora-purple rounded-3xl p-8 sm:p-12 lg:p-16">

          {/* Background Decoration */}
          <div className="absolute -top-24 -right-20 w-80 h-80 bg-white opacity-5 rounded-full" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-orange-400 opacity-10 rounded-full" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium">
                <Store size={17} />
                Grow with Vendora
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mt-6">
                Have Something to Sell?
                <br />
                <span className="text-orange-300">
                  Your Customers Are Here.
                </span>
              </h2>

              <p className="text-purple-100 text-lg mt-6 leading-relaxed max-w-lg">
                Whether you're an individual selling your items
                or a business growing your brand, Vendora gives
                you the platform to reach more customers.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 bg-vendora-orange text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-orange-600 transition"
                >
                  Start Selling
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Benefits */}
            <div className="bg-white rounded-2xl p-7 sm:p-9 shadow-xl">
              <h3 className="text-xl font-bold text-vendora-dark mb-7">
                Why sell on Vendora?
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-50 p-3 rounded-xl">
                    <Users size={23} className="text-vendora-purple" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-vendora-dark">
                      Reach More Customers
                    </h4>
                    <p className="text-sm text-vendora-muted mt-1">
                      Connect with buyers from different locations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-50 p-3 rounded-xl">
                    <TrendingUp size={23} className="text-vendora-orange" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-vendora-dark">
                      Grow Your Business
                    </h4>
                    <p className="text-sm text-vendora-muted mt-1">
                      Showcase your products and build your brand.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-50 p-3 rounded-xl">
                    <ShieldCheck size={23} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-vendora-dark">
                      Build Customer Trust
                    </h4>
                    <p className="text-sm text-vendora-muted mt-1">
                      Create a professional seller presence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-vendora-border">
                <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                  <CheckCircle2 size={18} />
                  For individuals and businesses
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default BecomeSeller
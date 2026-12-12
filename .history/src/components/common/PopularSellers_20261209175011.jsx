import { Store, MapPin, BadgeCheck, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const sellers = [
  {
    id: 1,
    name: 'TechHub Uganda',
    type: 'Business Seller',
    location: 'Kampala',
    products: 48,
    initials: 'TH',
    color: 'bg-purple-100 text-vendora-purple',
    verified: true,
  },
  {
    id: 2,
    name: 'Sarah Collections',
    type: 'Individual Seller',
    location: 'Ntinda',
    products: 16,
    initials: 'SC',
    color: 'bg-orange-100 text-orange-600',
    verified: true,
  },
  {
    id: 3,
    name: 'HomeStyle Furniture',
    type: 'Business Seller',
    location: 'Wandegeya',
    products: 32,
    initials: 'HF',
    color: 'bg-green-100 text-green-600',
    verified: true,
  },
  {
    id: 4,
    name: 'Daniel Motors',
    type: 'Individual Seller',
    location: 'Entebbe',
    products: 12,
    initials: 'DM',
    color: 'bg-blue-100 text-blue-600',
    verified: false,
  },
]

function PopularSellers() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-vendora-purple mb-2">
              MEET OUR COMMUNITY
            </p>

            <h2 className="text-3xl font-bold text-vendora-dark">
              Popular Sellers
            </h2>

            <p className="text-vendora-muted mt-2">
              Discover trusted vendors and growing businesses.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden sm:flex items-center gap-2 text-vendora-purple font-semibold hover:gap-3 transition-all"
          >
            Explore marketplace <ArrowRight size={18} />
          </Link>
        </div>

        {/* Seller Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sellers.map((seller) => (
            <div
              key={seller.id}
              className="bg-white border border-vendora-border rounded-2xl p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg ${seller.color}`}>
                  {seller.initials}
                </div>

                <Store size={20} className="text-vendora-muted" />
              </div>

              <div className="mt-5">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-vendora-dark">
                    {seller.name}
                  </h3>

                  {seller.verified && (
                    <BadgeCheck size={17} className="text-blue-500 shrink-0" />
                  )}
                </div>

                <p className="text-sm text-vendora-muted mt-1">
                  {seller.type}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-vendora-muted mt-5">
                <MapPin size={16} />
                {seller.location}, Uganda
              </div>

              <div className="mt-5 pt-4 border-t border-vendora-border">
                <p className="text-sm font-semibold text-vendora-dark">
                  {seller.products} Products Listed
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default PopularSellers
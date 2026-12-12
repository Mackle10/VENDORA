import { Link, useParams } from 'react-router-dom'
import {
  MapPin,
  BadgeCheck,
  Store,
  MessageCircle,
  Package,
  CalendarDays,
  ArrowLeft
} from 'lucide-react'

import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/products/ProductCard'
import products from '../../data/products'

const sellers = [
  {
    id: 'techhub',
    name: 'TechHub Uganda',
    type: 'Business Seller',
    location: 'Kampala, Uganda',
    verified: true,
    productsCount: 48,
    joined: 'January 2025',
    description: 'Your trusted destination for smartphones, laptops, electronics and accessories. We are committed to providing quality products and excellent customer service.',
    initials: 'TH',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    id: 'sarah-collections',
    name: 'Sarah Collections',
    type: 'Individual Seller',
    location: 'Ntinda, Kampala',
    verified: true,
    productsCount: 16,
    joined: 'March 2025',
    description: 'Discover beautiful fashion pieces, handbags, shoes and accessories carefully selected to match your style.',
    initials: 'SC',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    id: 'homestyle',
    name: 'HomeStyle Furniture',
    type: 'Business Seller',
    location: 'Wandegeya, Kampala',
    verified: true,
    productsCount: 32,
    joined: 'February 2025',
    description: 'Quality furniture and home accessories designed to make your living space comfortable, beautiful and welcoming.',
    initials: 'HF',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    id: 'daniel-motors',
    name: 'Daniel Motors',
    type: 'Individual Seller',
    location: 'Entebbe, Uganda',
    verified: false,
    productsCount: 12,
    joined: 'June 2025',
    description: 'Explore available vehicles and automotive products. Contact me for more information about my listings.',
    initials: 'DM',
    color: 'bg-blue-100 text-blue-700',
  },
]
const sellerProducts = products.reduce((groups, product) => {
  const sellerId = product.sellerId

  if (!groups[sellerId]) {
    groups[sellerId] = []
  }

  groups[sellerId].push(product)

  return groups
}, {})

function SellerProfilePage() {
  const { id } = useParams()

  const seller = sellers.find((item) => item.id === id)

  if (!seller) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-vendora-dark">
          Seller Not Found
        </h1>

        <Link
          to="/products"
          className="mt-5 text-vendora-purple font-semibold"
        >
          Back to Products
        </Link>
      </div>
    )
  }

  const products = sellerProducts[seller.id] || []

  return (
    <div className="min-h-screen">
      <Navbar />
      <CategoryNav />

      <main className="max-w-7xl mx-auto px-6 py-10">

        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-vendora-muted hover:text-vendora-purple mb-8"
        >
          <ArrowLeft size={19} />
          Back to Products
        </Link>

        {/* Seller Cover */}
        <div className="h-48 sm:h-64 bg-gradient-to-r from-vendora-purple to-purple-400 rounded-3xl" />

        {/* Seller Information */}
        <div className="bg-white border border-vendora-border rounded-3xl p-6 sm:p-8 -mt-8 relative mx-3 sm:mx-6 shadow-sm">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">

              <div className={`${seller.color} w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold border-4 border-white shadow-sm`}>
                {seller.initials}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">

                  <h1 className="text-2xl sm:text-3xl font-bold text-vendora-dark">
                    {seller.name}
                  </h1>

                  {seller.verified && (
                    <BadgeCheck size={23} className="text-blue-500" />
                  )}

                </div>

                <div className="flex flex-wrap items-center gap-3 mt-3">

                  <span className="bg-purple-50 text-vendora-purple px-3 py-1 rounded-full text-xs font-semibold">
                    {seller.type}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-vendora-muted">
                    <MapPin size={15} />
                    {seller.location}
                  </span>

                </div>

                <p className="text-sm text-vendora-muted mt-2">
                  {seller.verified ? 'Verified Seller' : 'Seller not yet verified'}
                </p>

              </div>

            </div>

            <button
              onClick={() => alert('Seller messaging will be available soon!')}
              className="flex items-center justify-center gap-2 bg-vendora-purple text-white px-7 py-3 rounded-xl font-semibold hover:bg-purple-800 transition"
            >
              <MessageCircle size={19} />
              Contact Seller
            </button>

          </div>

          {/* Seller Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 border-t border-vendora-border mt-8 pt-7">

            <div>
              <div className="flex items-center gap-2 text-vendora-muted mb-2">
                <Package size={18} />
                <span className="text-sm">Products Listed</span>
              </div>

              <p className="text-2xl font-bold text-vendora-dark">
                {seller.productsCount}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-vendora-muted mb-2">
                <Store size={18} />
                <span className="text-sm">Seller Type</span>
              </div>

              <p className="text-lg font-bold text-vendora-dark">
                {seller.type}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-vendora-muted mb-2">
                <CalendarDays size={18} />
                <span className="text-sm">Joined Vendora</span>
              </div>

              <p className="text-lg font-bold text-vendora-dark">
                {seller.joined}
              </p>
            </div>

          </div>

        </div>

        {/* About Seller */}
        <section className="mt-12">

          <h2 className="text-2xl font-bold text-vendora-dark mb-4">
            About Seller
          </h2>

          <p className="text-vendora-muted leading-relaxed max-w-3xl">
            {seller.description}
          </p>

        </section>

        {/* Seller Products */}
        <section className="mt-14">

          <div className="flex items-center justify-between mb-8">

            <div>
              <p className="text-sm font-semibold text-vendora-purple mb-2">
                SELLER STOREFRONT
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-vendora-dark">
                Products by {seller.name}
              </h2>
            </div>

          </div>

          {products.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="bg-white border border-vendora-border rounded-2xl p-12 text-center">

              <Package size={40} className="mx-auto text-vendora-muted mb-4" />

              <h3 className="text-lg font-bold text-vendora-dark">
                No Products Listed Yet
              </h3>

              <p className="text-vendora-muted text-sm mt-2">
                This seller hasn't listed any products yet.
              </p>

            </div>

          )}

        </section>

      </main>

      <Footer />
    </div>
  )
}

export default SellerProfilePage
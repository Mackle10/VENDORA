<<<<<<< HEAD
import ProductCard from './ProductCard'
import products from '../../data/products'


function RecentlyAdded() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-vendora-purple mb-2">
              FRESH FINDS
            </p>
            <h2 className="text-3xl font-bold text-vendora-dark">
              Recently Added
            </h2>
            <p className="text-vendora-muted mt-2">
              Explore the latest products added to Vendora.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
=======
import { Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'

const recentProducts = [
  {
    id: 5,
    name: 'Samsung Galaxy S23',
    price: 1450000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600',
  },
  {
    id: 6,
    name: 'Classic Leather Handbag',
    price: 95000,
    category: 'Fashion',
    condition: 'New',
    location: 'Ntinda',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',
  },
  {
    id: 7,
    name: 'Wireless Headphones',
    price: 120000,
    category: 'Electronics',
    condition: 'New',
    location: 'Entebbe',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
  {
    id: 8,
    name: 'Modern Wrist Watch',
    price: 85000,
    category: 'Fashion',
    condition: 'New',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
]

function RecentlyAdded() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-vendora-orange mb-2">
              <Clock size={17} />
              <span className="text-sm font-semibold">
                FRESH ON VENDORA
              </span>
            </div>

            <h2 className="text-3xl font-bold text-vendora-dark">
              Recently Added
            </h2>

            <p className="text-vendora-muted mt-2">
              Check out the latest products listed by sellers.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden sm:flex items-center gap-2 text-vendora-purple font-semibold hover:gap-3 transition-all"
          >
            View all <ArrowRight size={18} />
          </Link>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentProducts.map((product) => (
>>>>>>> origin/main
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default RecentlyAdded
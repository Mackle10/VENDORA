import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'

const sampleProducts = [
  {
    id: 1,
    name: 'iPhone 13 Pro - 256GB',
    price: 1850000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1632633173522-6c1e6f8f8c3c?w=600',
  },
  {
    id: 2,
    name: 'Nike Air Max Sneakers',
    price: 180000,
    category: 'Fashion',
    condition: 'New',
    location: 'Wandegeya',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },
  {
    id: 3,
    name: 'Modern Living Room Sofa',
    price: 950000,
    category: 'Furniture',
    condition: 'New',
    location: 'Ntinda',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
  },
  {
    id: 4,
    name: 'MacBook Air M2',
    price: 3200000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
  },
]

function FeaturedProducts() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-vendora-purple mb-2">
              HANDPICKED FOR YOU
            </p>

            <h2 className="text-3xl font-bold text-vendora-dark">
              Featured Products
            </h2>

            <p className="text-vendora-muted mt-2">
              Discover some of the best deals on Vendora.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden sm:flex items-center gap-2 text-vendora-purple font-semibold hover:gap-3 transition-all"
          >
            View all <ArrowRight size={18} />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedProducts
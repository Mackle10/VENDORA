import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'
import products from '../../data/products'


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
  {products.slice(0, 4).map((product) => (
    <ProductCard key={product.id} product={product} />
  ))}
</div>

      </div>
    </section>
  )
}

export default FeaturedProducts
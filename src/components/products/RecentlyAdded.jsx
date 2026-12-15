import { Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import { useState, useEffect } from 'react'
import { getAllProducts } from '../../services/productService'
import sampleProducts from '../../data/products'

function RecentlyAdded() {
  const [recentProducts, setRecentProducts] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  const fetchRecentProducts = async () => {
    try {
      const firestoreProducts = await getAllProducts()
      if (firestoreProducts.length > 0) {
  setRecentProducts(firestoreProducts.slice(0, 4))
} else {
  setRecentProducts(sampleProducts.slice(-4).reverse())
}

      
    } catch (error) {
      setRecentProducts(sampleProducts.slice(-4).reverse())
      console.error('Error loading recent products:', error)
    } finally {
      setLoading(false)
    }
  }

  fetchRecentProducts()
}, [])


  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-vendora-purple mb-2">
              <Clock size={18} />
              <span className="text-sm font-semibold">
                FRESH ON VENDORA
              </span>
            </div>

            <h2 className="text-3xl font-bold text-vendora-dark">
              Recently Added
            </h2>

            <p className="text-vendora-muted mt-2">
              Explore the latest products from our sellers.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden sm:flex items-center gap-2 text-vendora-purple font-semibold hover:gap-3 transition-all"
          >
            View all
            <ArrowRight size={18} />
          </Link>
        </div>
{loading && (
  <p className="text-sm text-vendora-muted mb-4">
    Loading latest products...
  </p>
)}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default RecentlyAdded
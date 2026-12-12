import { Link } from 'react-router-dom'
import { Heart, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/products/ProductCard'
import { useWishlist } from '../../context/WishlistContext'

function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist()

  return (
    <div className="min-h-screen">
      <Navbar />
      <CategoryNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="mb-8">
          <p className="text-sm font-semibold text-vendora-purple mb-2">
            YOUR COLLECTION
          </p>

          <h1 className="text-3xl font-bold text-vendora-dark">
            My Wishlist
          </h1>

          <p className="text-vendora-muted mt-2">
            Keep track of products you love.
          </p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="font-semibold text-vendora-dark">
            {wishlist.length} Saved Products
          </p>

          <Link
            to="/products"
            className="flex items-center gap-2 text-vendora-purple text-sm font-medium hover:underline"
          >
            Continue Exploring
            <ArrowLeft size={16} className="rotate-180" />
          </Link>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <div key={product.id} className="relative group">

                <ProductCard product={product} />

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-3 right-14 z-10 bg-white p-2 rounded-full shadow-md text-red-500 hover:bg-red-50"
                  title="Remove from wishlist"
                >
                  <Trash2 size={17} />
                </button>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-vendora-border rounded-2xl py-20 px-6 text-center">

            <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={36} className="text-vendora-purple" />
            </div>

            <h2 className="text-2xl font-bold text-vendora-dark">
              Your wishlist is empty
            </h2>

            <p className="text-vendora-muted mt-3 max-w-md mx-auto">
              You haven't saved any products yet. Explore Vendora and save
              products you love so you can easily find them later.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 mt-7 bg-vendora-purple text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-800 transition"
            >
              <ShoppingBag size={18} />
              Explore Products
            </Link>

          </div>
        )}

      </main>

      <Footer />
    </div>
  )
}

export default WishlistPage
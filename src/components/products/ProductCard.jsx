import { Link } from 'react-router-dom'
import { MapPin, Heart, BadgeCheck } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'

function ProductCard({ product }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()

  const saved = isInWishlist(product.id)

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <div className="group bg-white border border-vendora-border rounded-2xl overflow-hidden hover:shadow-lg transition-all">

      {/* Product Image */}
      <div className="relative h-52 bg-vendora-bg overflow-hidden">

        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <span className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold">
            {product.condition}
          </span>
        </Link>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          className={`absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm transition ${
            saved ? 'text-red-500' : 'text-vendora-muted hover:text-red-500'
          }`}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={18}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4">

        <Link to={`/product/${product.id}`} className="block">
          <p className="text-xs text-vendora-muted mb-2">
            {product.category}
          </p>

          <h3 className="font-semibold text-vendora-dark truncate">
            {product.name}
          </h3>

          <p className="text-lg font-bold text-vendora-purple mt-2">
            UGX {Number(product.price).toLocaleString('en-UG')}
          </p>
        </Link>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-vendora-border">

          <div className="flex items-center gap-1 text-vendora-muted text-xs">
            <MapPin size={14} />
            {product.location}
          </div>

          <div className="flex items-center gap-1 text-xs text-green-600">
            <BadgeCheck size={15} />

            {product.sellerId ? (
              <Link
                to={`/seller/${product.sellerId}`}
                className="hover:underline"
              >
                {product.seller}
              </Link>
            ) : (
              <span>{product.seller}</span>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default ProductCard
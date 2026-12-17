import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ProductCard from '../../components/products/ProductCard'
import products from '../../data/products'
import {
  MapPin,
  Heart,
  MessageCircle,
  ShieldCheck,
  ArrowLeft,
  BadgeCheck,
  Store,
  Share2
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import Footer from '../../components/layout/Footer'
import { useWishlist } from '../../context/WishlistContext'
import {
  getProductById,
  getAllProducts
} from '../../services/productService'

function ProductDetailsPage() {
const { id } = useParams()

const [selectedImage, setSelectedImage] = useState(0)
const [product, setProduct] = useState(
  products.find((item) => String(item.id) === String(id)) || null
)
const [relatedProducts, setRelatedProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(() => {
  let isMounted = true

  const fetchProduct = async () => {
    try {
      const firestoreProduct = await getProductById(id)

      if (!isMounted) return

      const currentProduct =
        firestoreProduct ||
        products.find((item) => String(item.id) === String(id)) ||
        null

      setProduct(currentProduct)

      if (currentProduct) {
        const firestoreProducts = await getAllProducts()

        if (!isMounted) return

        const related = firestoreProducts
          .filter(
            (item) =>
              item.category === currentProduct.category &&
              String(item.id) !== String(currentProduct.id)
          )
          .slice(0, 4)

        setRelatedProducts(
          related.length > 0
            ? related
            : products
                .filter(
                  (item) =>
                    item.category === currentProduct.category &&
                    String(item.id) !== String(currentProduct.id)
                )
                .slice(0, 4)
        )
      }
    } catch (err) {
      console.error('Error loading product:', err)

      if (!isMounted) return

      const fallbackProduct = products.find(
        (item) => String(item.id) === String(id)
      ) || null

      setProduct(fallbackProduct)
      setError('Unable to load the latest product information.')

      if (fallbackProduct) {
        setRelatedProducts(
          products
            .filter(
              (item) =>
                item.category === fallbackProduct.category &&
                String(item.id) !== String(fallbackProduct.id)
            )
            .slice(0, 4)
        )
      }
    } finally {
      if (isMounted) setLoading(false)
    }
  }

  fetchProduct()

  return () => {
    isMounted = false
  }
}, [id])

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()


if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-vendora-bg">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-vendora-purple border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-vendora-muted">
          Loading product details...
        </p>
      </div>
    </div>
  )
}
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-vendora-dark">
          Product Not Found
        </h1>

        <p className="text-vendora-muted mt-3">
          Sorry, we couldn't find the product you're looking for.
        </p>

        <Link
          to="/products"
          className="mt-5 bg-vendora-purple text-white px-6 py-3 rounded-xl font-semibold"
        >
          Back to Products
        </Link>
      </div>
    )
  }

  const saved = isInWishlist(product.id)

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const productImages =
  Array.isArray(product.images) && product.images.length > 0
    ? product.images
        .map((image) =>
          typeof image === 'string' ? image : image.url
        )
        .filter(Boolean)
    : product.image
      ? [product.image]
      : []

const currentImage = productImages[selectedImage] || product.image



  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => alert('Product link copied!'))
      .catch(() => alert('Unable to copy product link.'))
  }

  return (
    <div className="min-h-screen">

      <Navbar />
      <CategoryNav />

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Back Navigation */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-vendora-muted hover:text-vendora-purple mb-8"
        >
          <ArrowLeft size={19} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Product Image Gallery */}
          <div>

            <div className="relative bg-white rounded-3xl overflow-hidden border border-vendora-border">
              <img
                src={currentImage}
                alt={product.name}
                className="w-full h-[350px] sm:h-[500px] object-cover"
              />

              <span className="absolute top-5 left-5 bg-white px-4 py-2 rounded-full text-sm font-semibold">
                {product.condition}
              </span>
            </div>

            {/* Image Thumbnails */}
            {productImages.length > 1 && (
              <div className="flex gap-4 mt-5 overflow-x-auto">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className={`shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition ${
                      selectedImage === index
                        ? 'border-vendora-purple'
                        : 'border-vendora-border'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* Product Information */}
          <div>

            <p className="text-sm font-semibold text-vendora-purple mb-3">
              {product.category}
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-vendora-dark">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-vendora-purple mt-6">
              UGX {Number(product.price).toLocaleString('en-UG')}
            </p>

            <div className="flex items-center gap-2 text-vendora-muted mt-5">
              <MapPin size={19} />
              {product.location}, Uganda
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-b border-vendora-border py-7">
              <h2 className="text-xl font-bold text-vendora-dark mb-3">
                Product Description
              </h2>

              <p className="text-vendora-muted leading-relaxed">
                {product.description || 'No description has been provided for this product yet.'}
              </p>
            </div>

            {/* Seller Information */}
            <div className="bg-white border border-vendora-border rounded-2xl p-6 mt-8">

              <h2 className="font-bold text-lg text-vendora-dark mb-5">
                Seller Information
              </h2>

              <div className="flex items-center gap-4">
                <div className="bg-purple-50 p-4 rounded-xl">
                  <Store
                    size={27}
                    className="text-vendora-purple"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    {product.sellerId ? (
                      <Link
                        to={`/seller/${product.sellerId}`}
                        className="font-semibold text-vendora-purple hover:underline"
                      >
                        {product.seller}
                      </Link>
                    ) : (
                      <h3 className="font-semibold text-vendora-dark">
                        {product.seller}
                      </h3>
                    )}

                    <BadgeCheck
                      size={18}
                      className="text-blue-500"
                    />
                  </div>

                  <p className="text-sm text-vendora-muted mt-1">
                    Seller on Vendora
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-green-600 mt-6">
                <ShieldCheck size={19} />
                Shop with confidence
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

              <button
                type="button"
                onClick={() => alert('Seller messaging will be available soon!')}
                className="flex items-center justify-center gap-2 bg-vendora-purple text-white py-4 rounded-xl font-semibold hover:bg-purple-800 transition"
              >
                <MessageCircle size={20} />
                Contact Seller
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                className="flex items-center justify-center gap-2 border border-vendora-border text-vendora-dark py-4 rounded-xl font-semibold hover:border-vendora-purple transition"
              >
                <Heart
                  size={20}
                  fill={saved ? 'currentColor' : 'none'}
                  className={saved ? 'text-red-500' : ''}
                />
                {saved ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>

            </div>

            {/* Share Product */}
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 text-vendora-muted text-sm mt-6 hover:text-vendora-purple"
            >
              <Share2 size={17} />
              Share this product
            </button>

          </div>

        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">

            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm font-semibold text-vendora-purple mb-2">
                  YOU MAY ALSO LIKE
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-vendora-dark">
                  Related Products
                </h2>
              </div>

              <Link
                to="/products"
                className="text-sm font-semibold text-vendora-purple hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                />
              ))}
            </div>

          </section>
        )}

      </main>

      <Footer />

    </div>
  )
}

export default ProductDetailsPage
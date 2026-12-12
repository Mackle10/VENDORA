import { useParams, Link } from 'react-router-dom'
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

const products = [
  {
    id: 1,
    name: 'iPhone 13 Pro - 256GB',
    price: 1850000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900',
    description: 'Well-maintained iPhone 13 Pro with 256GB storage. Great camera quality, excellent performance and a premium design.',
  },
  {
    id: 2,
    name: 'Nike Air Max Sneakers',
    price: 180000,
    category: 'Fashion',
    condition: 'New',
    location: 'Wandegeya',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',
    description: 'Stylish Nike Air Max sneakers suitable for everyday wear. Comfortable, fashionable and available in excellent condition.',
  },
  {
    id: 3,
    name: 'Modern Living Room Sofa',
    price: 950000,
    category: 'Furniture',
    condition: 'New',
    location: 'Ntinda',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900',
    description: 'Beautiful modern sofa designed to bring comfort and style to your living room.',
  },
  {
    id: 4,
    name: 'MacBook Air M2',
    price: 3200000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900',
    description: 'Apple MacBook Air powered by the M2 chip. A great laptop for productivity, studying and creative work.',
  },
  {
    id: 5,
    name: 'Samsung Galaxy S23',
    price: 1450000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900',
    description: 'Samsung Galaxy S23 smartphone with a premium design and powerful performance.',
  },
  {
    id: 6,
    name: 'Classic Leather Handbag',
    price: 95000,
    category: 'Fashion',
    condition: 'New',
    location: 'Ntinda',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900',
    description: 'Elegant leather handbag suitable for everyday use and special occasions.',
  },
  {
    id: 7,
    name: 'Wireless Headphones',
    price: 120000,
    category: 'Electronics',
    condition: 'New',
    location: 'Entebbe',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',
    description: 'Modern wireless headphones designed for comfortable listening and everyday entertainment.',
  },
  {
    id: 8,
    name: 'Modern Wrist Watch',
    price: 85000,
    category: 'Fashion',
    condition: 'New',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',
    description: 'A stylish wristwatch that complements both casual and formal outfits.',
  },
]

function ProductDetailsPage() {
  const { id } = useParams()

  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-vendora-dark">
          Product Not Found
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

  return (
  <div className="min-h-screen">
    <Navbar />
    <CategoryNav />

    <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Back Navigation */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-vendora-muted hover:text-vendora-purple mb-8"
        >
          <ArrowLeft size={19} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Product Image */}
          <div>
            <div className="relative bg-white rounded-3xl overflow-hidden border border-vendora-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[350px] sm:h-[500px] object-cover"
              />

              <span className="absolute top-5 left-5 bg-white px-4 py-2 rounded-full text-sm font-semibold">
                {product.condition}
              </span>
            </div>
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
              UGX {product.price.toLocaleString('en-UG')}
            </p>

            <div className="flex items-center gap-2 text-vendora-muted mt-5">
              <MapPin size={19} />
              {product.location}, Uganda
            </div>

            <div className="mt-8 border-t border-b border-vendora-border py-7">
              <h2 className="text-xl font-bold text-vendora-dark mb-3">
                Product Description
              </h2>

              <p className="text-vendora-muted leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Seller Information */}
            <div className="bg-white border border-vendora-border rounded-2xl p-6 mt-8">

              <h2 className="font-bold text-lg text-vendora-dark mb-5">
                Seller Information
              </h2>

              <div className="flex items-center gap-4">
                <div className="bg-purple-50 p-4 rounded-xl">
                  <Store size={27} className="text-vendora-purple" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-vendora-dark">
                      {product.seller}
                    </h3>

                    <BadgeCheck size={18} className="text-blue-500" />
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
                onClick={() => alert('Seller messaging will be available soon!')}
                className="flex items-center justify-center gap-2 bg-vendora-purple text-white py-4 rounded-xl font-semibold hover:bg-purple-800 transition"
              >
                <MessageCircle size={20} />
                Contact Seller
              </button>

              <button
                onClick={() => alert('Wishlist functionality coming soon!')}
                className="flex items-center justify-center gap-2 border border-vendora-border text-vendora-dark py-4 rounded-xl font-semibold hover:border-vendora-purple transition"
              >
                <Heart size={20} />
                Add to Wishlist
              </button>

            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href)
                alert('Product link copied!')
              }}
              className="flex items-center gap-2 text-vendora-muted text-sm mt-6 hover:text-vendora-purple"
            >
              <Share2 size={17} />
              Share this product
            </button>

          </div>
        </div>
            </div>

      <Footer />
    </div>
  )
}

export default ProductDetailsPage
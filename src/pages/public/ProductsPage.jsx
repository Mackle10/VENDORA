import { useState } from 'react'
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/products/ProductCard'

const products = [
  {
    id: 1,
    name: 'iPhone 13 Pro - 256GB',
    price: 1850000,
    category: 'Electronics',
    condition: 'Used',
    location: 'Kampala',
    seller: 'Verified Seller',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600',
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

const categories = [
  'All Categories',
  'Electronics',
  'Fashion',
  'Vehicles',
  'Property',
  'Furniture',
  'Sports',
  'Services',
]

function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [condition, setCondition] = useState('All')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState('newest')

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesCategory =
        category === 'All Categories' ||
        product.category === category

      const matchesCondition =
        condition === 'All' ||
        product.condition === condition

      const matchesPrice =
        maxPrice === '' || product.price <= Number(maxPrice)

      return (
        matchesSearch &&
        matchesCategory &&
        matchesCondition &&
        matchesPrice
      )
    })
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      return b.id - a.id
    })

  return (
    <div className="min-h-screen">
      <Navbar />
      <CategoryNav />

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-vendora-purple mb-2">
            EXPLORE VENDORA
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-vendora-dark">
            Discover Products
          </h1>

          <p className="text-vendora-muted mt-2">
            Find great products from sellers across Uganda.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white border border-vendora-border rounded-2xl p-4 mb-8">
          <div className="flex items-center gap-3">
            <Search className="text-vendora-muted" size={22} />

            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 outline-none text-vendora-dark"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Filters Sidebar */}
          <aside className="bg-white border border-vendora-border rounded-2xl p-6 h-fit">

            <div className="flex items-center gap-2 mb-6">
              <SlidersHorizontal size={19} className="text-vendora-purple" />
              <h2 className="font-bold text-lg text-vendora-dark">
                Filters
              </h2>
            </div>

            {/* Category Filter */}
            <div className="mb-7">
              <h3 className="font-semibold text-vendora-dark mb-4">
                Category
              </h3>

              <div className="space-y-3">
                {categories.map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 text-sm text-vendora-muted cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      checked={category === item}
                      onChange={() => setCategory(item)}
                      className="accent-vendora-purple"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            <hr className="border-vendora-border mb-7" />

            {/* Condition Filter */}
            <div className="mb-7">
              <h3 className="font-semibold text-vendora-dark mb-4">
                Product Condition
              </h3>

              <div className="space-y-3">
                {['All', 'New', 'Used'].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 text-sm text-vendora-muted cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="condition"
                      checked={condition === item}
                      onChange={() => setCondition(item)}
                      className="accent-vendora-purple"
                    />
                    {item === 'All' ? 'All Conditions' : item}
                  </label>
                ))}
              </div>
            </div>

            <hr className="border-vendora-border mb-7" />

            {/* Price Filter */}
            <div>
              <h3 className="font-semibold text-vendora-dark mb-4">
                Maximum Price (UGX)
              </h3>

              <input
                type="number"
                min="0"
                placeholder="Enter maximum price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full border border-vendora-border rounded-xl px-4 py-3 text-sm outline-none focus:border-vendora-purple"
              />
            </div>

            <button
              onClick={() => {
                setCategory('All Categories')
                setCondition('All')
                setMaxPrice('')
                setSearch('')
              }}
              className="w-full mt-7 border border-vendora-border rounded-xl py-3 text-sm font-semibold text-vendora-purple hover:bg-purple-50 transition"
            >
              Clear All Filters
            </button>

          </aside>

          {/* Products Area */}
          <div className="lg:col-span-3">

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

              <p className="text-sm text-vendora-muted">
                Showing <strong className="text-vendora-dark">
                  {filteredProducts.length}
                </strong> products
              </p>

              <div className="flex items-center gap-3">
                <ArrowUpDown size={18} className="text-vendora-muted" />

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="border border-vendora-border rounded-xl px-4 py-2.5 text-sm bg-white outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>

            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-vendora-border rounded-2xl p-12 text-center">
                <Search size={40} className="mx-auto text-vendora-muted mb-4" />

                <h3 className="text-xl font-bold text-vendora-dark">
                  No products found
                </h3>

                <p className="text-vendora-muted mt-2">
                  Try changing your search or filters.
                </p>
              </div>
            )}

          </div>
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default ProductsPage
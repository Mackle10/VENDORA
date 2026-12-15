import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/products/ProductCard'
import products from '../../data/products'
import { getAllProducts } from '../../services/productService'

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
  const [searchParams] = useSearchParams()
  // Marketplace products
const [allProducts, setAllProducts] = useState(products)
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

// Load products from Firestore
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const firestoreProducts = await getAllProducts()

      if (firestoreProducts.length > 0) {
        setAllProducts(firestoreProducts)
      }
    } catch (err) {
      console.error('Error loading products:', err)
      setError('Unable to load the latest products.')
    } finally {
      setLoading(false)
    }
  }

  fetchProducts()
}, [])

  const [search, setSearch] = useState(
    searchParams.get('search') || ''
  )

  const [category, setCategory] = useState('All Categories')
  const [condition, setCondition] = useState('All')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState('newest')

  const filteredProducts = allProducts
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase()) ||
        product.location.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === 'All Categories' ||
        product.category === category

      const matchesCondition =
        condition === 'All' ||
        product.condition === condition

      const matchesPrice =
        maxPrice === '' ||
        product.price <= Number(maxPrice)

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

  const clearFilters = () => {
    setSearch('')
    setCategory('All Categories')
    setCondition('All')
    setMaxPrice('')
    setSort('newest')
  }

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
              placeholder="Search products, categories or locations..."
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
              <SlidersHorizontal
                size={19}
                className="text-vendora-purple"
              />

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

            {/* Maximum Price */}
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
              type="button"
              onClick={clearFilters}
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
                Showing{' '}
                <strong className="text-vendora-dark">
                  {filteredProducts.length}
                </strong>{' '}
                products
              </p>

              <div className="flex items-center gap-3">
                <ArrowUpDown
                  size={18}
                  className="text-vendora-muted"
                />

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
            {loading && (
  <p className="text-sm text-vendora-muted mb-4">
    Loading latest marketplace listings...
  </p>
)}

{error && (
  <div className="bg-red-50 text-red-600 rounded-xl p-4 mb-4 text-sm">
    {error} Showing available sample products instead.
  </div>
)}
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

                <Search
                  size={40}
                  className="mx-auto text-vendora-muted mb-4"
                />

                <h3 className="text-xl font-bold text-vendora-dark">
                  No products found
                </h3>

                <p className="text-vendora-muted mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 bg-vendora-purple text-white px-6 py-3 rounded-xl"
                >
                  Clear Filters
                </button>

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
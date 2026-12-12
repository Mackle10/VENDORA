import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/products/ProductCard'
import products from '../../data/products'


function ProductsPage() {
  const [searchParams] = useSearchParams()
const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState('All')
  const [condition, setCondition] = useState('All')
  const [sort, setSort] = useState('newest')

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase()) ||
        product.location.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === 'All' || product.category === category

      const matchesCondition =
        condition === 'All' || product.condition === condition

      return matchesSearch && matchesCategory && matchesCondition
    })
    .sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      return b.id - a.id
    })

  return (
    <div className="min-h-screen">
      <Navbar />
      <CategoryNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="mb-8">
          <p className="text-sm font-semibold text-vendora-purple mb-2">
            THE MARKETPLACE
          </p>

          <h1 className="text-3xl font-bold text-vendora-dark">
            Explore Products
          </h1>

          <p className="text-vendora-muted mt-2">
            Discover great products from sellers across Uganda.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white border border-vendora-border rounded-2xl p-5 mb-8">

          <div className="flex flex-col lg:flex-row gap-4">

            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-vendora-muted"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, categories or locations..."
                className="w-full pl-12 pr-4 py-3 border border-vendora-border rounded-xl outline-none focus:border-vendora-purple"
              />
            </div>

            <div className="flex items-center gap-2 text-vendora-muted">
              <SlidersHorizontal size={20} />
              <span className="text-sm font-medium">Filters</span>
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-vendora-border rounded-xl px-4 py-3 outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Furniture">Furniture</option>
            </select>

            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="border border-vendora-border rounded-xl px-4 py-3 outline-none"
            >
              <option value="All">All Conditions</option>
              <option value="New">New</option>
              <option value="Used">Used</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-vendora-border rounded-xl px-4 py-3 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

          </div>
        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-semibold text-vendora-dark">
            {filteredProducts.length} Products Found
          </h2>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-vendora-border">
            <Search size={40} className="mx-auto text-vendora-muted mb-4" />

            <h3 className="text-xl font-semibold text-vendora-dark">
              No products found
            </h3>

            <p className="text-vendora-muted mt-2">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setCategory('All')
                setCondition('All')
                setSort('newest')
              }}
              className="mt-5 bg-vendora-purple text-white px-6 py-3 rounded-xl"
            >
              Clear Filters
            </button>
          </div>
        )}

      </main>

      <Footer />
    </div>
  )
}

export default ProductsPage
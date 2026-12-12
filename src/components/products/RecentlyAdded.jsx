import ProductCard from './ProductCard'
import products from '../../data/products'


function RecentlyAdded() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-vendora-purple mb-2">
              FRESH FINDS
            </p>
            <h2 className="text-3xl font-bold text-vendora-dark">
              Recently Added
            </h2>
            <p className="text-vendora-muted mt-2">
              Explore the latest products added to Vendora.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default RecentlyAdded
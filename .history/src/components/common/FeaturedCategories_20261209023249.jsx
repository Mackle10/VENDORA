import {
  Smartphone,
  Shirt,
  Car,
  Home,
  Armchair,
  Dumbbell,
  Briefcase,
  ArrowRight
} from 'lucide-react'

const categories = [
  { name: 'Electronics', description: 'Phones, laptops and gadgets', icon: Smartphone },
  { name: 'Fashion', description: 'Clothing, shoes and accessories', icon: Shirt },
  { name: 'Vehicles', description: 'Cars, motorcycles and more', icon: Car },
  { name: 'Property', description: 'Houses, land and rentals', icon: Home },
  { name: 'Furniture', description: 'Home and office furniture', icon: Armchair },
  { name: 'Sports', description: 'Sports and fitness equipment', icon: Dumbbell },
  { name: 'Services', description: 'Professional and local services', icon: Briefcase },
]

function FeaturedCategories() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-vendora-purple mb-2">
              EXPLORE VEN DORA
            </p>
            <h2 className="text-3xl font-bold text-vendora-dark">
              Browse by Category
            </h2>
            <p className="text-vendora-muted mt-2">
              Find exactly what you're looking for.
            </p>
          </div>

          <a
            href="/products"
            className="hidden sm:flex items-center gap-2 text-vendora-purple font-semibold hover:gap-3 transition-all"
          >
            View all <ArrowRight size={18} />
          </a>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <a
                key={category.name}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group bg-white border border-vendora-border rounded-2xl p-6 hover:border-vendora-purple hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-purple-50 flex items-center justify-center mb-5 group-hover:bg-vendora-purple transition-colors">
                  <Icon
                    size={26}
                    className="text-vendora-purple group-hover:text-white transition-colors"
                  />
                </div>

                <h3 className="font-semibold text-vendora-dark text-lg">
                  {category.name}
                </h3>

                <p className="text-sm text-vendora-muted mt-2">
                  {category.description}
                </p>
              </a>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default FeaturedCategories
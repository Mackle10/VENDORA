import { Link } from 'react-router-dom'
import {
  Smartphone,
  Shirt,
  Car,
  Home,
  Armchair,
  Dumbbell,
  Briefcase,
  LayoutGrid
} from 'lucide-react'

const categories = [
  { name: 'All Categories', icon: LayoutGrid },
  { name: 'Electronics', icon: Smartphone },
  { name: 'Fashion', icon: Shirt },
  { name: 'Vehicles', icon: Car },
  { name: 'Property', icon: Home },
  { name: 'Furniture', icon: Armchair },
  { name: 'Sports', icon: Dumbbell },
  { name: 'Services', icon: Briefcase },
]

function CategoryNav() {
  return (
    <div className="bg-white border-b border-vendora-border">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-8 overflow-x-auto py-4 scrollbar-hide">

          {categories.map((category) => {
            const Icon = category.icon

            return (
              <Link
                key={category.name}
                to="/products"
                className="flex items-center gap-2 text-sm font-medium text-vendora-muted hover:text-vendora-purple whitespace-nowrap transition"
              >
                <Icon size={18} />
                {category.name}
              </Link>
            )
          })}

        </div>

      </div>
    </div>
  )
}

export default CategoryNav
import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import HeroSection from '../../components/common/HeroSection'
import FeaturedCategories from '../../components/common/FeaturedCategories'
import FeaturedProducts from '../../components/products/FeaturedProducts'
import RecentlyAdded from '../../components/products/RecentlyAdded'

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <CategoryNav />

      <main>
        <HeroSection />
        <FeaturedCategories />
        <FeaturedProducts />
        <RecentlyAdded />
      </main>
    </div>
  )
}

export default HomePage
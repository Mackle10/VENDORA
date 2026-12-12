import Navbar from '../../components/layout/Navbar'
import CategoryNav from '../../components/layout/CategoryNav'
import HeroSection from '../../components/common/HeroSection'
import FeaturedCategories from '../../components/common/FeaturedCategories'
import FeaturedProducts from '../../components/products/FeaturedProducts'
import RecentlyAdded from '../../components/products/RecentlyAdded'
import PopularSellers from '../../components/common/PopularSellers'
import BecomeSeller from '../../components/common/BecomeSeller'
import Footer from '../../components/layout/Footer'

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
        <PopularSellers />
        <BecomeSeller />

      </main>
      <Footer />
    </div>
  )
}

export default HomePage
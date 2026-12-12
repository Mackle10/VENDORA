import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/public/HomePage'
import ProductDetailsPage from '../pages/public/ProductDetailsPage'
import SellerProfilePage from '../pages/public/SellerProfilePage'
import ProductsPage from '../pages/public/ProductsPage'
import WishlistPage from '../pages/customer/WishlistPage'
import RegisterPage from '../pages/public/RegisterPage'
import LoginPage from '../pages/public/LoginPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/seller" element={<h1>Seller Dashboard</h1>} />
      <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      <Route path="/seller/:id" element={<SellerProfilePage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
    </Routes>
  )
}

export default AppRoutes
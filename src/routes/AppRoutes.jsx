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

      {/* Public Marketplace */}
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
      <Route path="/seller/:id" element={<SellerProfilePage />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Customer */}
      <Route path="/wishlist" element={<WishlistPage />} />

      {/* Dashboards */}
      <Route path="/seller" element={<h1>Seller Dashboard</h1>} />
      <Route path="/admin" element={<h1>Admin Dashboard</h1>} />

      {/* 404 */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  )
}

export default AppRoutes
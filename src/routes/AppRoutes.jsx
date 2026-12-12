import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/public/HomePage'
import ProductsPage from '../pages/public/ProductsPage'
import ProductDetailsPage from '../pages/public/ProductDetailsPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/products" element={<ProductsPage />} />

      <Route path="/product/:id" element={<ProductDetailsPage />} />

      <Route path="/login" element={<h1>Login</h1>} />

      <Route path="/register" element={<h1>Register</h1>} />

      <Route path="/seller" element={<h1>Seller Dashboard</h1>} />

      <Route path="/admin" element={<h1>Admin Dashboard</h1>} />

      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  )
}

export default AppRoutes
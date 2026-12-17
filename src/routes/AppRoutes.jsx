import { Routes, Route } from 'react-router-dom'

// Public pages
import HomePage from '../pages/public/HomePage'
import ProductDetailsPage from '../pages/public/ProductDetailsPage'
import SellerProfilePage from '../pages/public/SellerProfilePage'
import ProductsPage from '../pages/public/ProductsPage'
import RegisterPage from '../pages/public/RegisterPage'
import LoginPage from '../pages/public/LoginPage'

// Customer pages
import WishlistPage from '../pages/customer/WishlistPage'
import CustomerDashboard from '../pages/customer/CustomerDashboard'

// Seller pages
import AddProductPage from '../pages/seller/AddProductPage'
import MyProductsPage from '../pages/seller/MyProductsPage'
import EditProductPage from '../pages/seller/EditProductPage'
import IndividualSellerDashboard from '../pages/seller/IndividualSellerDashboard'
import BusinessSellerDashboard from '../pages/seller/BusinessSellerDashboard'

// Route protection
import ProtectedRoute from './ProtectedRoute'
import DashboardRedirect from './DashboardRedirect'

import AdminDashboard from '../pages/admin/AdminDashboard'

function AppRoutes() {
  return (
    <Routes>
      {/* Public Marketplace */}
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
      <Route path="/seller/:id" element={<SellerProfilePage />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Customer */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRole="customer">
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/wishlist"
        element={
          <ProtectedRoute allowedRole="customer">
            <WishlistPage />
          </ProtectedRoute>
        }
      />

      {/* Seller Dashboard Redirect */}
      <Route path="/seller" element={<DashboardRedirect />} />

      {/* Individual Seller Dashboard */}
      <Route
        path="/seller/individual"
        element={
          <ProtectedRoute
            allowedRole="seller"
            allowedSellerType="individual"
          >
            <IndividualSellerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Business Seller Dashboard */}
      <Route
        path="/seller/business"
        element={
          <ProtectedRoute
            allowedRole="seller"
            allowedSellerType="business"
          >
            <BusinessSellerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Seller Product Management */}
      <Route
        path="/seller/products/new"
        element={
          <ProtectedRoute allowedRole="seller">
            <AddProductPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/seller/products"
        element={
          <ProtectedRoute allowedRole="seller">
            <MyProductsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/seller/products/edit/:id"
        element={
          <ProtectedRoute allowedRole="seller">
            <EditProductPage />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route
  path="/admin"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

      {/* 404 */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  )
}

export default AppRoutes
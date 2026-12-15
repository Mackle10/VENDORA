import { Routes, Route } from 'react-router-dom'

import HomePage from '../pages/public/HomePage'
import ProductDetailsPage from '../pages/public/ProductDetailsPage'
import SellerProfilePage from '../pages/public/SellerProfilePage'
import ProductsPage from '../pages/public/ProductsPage'
import WishlistPage from '../pages/customer/WishlistPage'
import RegisterPage from '../pages/public/RegisterPage'
import LoginPage from '../pages/public/LoginPage'
import SellerDashboard from '../pages/seller/SellerDashboard'
import AddProductPage from '../pages/seller/AddProductPage'
import MyProductsPage from '../pages/seller/MyProductsPage'
import EditProductPage from '../pages/seller/EditProductPage'
import CustomerDashboard from '../pages/customer/CustomerDashboard'
import IndividualSellerDashboard from '../pages/seller/IndividualSellerDashboard'
import BusinessSellerDashboard from '../pages/seller/BusinessSellerDashboard'
import ProtectedRoute from './ProtectedRoute'
import DashboardRedirect from './DashboardRedirect'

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
      <Route path="/customer" element={<CustomerDashboard />} />
      <Route path="/wishlist" element={<WishlistPage />} />

      {/* Dashboards */}
      <Route path="/seller" element={<DashboardRedirect />} />
      <Route path="/seller/products/new" element={<AddProductPage />} />
      <Route path="/seller/products" element={<MyProductsPage />} />
      <Route path="/seller/products/edit/:id" element={<EditProductPage />} />
      <Route
  path="/admin"
  element={
    <ProtectedRoute allowedRole="admin">
      <h1>Admin Dashboard</h1>
    </ProtectedRoute>
  }
/>
      
      {/* Protected Customer Dashboard */}
<Route
  path="/customer"
  element={
    <ProtectedRoute allowedRole="customer">
      <CustomerDashboard />
    </ProtectedRoute>
  }
/>

{/* Protected Individual Seller Dashboard */}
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

{/* Protected Business Seller Dashboard */}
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

      <Route path="/seller" element={<SellerDashboard />} />
      {/* Protected Seller Product Management */}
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

      <Route path="/admin" element={<h1>Admin Dashboard</h1>} />

      {/* 404 */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  )
}

export default AppRoutes
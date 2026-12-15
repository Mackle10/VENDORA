import { Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function ProtectedRoute({
  children,
  allowedRole,
  allowedSellerType,
}) {
  const { currentUser, userProfile, loading } = useContext(AuthContext)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F9FC]">
        <p className="text-sm font-medium text-[#5425B5]">
          Loading your account...
        </p>
      </div>
    )
  }

  if (!currentUser || !userProfile) {
    return <Navigate to="/login" replace />
  }

  // Check account role
  if (userProfile.role !== allowedRole) {
    if (userProfile.role === 'admin') {
      return <Navigate to="/admin" replace />
    }

    if (userProfile.role === 'customer') {
      return <Navigate to="/customer" replace />
    }

    if (userProfile.role === 'seller') {
      return (
        <Navigate
          to={
            userProfile.sellerType === 'business'
              ? '/seller/business'
              : '/seller/individual'
          }
          replace
        />
      )
    }

    return <Navigate to="/login" replace />
  }

  // Check seller account type when required
  if (
    allowedSellerType &&
    userProfile.sellerType !== allowedSellerType
  ) {
    return (
      <Navigate
        to={
          userProfile.sellerType === 'business'
            ? '/seller/business'
            : '/seller/individual'
        }
        replace
      />
    )
  }

  return children
}

export default ProtectedRoute
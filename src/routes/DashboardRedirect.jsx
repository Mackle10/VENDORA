import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function DashboardRedirect() {
  const { currentUser, userProfile, loading } = useContext(AuthContext)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading your dashboard...
      </div>
    )
  }

  if (!currentUser || !userProfile) {
    return <Navigate to="/login" replace />
  }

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

export default DashboardRedirect
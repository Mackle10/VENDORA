import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { loginUser, loginWithGoogle } from '../../services/authService'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../services/firebase'

function LoginPage() {
  const navigate = useNavigate()
  const redirectUser = async (user) => {
  const userDoc = await getDoc(doc(db, 'users', user.uid))

  if (!userDoc.exists()) {
    setError('Your account profile could not be found.')
    return
  }

  const profile = userDoc.data()

  if (profile.role === 'admin') {
    navigate('/admin')
  } else if (profile.role === 'customer') {
    navigate('/customer')
  } else if (
    profile.role === 'seller' &&
    profile.sellerType === 'individual'
  ) {
    navigate('/seller/individual')
  } else if (
    profile.role === 'seller' &&
    profile.sellerType === 'business'
  ) {
    navigate('/seller/business')
  } else {
    setError('Your account type is not recognised.')
  }
}

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    try {
      setLoading(true)

      const user = await loginUser(email, password)

await redirectUser(user)
    } catch (err) {
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/user-not-found'
      ) {
        setError('Incorrect email or password.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.')
      } else {
        setError('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    try {
      setLoading(true)
      setError('')

      const user = await loginWithGoogle()

await redirectUser(user)
    } catch (err) {
      console.error(err)
      setError('Google sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-vendora-bg flex flex-col">

      {/* Header */}
      <header className="bg-white border-b border-vendora-border px-6 py-5">
        <Link to="/" className="text-2xl font-bold text-vendora-primary">
          Vendora<span className="text-vendora-secondary">.</span>
        </Link>
      </header>

      {/* Login Form */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-vendora-border p-6 md:p-10">

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-vendora-dark">
              Welcome back
            </h1>

            <p className="text-vendora-muted mt-2">
              Sign in to continue to Vendora.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-2">
                Email address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-vendora-border rounded-lg px-4 py-3 outline-none focus:border-vendora-primary"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-vendora-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-vendora-border rounded-lg px-4 py-3 pr-12 outline-none focus:border-vendora-primary"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-vendora-muted"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-vendora-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-vendora-border"></div>
            <span className="text-sm text-vendora-muted">OR</span>
            <div className="flex-1 h-px bg-vendora-border"></div>
          </div>

          {/* Google Sign In */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full border border-vendora-border py-3 rounded-lg font-medium hover:bg-gray-50 transition disabled:opacity-60"
          >
            Continue with Google
          </button>

          <p className="text-center text-sm text-vendora-muted mt-7">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-vendora-primary font-semibold hover:underline"
            >
              Create account
            </Link>
          </p>

        </div>

      </main>
    </div>
  )
}

export default LoginPage
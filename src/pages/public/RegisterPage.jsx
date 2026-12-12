import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Store, UserRound, Building2, Eye, EyeOff } from 'lucide-react'
import { registerUser, loginWithGoogle } from '../../services/authService'

function RegisterPage() {
  const navigate = useNavigate()

  const [accountType, setAccountType] = useState('customer')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    try {
      setLoading(true)

      await registerUser({
        fullName,
        email,
        password,
        role: accountType === 'customer' ? 'customer' : 'seller',
        sellerType: accountType === 'customer' ? null : accountType,
      })

      navigate('/')
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.')
      } else if (err.code === 'auth/weak-password') {
        setError('Please choose a stronger password.')
      } else {
        setError('Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleRegister = async () => {
    try {
      setLoading(true)
      setError('')

      await loginWithGoogle()

      navigate('/')
    } catch (err) {
      console.error(err)
      setError('Google registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const accountTypes = [
    {
      id: 'customer',
      title: 'Customer',
      description: 'Discover and shop products',
      icon: UserRound,
    },
    {
      id: 'individual',
      title: 'Individual Seller',
      description: 'Sell your personal products',
      icon: Store,
    },
    {
      id: 'business',
      title: 'Business Seller',
      description: 'Grow your business online',
      icon: Building2,
    },
  ]

  return (
    <div className="min-h-screen bg-vendora-bg flex flex-col">

      {/* Header */}
      <header className="bg-white border-b border-vendora-border px-6 py-5">
        <Link to="/" className="text-2xl font-bold text-vendora-primary">
          Vendora<span className="text-vendora-secondary">.</span>
        </Link>
      </header>

      {/* Registration Form */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">

        <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm border border-vendora-border p-6 md:p-10">

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-vendora-dark">
              Create your account
            </h1>

            <p className="text-vendora-muted mt-2">
              Join Vendora and discover new opportunities.
            </p>
          </div>

          {/* Account Type */}
          <div className="mb-7">

            <h2 className="font-semibold text-vendora-dark mb-3">
              Choose your account type
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              {accountTypes.map((type) => {
                const Icon = type.icon

                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setAccountType(type.id)}
                    className={`p-4 rounded-xl border text-left transition ${
                      accountType === type.id
                        ? 'border-vendora-primary bg-purple-50'
                        : 'border-vendora-border hover:border-vendora-primary'
                    }`}
                  >
                    <Icon
                      size={23}
                      className="text-vendora-primary mb-3"
                    />

                    <h3 className="font-semibold text-sm">
                      {type.title}
                    </h3>

                    <p className="text-xs text-vendora-muted mt-1">
                      {type.description}
                    </p>
                  </button>
                )
              })}

            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-2">
                Full name
              </label>

              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-vendora-border rounded-lg px-4 py-3 outline-none focus:border-vendora-primary"
              />
            </div>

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
              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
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

            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm password
              </label>

              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full border border-vendora-border rounded-lg px-4 py-3 outline-none focus:border-vendora-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-vendora-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-vendora-border"></div>
            <span className="text-sm text-vendora-muted">OR</span>
            <div className="flex-1 h-px bg-vendora-border"></div>
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleRegister}
            disabled={loading}
            className="w-full border border-vendora-border py-3 rounded-lg font-medium hover:bg-gray-50 transition disabled:opacity-60"
          >
            Continue with Google
          </button>

          <p className="text-center text-sm text-vendora-muted mt-7">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-vendora-primary font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>

        </div>

      </main>
    </div>
  )
}

export default RegisterPage
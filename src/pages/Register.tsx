import { useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../api/api"

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      await api.post("/auth/register", form)
      navigate("/login")
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Full-page background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
          alt="Background - repair technician working"
          className="w-full h-full object-cover brightness-50 contrast-75"
        />
        {/* Overlay gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/50 to-teal-900/40" />
      </div>

      {/* Register Card - glassmorphic, matching Login/Dashboard */}
      <div className="relative z-10 w-full max-w-md lg:max-w-lg mx-4">
        <div className="bg-white/15 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl p-8 lg:p-12 animate-fade-in-up">
          {/* Branding / Title */}
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-2">
              SmartFix
            </h1>
            <p className="text-lg text-white/80">
              Create your account to get started
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-rose-500/20 backdrop-blur-sm border border-rose-400/30 rounded-2xl text-rose-200 text-center text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Chanika Silva"
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-300 shadow-lg ${
                loading
                  ? "bg-teal-700/50 cursor-not-allowed"
                  : "bg-gradient-to-r from-teal-500 to-cyan-500 hover:brightness-110 hover:shadow-xl"
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8v8h-8z" />
                  </svg>
                  Creating account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Login link */}
          <p className="mt-8 text-center text-white/80">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-teal-300 font-medium hover:text-teal-200 underline transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>

        {/* Subtle footer note */}
        <p className="mt-8 text-center text-white/60 text-sm">
          Secure registration • Your data is safe with us
        </p>
      </div>
    </div>
  )
}
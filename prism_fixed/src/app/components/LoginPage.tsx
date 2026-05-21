import { useState } from "react";
import { useNavigate } from "react-router";
import { Activity, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) {
    navigate("/dashboard");
    return null;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validasi domain email
    if (!email.toLowerCase().endsWith("@kerrygroup.com")) {
      setError("Only @kerrygroup.com email addresses are allowed.");
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-24 bg-white">
        <div className="w-full max-w-md mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 bg-[var(--teal)] rounded flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span
                className="text-2xl"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  color: "var(--near-black)",
                }}
              >
                PRISM
              </span>
            </div>
            <p
              className="text-sm"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--muted-gray)",
              }}
            >
              Kerry Group Cikarang Plant
            </p>
          </div>

          {/* Welcome Text */}
          <div className="mb-8">
            <h1
              className="text-3xl mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                color: "var(--near-black)",
              }}
            >
              Welcome Back
            </h1>
            <p
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--muted-gray)",
              }}
            >
              Sign in to access your PRISM dashboard
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label
                className="block text-sm mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  color: "var(--near-black)",
                }}
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-gray)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="you@kerrygroup.com"
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent ${
                    error
                      ? "border-red-400 focus:ring-red-300"
                      : "border-[var(--border-gray)] focus:ring-[var(--electric-blue)]"
                  }`}
                  style={{ fontFamily: "var(--font-body)" }}
                  required
                />
              </div>
              {/* Error message */}
              {error && (
                <p
                  className="mt-2 text-xs flex items-center gap-1.5"
                  style={{ color: "#DC2626", fontFamily: "var(--font-body)" }}
                >
                  <span
                    className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 text-red-600 font-bold"
                    style={{ fontSize: 10 }}
                  >
                    !
                  </span>
                  {error}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  color: "var(--near-black)",
                }}
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-gray)]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3 border border-[var(--border-gray)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--electric-blue)] focus:border-transparent"
                  style={{ fontFamily: "var(--font-body)" }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-gray)] hover:text-[var(--near-black)]"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[var(--border-gray)] text-[var(--electric-blue)] focus:ring-[var(--electric-blue)]"
                />
                <span
                  className="text-sm"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--near-black)",
                  }}
                >
                  Remember me
                </span>
              </label>
              <a
                href="#"
                className="text-sm text-[var(--electric-blue)] hover:underline"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[var(--electric-blue)] text-white py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-[var(--border-gray)]"></div>
            <span
              className="text-sm"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--muted-gray)",
              }}
            >
              OR
            </span>
            <div className="flex-1 h-px bg-[var(--border-gray)]"></div>
          </div>

          {/* SSO Options */}
          <div className="space-y-3">
            <button
              className="w-full border border-[var(--border-gray)] py-3 rounded-lg hover:bg-[var(--off-white)] transition-colors flex items-center justify-center gap-2"
              style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>
            <button
              className="w-full border border-[var(--border-gray)] py-3 rounded-lg hover:bg-[var(--off-white)] transition-colors"
              style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
            >
              Continue with Microsoft SSO
            </button>
          </div>

          {/* Footer */}
          <p
            className="mt-8 text-center text-sm"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--muted-gray)",
            }}
          >
            Don't have an account?{" "}
            <a
              href="#"
              className="text-[var(--electric-blue)] hover:underline"
              style={{ fontWeight: 500 }}
            >
              Contact your administrator
            </a>
          </p>

          <button
            onClick={() => navigate("/landing")}
            className="mt-6 text-sm text-[var(--muted-gray)] hover:text-[var(--near-black)] flex items-center gap-1 mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            ← Back to home
          </button>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:flex lg:flex-1 relative bg-[var(--dark-overlay)]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1717386255773-1e3037c81788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Industrial Manufacturing"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--electric-blue)]/20 to-[var(--samsara-purple)]/20"></div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-lg text-white">
            <h2
              className="text-4xl mb-4"
              style={{ fontFamily: "var(--font-heading)", fontWeight: 700 }}
            >
              Real-time Industrial Intelligence
            </h2>
            <p
              className="text-lg mb-8"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--light-gray)",
              }}
            >
              Monitor 50+ assets across your facility with AI-powered predictive
              maintenance and instant anomaly detection.
            </p>
            <div className="space-y-4">
              {[
                "94.2% AI prediction accuracy",
                "2-second data refresh rate",
                "45% reduction in unplanned downtime",
                "Multi-channel alert system",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--teal)] flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span style={{ fontFamily: "var(--font-body)" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

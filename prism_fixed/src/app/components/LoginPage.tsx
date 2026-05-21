import { useState } from "react";
import { useNavigate } from "react-router";
import { Activity, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";

// ─── Palette ────────────────────────────────────────────────────────────────
// Moon    : #F7F2EB  (warm cream — backgrounds, surfaces)
// China   : #7096D1  (periwinkle blue — primary, accents)
// Derived :
//   china-dark   #5578B8  (hover / pressed state)
//   china-light  #EEF2FB  (tinted backgrounds, input focus ring fill)
//   ink          #2C2C3A  (headings, body text)
//   slate        #7B7B91  (muted / placeholder text)
//   border       #DDD8D0  (dividers, input borders)
// ─────────────────────────────────────────────────────────────────────────────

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
    <div className="min-h-screen flex" style={{ background: "#F7F2EB" }}>

      {/* ── Left Panel ─────────────────────────────────────────────────────── */}
      <div
        className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-24"
        style={{ background: "#F7F2EB" }}
      >
        <div className="w-full max-w-md mx-auto">

          {/* Logo */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-1.5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#7096D1" }}
              >
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span
                className="text-2xl tracking-widest uppercase"
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontWeight: 400,
                  color: "#2C2C3A",
                  letterSpacing: "0.18em",
                }}
              >
                PRISM
              </span>
            </div>
            <p
              className="text-xs tracking-widest uppercase ml-[52px]"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#7B7B91",
                letterSpacing: "0.12em",
              }}
            >
              Kerry Group · Cikarang Plant
            </p>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1
              className="text-4xl mb-2 leading-tight"
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontWeight: 400,
                color: "#2C2C3A",
              }}
            >
              Welcome back.
            </h1>
            <p
              className="text-sm"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#7B7B91",
                lineHeight: 1.6,
              }}
            >
              Sign in to access your PRISM dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label
                className="block text-xs mb-2 tracking-widest uppercase"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  color: "#2C2C3A",
                  letterSpacing: "0.1em",
                }}
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "#7096D1" }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  placeholder="you@kerrygroup.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl transition-all outline-none"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    background: "#FFFFFF",
                    border: error ? "1.5px solid #E07070" : "1.5px solid #DDD8D0",
                    color: "#2C2C3A",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.border = error
                      ? "1.5px solid #E07070"
                      : "1.5px solid #7096D1";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(112,150,209,0.15)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = error
                      ? "1.5px solid #E07070"
                      : "1.5px solid #DDD8D0";
                    e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
                  }}
                  required
                />
              </div>
              {error && (
                <p
                  className="mt-2 text-xs flex items-center gap-1.5"
                  style={{ color: "#C0392B", fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 font-bold"
                    style={{ background: "#FDECEA", color: "#C0392B", fontSize: 9 }}
                  >
                    !
                  </span>
                  {error}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                className="block text-xs mb-2 tracking-widest uppercase"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  color: "#2C2C3A",
                  letterSpacing: "0.1em",
                }}
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "#7096D1" }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl transition-all outline-none"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    background: "#FFFFFF",
                    border: "1.5px solid #DDD8D0",
                    color: "#2C2C3A",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1.5px solid #7096D1";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(112,150,209,0.15)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1.5px solid #DDD8D0";
                    e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "#7B7B91" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#2C2C3A")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#7B7B91")}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember / Forgot */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded"
                  style={{ accentColor: "#7096D1" }}
                />
                <span
                  className="text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "#2C2C3A" }}
                >
                  Remember me
                </span>
              </label>
              <a
                href="#"
                className="text-sm transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "#7096D1" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#5578B8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#7096D1")}
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl transition-all mt-2"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 14,
                background: isLoading ? "#A8BDE8" : "#7096D1",
                color: "#FFFFFF",
                border: "none",
                cursor: isLoading ? "not-allowed" : "pointer",
                letterSpacing: "0.03em",
                boxShadow: isLoading
                  ? "none"
                  : "0 4px 14px rgba(112,150,209,0.35)",
              }}
              onMouseEnter={(e) => {
                if (!isLoading)
                  (e.currentTarget as HTMLButtonElement).style.background = "#5578B8";
              }}
              onMouseLeave={(e) => {
                if (!isLoading)
                  (e.currentTarget as HTMLButtonElement).style.background = "#7096D1";
              }}
            >
              {isLoading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <p
            className="mt-8 text-center text-sm"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "#7B7B91" }}
          >
            Don't have an account?{" "}
            <a
              href="#"
              className="transition-colors"
              style={{ color: "#7096D1", fontWeight: 500 }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#5578B8")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#7096D1")}
            >
              Contact your administrator
            </a>
          </p>

          <button
            onClick={() => navigate("/landing")}
            className="mt-5 text-sm flex items-center gap-1 mx-auto transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "#7B7B91" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#2C2C3A")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7B7B91")}
          >
            ← Back to home
          </button>
        </div>
      </div>

      {/* ── Right Panel ────────────────────────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:flex-1 relative overflow-hidden"
        style={{ background: "#2C2C3A" }}
      >
        {/* Background image — full opacity, clearly visible */}
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1717386255773-1e3037c81788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Industrial Manufacturing"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 1 }}
        />

        {/* China blue overlay — keeps palette, image still visible underneath */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(112,150,209,0.65) 0%, rgba(85,120,184,0.72) 100%)",
          }}
        />

        {/* Decorative circle top-right */}
        <div
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-10"
          style={{ background: "#F7F2EB" }}
        />
        {/* Decorative circle bottom-left */}
        <div
          className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10"
          style={{ background: "#F7F2EB" }}
        />

        <div className="relative z-10 flex items-center justify-center p-12 w-full">
          <div className="max-w-lg">
            {/* Tag */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 text-xs tracking-widest uppercase"
              style={{
                background: "rgba(247,242,235,0.15)",
                border: "1px solid rgba(247,242,235,0.3)",
                color: "#F7F2EB",
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#F7F2EB" }}
              />
              Live Industrial Intelligence
            </div>

            <h2
              className="text-4xl mb-4 leading-snug"
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontWeight: 400,
                color: "#F7F2EB",
              }}
            >
              Monitor. Predict.
              <br />
              Prevent.
            </h2>
            <p
              className="text-base mb-10 leading-relaxed"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "rgba(247,242,235,0.75)",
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
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(247,242,235,0.2)", border: "1px solid rgba(247,242,235,0.4)" }}
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="#F7F2EB">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      color: "rgba(247,242,235,0.9)",
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom card */}
            <div
              className="mt-12 p-5 rounded-2xl"
              style={{
                background: "rgba(247,242,235,0.12)",
                border: "1px solid rgba(247,242,235,0.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-1"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(247,242,235,0.55)" }}
              >
                Current Status
              </p>
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#7EFFA0", boxShadow: "0 0 6px #7EFFA0" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "#F7F2EB" }}
                >
                  All systems operational
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

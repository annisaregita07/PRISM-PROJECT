import { useNavigate } from "react-router";
import { Activity, TrendingUp, Shield, Zap, Bell, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";

export function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Redirect if already authenticated
  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-[var(--pure-white)]">
      {/* Top Announcement Bar */}
      <div className="bg-[var(--deep-navy)] text-[var(--white)] py-2 px-4 text-center text-sm" style={{ fontFamily: 'var(--font-body)' }}>
        <span className="text-[var(--light-gray)]">New:</span> PRISM 2.0 now includes AI-powered predictive maintenance
      </div>

      {/* Navigation */}
      <nav className="bg-[var(--pure-white)] border-b border-[var(--border-gray)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[var(--teal)] rounded flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                PRISM
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[var(--near-black)] hover:text-[var(--electric-blue)]" style={{ fontFamily: 'var(--font-body)' }}>Features</a>
              <a href="#solutions" className="text-[var(--near-black)] hover:text-[var(--electric-blue)]" style={{ fontFamily: 'var(--font-body)' }}>Solutions</a>
              <a href="#pricing" className="text-[var(--near-black)] hover:text-[var(--electric-blue)]" style={{ fontFamily: 'var(--font-body)' }}>Pricing</a>
              <button
                onClick={() => navigate('/login')}
                className="text-[var(--near-black)] hover:text-[var(--electric-blue)]"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-[var(--electric-blue)] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[var(--dark-overlay)] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1764835994645-3faa2c40f708?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Industrial Factory"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--white)' }}>
              Predictive Intelligence for Industrial Operations
            </h1>
            <p className="text-xl mb-8" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
              PRISM transforms real-time industrial data into actionable insights, preventing downtime and optimizing performance across your entire facility.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-[var(--electric-blue)] text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                View Live Demo
              </button>
              <button
                onClick={() => navigate('/login')}
                className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-lg border border-white/20 hover:bg-white/20 transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[var(--off-white)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "94.2%", label: "AI Accuracy" },
              { value: "45%", label: "Downtime Reduction" },
              { value: "$2.3M", label: "Annual Savings" },
              { value: "24/7", label: "Real-time Monitoring" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
                  {stat.value}
                </div>
                <div className="text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
              Complete Visibility, Complete Control
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
              Monitor every critical asset with AI-powered analytics and predictive insights
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Predictive Analytics",
                description: "LSTM neural networks forecast equipment failure up to 30 days in advance",
                color: "var(--electric-blue)"
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Real-time Monitoring",
                description: "Track vibration, temperature, and electrical metrics with 2-second refresh rates",
                color: "var(--samsara-purple)"
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Instant Alerts",
                description: "Multi-channel notifications via WhatsApp, email, and mobile app",
                color: "var(--teal)"
              },
              {
                icon: <Bell className="w-6 h-6" />,
                title: "Smart Decision Engine",
                description: "XGBoost classification with SHAP explainability for root cause analysis",
                color: "var(--electric-blue)"
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "OEE Optimization",
                description: "Track Overall Equipment Effectiveness across all production lines",
                color: "var(--samsara-purple)"
              },
              {
                icon: <Activity className="w-6 h-6" />,
                title: "Full Integration",
                description: "Seamless connection with SCADA, MES, ERP, and IoT systems",
                color: "var(--teal)"
              },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-[var(--border-gray)] hover:shadow-lg transition-shadow">
                <div
                  className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-white"
                  style={{ backgroundColor: feature.color }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                  {feature.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Image Showcase */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative h-80 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1738918937796-743064feefa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Control Room"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white text-lg" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                  Advanced Control Systems
                </p>
              </div>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1764114235916-74de69e6851f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Manufacturing"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white text-lg" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                  Precision Manufacturing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--dark-overlay)] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl mb-8" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
            Join leading manufacturers using PRISM to reduce downtime and maximize efficiency
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-[var(--electric-blue)] text-white px-8 py-4 rounded-lg text-lg hover:opacity-90 transition-opacity"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
          >
            Explore Live Dashboard
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--deep-navy)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[var(--teal)] rounded flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>PRISM</span>
              </div>
              <p className="text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
                Predictive Real-time Industrial Self-Managing System
              </p>
            </div>
            <div>
              <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>Product</h4>
              <ul className="space-y-2 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
                <li><a href="#" className="hover:text-[var(--teal)]">Features</a></li>
                <li><a href="#" className="hover:text-[var(--teal)]">Pricing</a></li>
                <li><a href="#" className="hover:text-[var(--teal)]">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>Company</h4>
              <ul className="space-y-2 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
                <li><a href="#" className="hover:text-[var(--teal)]">About</a></li>
                <li><a href="#" className="hover:text-[var(--teal)]">Careers</a></li>
                <li><a href="#" className="hover:text-[var(--teal)]">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>Legal</h4>
              <ul className="space-y-2 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
                <li><a href="#" className="hover:text-[var(--teal)]">Privacy</a></li>
                <li><a href="#" className="hover:text-[var(--teal)]">Terms</a></li>
                <li><a href="#" className="hover:text-[var(--teal)]">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--light-gray)' }}>
            © 2026 PRISM. All rights reserved. | Kerry Group Cikarang Plant
          </div>
        </div>
      </footer>
    </div>
  );
}

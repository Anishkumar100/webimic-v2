import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, Zap, ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import logoPath from "@assets/webimic-logo_1778192448869.png";
import heroVideo from "@assets/hero-nebula_1778192448873.mp4";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuthStore();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    login(email, password);
    setLoading(false);
    const isAdmin = email.includes("admin");
    setLocation(isAdmin ? "/admin" : "/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-40" src={heroVideo} />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background" />
        <div className="relative z-10 flex flex-col justify-end p-12">
          <div className="flex items-center gap-2 mb-6">
            <img src={logoPath} alt="Webimic" className="h-8 w-auto" />
            <span className="text-xl font-semibold text-foreground">Webimic</span>
          </div>
          <blockquote className="max-w-xs">
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              "Webimic changed how our team approaches every design project. The scan takes 30 seconds and saves us days."
            </p>
            <footer className="text-xs text-muted-foreground/70">— Priya Mehta, Lead Designer at Vercel</footer>
          </blockquote>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12 lg:max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <Link href="/">
            <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft size={12} /> Back to home
            </button>
          </Link>

          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <img src={logoPath} alt="Webimic" className="h-7 w-auto" />
            <span className="text-lg font-semibold text-foreground">Webimic</span>
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-1">Welcome back</h1>
          <p className="text-sm text-muted-foreground mb-8">Sign in to your Webimic account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                data-testid="input-email"
                className="w-full px-3 py-2.5 bg-muted/40 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary/50 transition-all"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-muted-foreground">Password</label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
              </div>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  data-testid="input-password"
                  className="w-full px-3 py-2.5 pr-10 bg-muted/40 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary/50 transition-all"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-destructive">
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit"
              data-testid="button-submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium glow-primary hover:opacity-90 disabled:opacity-50 transition-all mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Zap size={13} />
                  Sign in
                </>
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            No account?{" "}
            <Link href="/signup" className="text-primary hover:underline">Create one free</Link>
          </p>

          <div className="mt-6 p-3 bg-muted/30 rounded-lg border border-border">
            <p className="text-[10px] text-muted-foreground text-center mb-1">Quick demo access</p>
            <p className="text-[10px] text-muted-foreground text-center">
              User: <code className="text-primary">user@example.com</code> · Admin: <code className="text-primary">admin@example.com</code>
            </p>
            <p className="text-[10px] text-muted-foreground text-center">Any password works</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

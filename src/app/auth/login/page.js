"use client";

import { useState } from "react";
import Link from "next/link";
import { Crown, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { login as apiLogin } from "@/lib/api";

export default function LoginPage() {
  const { login } = useAuthStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setSubmitting(true);
    
    try {
      const result = await apiLogin({ email, password });
      
      // Update auth store with real user data
      login(result.user);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async (demoEmail) => {
    setError("");
    setSubmitting(true);
    try {
      const result = await apiLogin({ email: demoEmail, password: "demo123" });
      login(result.user);
      router.push("/dashboard");
    } catch (err) {
      setError("Demo login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-24 px-4 sm:px-6 relative max-w-md mx-auto w-full">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full bg-card border border-card-border rounded-3xl p-8 shadow-2xl box-glow">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-7 h-7 text-accent" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted text-sm">Sign in to manage your VIP reservations</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3 text-red-500 text-xs animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-wider font-bold text-muted mb-1.5 block text-left">Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground transition-all"
            />
          </div>
          <div>
            <div className="flex justify-between mb-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-muted block text-left">Password</label>
              <Link href="#" className="text-xs text-primary hover:text-primary-dark font-medium">Forgot password?</Link>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-4 py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-60 disabled:scale-100 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Verifying...
              </span>
            ) : "Sign In"}
          </button>
        </form>

        {/* Demo Login Section */}
        <div className="mt-8 pt-6 border-t border-card-border">
           <p className="text-[10px] uppercase tracking-widest font-black text-muted mb-4 text-center">Demo Accounts (Testing Mode)</p>
           <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => handleDemoLogin("silver@demo.com")}
                className="py-2 rounded-xl bg-secondary border border-card-border text-[9px] font-black uppercase hover:border-accent transition-all text-foreground"
              >
                Silver
              </button>
              <button 
                onClick={() => handleDemoLogin("gold@demo.com")}
                className="py-2 rounded-xl bg-secondary border border-card-border text-[9px] font-black uppercase hover:border-accent transition-all text-foreground"
              >
                Gold
              </button>
              <button 
                onClick={() => handleDemoLogin("black@demo.com")}
                className="py-2 rounded-xl bg-secondary border border-card-border text-[9px] font-black uppercase hover:border-accent transition-all text-foreground"
              >
                Black
              </button>
           </div>
        </div>

        <div className="mt-8 pt-6 border-t border-card-border text-center">
          <p className="text-sm text-muted">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-primary hover:text-accent font-medium transition-colors">
              Request Access
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

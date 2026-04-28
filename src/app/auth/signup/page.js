"use client";

import { useState } from "react";
import Link from "next/link";
import { Crown, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { TIERS, TIER_PRICING, TIER_ORDER } from "@/lib/constants";
import { signup } from "@/lib/api";
import TermsModal from "@/components/TermsModal";
import TermsCheckbox from "@/components/TermsCheckbox";

export default function SignupPage() {
  const { setAuth } = useAuthStore();
  const router = useRouter();
  const [form, setForm] = useState({ 
    firstName: "", 
    lastName: "", 
    email: "", 
    password: "", 
    tier: TIERS.SILVER 
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [hasOpenedTerms, setHasOpenedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [termsError, setTermsError] = useState("");

  const update = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setError("");
  };

  const handleOpenTerms = () => {
    setIsTermsModalOpen(true);
    setHasOpenedTerms(true);
  };

  const handleCheckboxChange = (val) => {
    if (!hasOpenedTerms) {
      setTermsError("Please read the Terms & Conditions before agreeing.");
      setIsTermsModalOpen(true);
      setHasOpenedTerms(true);
      return;
    }
    setTermsAccepted(val);
    if (val) setTermsError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!termsAccepted) {
      setTermsError("You must agree to the Terms of Service & Privacy Policy to continue.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const result = await signup({
        ...form,
        termsAccepted: true,
        termsVersion: "v1.0"
      });

      // Update auth store and redirect
      setAuth(result.user);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to create account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-24 px-4 sm:px-6 relative max-w-md mx-auto w-full">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full bg-card border border-card-border rounded-3xl p-8 shadow-2xl box-glow">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-7 h-7 text-accent" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Exclusive Network</h1>
          <p className="text-muted text-sm">Join to access direct booking channels with premium celebrities.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3 text-red-500 text-xs animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider font-bold text-muted mb-1.5 block">First Name</label>
              <input
                type="text"
                placeholder="John"
                required
                value={form.firstName}
                onChange={(e) => update("firstName", e.target.value)}
                className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider font-bold text-muted mb-1.5 block">Last Name</label>
              <input
                type="text"
                placeholder="Doe"
                required
                value={form.lastName}
                onChange={(e) => update("lastName", e.target.value)}
                className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground transition-all"
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-wider font-bold text-muted mb-1.5 block">Work Email</label>
            <input
              type="email"
              placeholder="john@company.com"
              required
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground transition-all"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-wider font-bold text-muted mb-1.5 block">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground transition-all"
            />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-wider font-bold text-muted mb-1.5 block">Membership Tier</label>
            <select
              value={form.tier}
              onChange={(e) => update("tier", e.target.value)}
              className="w-full bg-background border border-card-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary text-foreground appearance-none transition-all"
            >
              {TIER_ORDER.map(tier => (
                <option key={tier} value={tier}>{tier} — {TIER_PRICING[tier].formatted}</option>
              ))}
            </select>
          </div>

          <div className="py-2">
            <TermsCheckbox 
              checked={termsAccepted}
              onChange={handleCheckboxChange}
              onOpenTerms={handleOpenTerms}
              error={termsError}
            />
          </div>

          <button
            type="submit"
            disabled={submitting || (!termsAccepted && hasOpenedTerms)}
            className="w-full py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-accent to-accent-dark text-black shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale disabled:scale-100 disabled:cursor-not-allowed mt-2"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-black" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </span>
            ) : "Apply for Membership"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-card-border text-center">
          <p className="text-sm text-muted">
            Already a member?{" "}
            <Link href="/auth/login" className="text-primary hover:text-accent font-medium transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <TermsModal 
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
        onAgree={() => setTermsAccepted(true)}
      />
    </div>
  );
}

"use client";

import { useState } from "react";
import { Crown, AlertCircle, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { login as apiLogin } from "@/lib/api";

export default function AdminLoginPage() {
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
      setError("Administrator credentials required.");
      return;
    }

    setSubmitting(true);
    
    try {
      // isAdminLogin flag tells backend to check admin credentials
      const result = await apiLogin({ email, password, isAdminLogin: true });
      
      if (result.user.role !== 'admin') {
        throw new Error("Access Denied: Administrative role required.");
      }

      login(result.user);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Invalid administrator credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#0a0a0a] px-4">
      <div className="w-full max-w-md bg-[#111111] border border-white/5 rounded-3xl p-10 shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
            <ShieldCheck className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Admin Control Panel</h1>
          <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest font-bold">Authorized Personnel Only</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3 text-red-500 text-xs animate-in fade-in slide-in-from-top-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-widest font-black text-zinc-500 mb-2 block">Admin Identifier</label>
            <input
              type="email"
              placeholder="admin@luxevip.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-red-500/50 text-white transition-all font-medium"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-widest font-black text-zinc-500 mb-2 block">Security Token</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-red-500/50 text-white transition-all font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-6 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] bg-white text-black hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
          >
            {submitting ? "Authenticating..." : "Establish Secure Session"}
          </button>
        </form>
      </div>
      
      <p className="mt-8 text-[9px] text-zinc-700 uppercase tracking-[0.4em] font-black">
        LUXE-VIP Infrastructure © 2026
      </p>
    </div>
  );
}

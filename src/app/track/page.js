"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Search, MapPin, Truck, CheckCircle2, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function TrackPage() {
  const { t } = useTranslation();
  const [trackingCode, setTrackingCode] = useState("");
  const [activeTracking, setActiveTracking] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;
    setLoading(true);
    // Simulate network delay for tracking system
    setTimeout(() => {
      setLoading(false);
      setActiveTracking(true);
    }, 1200);
  };

  return (
    <div className="flex-1 py-16 px-6 lg:px-12 flex flex-col items-center min-h-screen">
      <div className="w-full max-w-4xl text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t('track.title', 'Global Dispatch Network')}</h1>
        <p className="text-muted text-lg lg:text-xl max-w-2xl mx-auto">
          {t('track.desc', 'Secure tracking for your physical merchandise, VIP packages, and charity contributions.')}
        </p>
      </div>

      <div className="w-full max-w-xl mx-auto bg-card border border-card-border p-6 rounded-3xl shadow-xl z-20 relative">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <Input 
              type="text" 
              placeholder={t('track.placeholder', 'Enter ID (e.g. LUX-8211)')}
              className="pl-12 uppercase"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
            />
          </div>
          <Button type="submit" disabled={loading} variant="primary" className="sm:w-auto w-full px-8 flex items-center justify-center gap-2">
            {loading ? <RotateCw className="w-5 h-5 animate-spin" /> : t('track.button', 'Track Dispatch')}
          </Button>
        </form>
      </div>

      <AnimatePresence>
        {activeTracking && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-3xl mt-16 bg-card border border-card-border rounded-3xl p-8 relative overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-card-border pb-6 mb-8 gap-4">
              <div>
                <span className="text-muted text-sm uppercase tracking-widest">{t('track.status', 'Status')}</span>
                <h3 className="text-2xl font-bold text-accent glow-text">{t('track.inTransit', 'In Transit')}</h3>
              </div>
              <div className="text-left md:text-right">
                <span className="text-muted text-sm uppercase tracking-widest">Tracking ID</span>
                <h3 className="text-lg font-bold font-mono">{trackingCode}</h3>
              </div>
            </div>

            {/* Timline UI */}
            <div className="relative pl-6">
              <div className="absolute left-[39px] top-4 bottom-12 w-0.5 bg-card-border" />
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: "66%" }}
                transition={{ duration: 1.5, delay: 0.2 }}
                className="absolute left-[39px] top-4 w-0.5 bg-primary" 
              />

              <div className="space-y-10 relative z-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-lg font-bold">{t('track.pending', 'Pending Protocol')}</h4>
                    <p className="text-muted text-sm mt-1">Package verified and sorting complete.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-lg font-bold">{t('track.dispatched', 'Dispatched')}</h4>
                    <p className="text-muted text-sm mt-1">Handed over to global logistics partner.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-card border-[3px] border-primary flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5 text-primary" />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-lg font-bold text-primary">{t('track.inTransit', 'In Transit')}</h4>
                    <p className="text-muted text-sm mt-1">Currently en route to destination distribution center. Estimated: 48 hours.</p>
                  </div>
                </div>

                <div className="flex gap-6 opacity-40">
                  <div className="w-12 h-12 rounded-full bg-card border-[3px] border-card-border flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-muted" />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-lg font-bold">{t('track.delivered', 'Delivered')}</h4>
                    <p className="text-muted text-sm mt-1">Awaiting arrival.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setActiveTracking(false)}
              className="mt-12 text-sm text-primary hover:text-primary-dark font-medium underline underline-offset-4"
            >
              Track another package
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

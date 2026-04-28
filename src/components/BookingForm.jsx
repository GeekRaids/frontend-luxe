"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useBookingStore } from "@/store/useBookingStore";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Calendar, MapPin, AlignLeft, Camera, Ticket, Shield, Lock, Crown } from "lucide-react";

import { bookBand } from "@/lib/api";

export default function BookingForm({ celebrity }) {
  const { step, formData, updateFormData, nextStep, prevStep, resetForm } = useBookingStore();
  const { isLoggedIn, user } = useAuthStore();
  const [submitting, setSubmitting] = useState(false);

  const handleNext = (e) => {
    e.preventDefault();
    nextStep();
  };

  const submitFinalRequest = async () => {
    // 🛡️ DEMO SAFEGUARD
    if (user?.role === "demo") {
      alert("DEMO MODE: Submission simulation successful. Real transactions are disabled for demo accounts.");
      resetForm();
      return;
    }

    setSubmitting(true);
    try {
      await bookBand({
        userId: user.id,
        bandId: celebrity.id,
        userTier: user.tier,
        experienceType: formData.experienceType,
        date: formData.date,
        notes: formData.notes
      });
      alert("Arrangement submitted to management. Check your Request Center for status updates.");
      resetForm();
      // Redirect or close modal as needed
    } catch (err) {
      alert(err.message || "Failed to process request. Please check your tier clearance.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleExperienceChange = (type) => {
    const loc = type === "virtual" ? "Virtual (Zoom/Meet)" : "";
    updateFormData({ experienceType: type, location: loc });
  };

  if (!isLoggedIn) {
     return (
       <div className="w-full max-w-xl mx-auto rounded-3xl bg-card border border-card-border p-12 text-center shadow-2xl flex flex-col items-center">
         <Crown className="w-16 h-16 text-muted mb-6" />
         <h2 className="text-2xl font-bold mb-4 text-foreground">RESTRICTED ACCESS</h2>
         <p className="text-muted mb-8 leading-relaxed font-medium">
           Reservation services are aggressively restricted to approved VIP Members to protect the exclusivity and privacy of our celebrities.
         </p>
         <Link href="/auth/signup" className="w-full">
           <Button variant="accent" className="w-full h-14 text-lg rounded-2xl shadow-lg shadow-accent/10">
             Join VIP to Access
           </Button>
         </Link>
         <Link href="/auth/login" className="block mt-6 text-sm text-accent hover:underline font-bold">
           Already a Member? Log In
         </Link>
       </div>
     );
  }

  const hasSilverOrAbove = user?.tier === 'Silver' || user?.tier === 'Gold';
  const hasGold = user?.tier === 'Gold';

  return (
    <div className="w-full max-w-xl mx-auto rounded-3xl bg-card border border-card-border p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-background via-accent to-background" />
      
      <div className="mb-8 flex items-center justify-between">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
              step >= i ? "bg-accent text-black shadow-lg shadow-accent/20" : "bg-secondary text-muted"
            }`}>
              {i}
            </div>
            {i < 4 && (
              <div className={`h-1 w-12 sm:w-24 mx-2 rounded transition-colors duration-300 flex-shrink ${
                step > i ? "bg-accent" : "bg-secondary"
              }`} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.form key="step1" onSubmit={handleNext} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground"><Ticket className="text-accent"/> Select Experience</h3>
            <div className="space-y-4">
              <button
                type="button"
                disabled={!hasSilverOrAbove}
                onClick={() => handleExperienceChange('virtual')}
                className={`w-full p-4 rounded-2xl border text-left flex items-start gap-4 transition-all relative ${!hasSilverOrAbove ? 'opacity-60 cursor-not-allowed border-card-border' : formData.experienceType === 'virtual' ? 'border-accent bg-accent/5' : 'border-card-border hover:border-accent/50'}`}
              >
                {!hasSilverOrAbove && <Lock className="absolute top-4 right-4 w-5 h-5 text-muted" />}
                <div className="p-3 bg-secondary rounded-xl shadow-inner mt-1"><Camera className={`w-6 h-6 ${hasSilverOrAbove ? 'text-accent' : 'text-muted'}`} /></div>
                <div className="flex-1">
                  <div className="font-bold flex items-center gap-2 text-foreground">Virtual Meet & Greet <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent/10 px-2 py-0.5 rounded-full">5 Min Limit</span></div>
                  <div className="text-sm text-muted mt-1 leading-relaxed font-medium">
                    {!hasSilverOrAbove ? "Available for Silver members and above." : "Strictly limited to a 5-minute 1-on-1 video call session."}
                  </div>
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => handleExperienceChange('physical')}
                className={`w-full p-4 rounded-2xl border text-left flex items-start gap-4 transition-all ${formData.experienceType === 'physical' ? 'border-accent bg-accent/5' : 'border-card-border hover:border-accent/50'}`}
              >
                <div className="p-3 bg-secondary rounded-xl shadow-inner mt-1"><MapPin className="w-6 h-6 text-accent" /></div>
                <div>
                  <div className="font-bold text-foreground">Physical Experience</div>
                  <div className="text-sm text-muted mt-1 font-medium">In-person brief meet & greet at designated global venues. Open to all tiers.</div>
                </div>
              </button>

              <button
                type="button"
                disabled={!hasGold || celebrity?.tier !== "Gold"}
                onClick={() => handleExperienceChange('backstage')}
                className={`w-full p-4 rounded-2xl border text-left flex items-start gap-4 transition-all relative ${(!hasGold || celebrity?.tier !== "Gold") ? "opacity-60 cursor-not-allowed border-card-border" : formData.experienceType === 'backstage' ? 'border-accent bg-accent/10 shadow-[0_0_15px_rgba(212,175,55,0.1)]' : 'border-card-border hover:border-accent/50'}`}
              >
                {(!hasGold || celebrity?.tier !== "Gold") && <Lock className="absolute top-4 right-4 w-5 h-5 text-muted" />}
                <div className="p-3 bg-secondary rounded-xl shadow-inner mt-1"><Shield className={`w-6 h-6 ${hasGold && celebrity?.tier === "Gold" ? "text-accent" : "text-muted"}`} /></div>
                <div className="flex-1">
                  <div className={`font-bold text-foreground ${hasGold && celebrity?.tier === "Gold" ? "text-accent" : ""}`}>VIP Backstage Access</div>
                  <div className="text-sm text-muted mt-1 leading-relaxed font-medium">
                    {(!hasGold || celebrity?.tier !== "Gold") 
                      ? "Requires Gold Tier Membership and Gold Tier Celebrity." 
                      : "Full access pre-show and green room exclusive engagements."}
                  </div>
                </div>
              </button>
            </div>
            <div className="mt-8 flex justify-end">
              <Button type="submit" disabled={!formData.experienceType} variant="accent">Next Step</Button>
            </div>
          </motion.form>
        )}

        {step === 2 && (
          <motion.form key="step2" onSubmit={handleNext} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground"><Calendar className="text-accent"/> Date & Logistics</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted mb-2 block font-bold uppercase tracking-widest text-[10px]">Preferred Date</label>
                <Input type="date" value={formData.date} onChange={(e) => updateFormData({ date: e.target.value })} required />
              </div>
              {formData.experienceType !== 'virtual' && (
                <div>
                  <label className="text-sm text-muted mb-2 block mt-4 font-bold uppercase tracking-widest text-[10px]">Location Preference</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <Input type="text" placeholder="City or Event Name" className="pl-12" value={formData.location} onChange={(e) => updateFormData({ location: e.target.value })} required />
                  </div>
                </div>
              )}
            </div>
            <div className="mt-8 flex justify-between">
              <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
              <Button type="submit" disabled={!formData.date || (!formData.location && formData.experienceType !== 'virtual')}>Next Step</Button>
            </div>
          </motion.form>
        )}

        {step === 3 && (
          <motion.form key="step3" onSubmit={handleNext} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground"><AlignLeft className="text-accent"/> Special Requests</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted mb-2 block font-bold uppercase tracking-widest text-[10px]">Tell us what would make this special</label>
                <div className="relative">
                  <AlignLeft className="absolute left-4 top-4 w-5 h-5 text-muted" />
                  <textarea 
                    className="w-full bg-background border border-card-border rounded-2xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent min-h-[140px] text-foreground resize-none shadow-inner transition-all"
                    placeholder="Specific topics for the call, or things you'd like signed..."
                    value={formData.notes}
                    onChange={(e) => updateFormData({ notes: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-between">
              <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
              <Button type="submit" variant="accent" className="shadow-lg shadow-accent/20">Review Request</Button>
            </div>
          </motion.form>
        )}

        {step === 4 && (
          <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-accent/10">
              <Ticket className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-foreground">Request Finalized!</h3>
            <p className="text-muted mb-8 leading-relaxed max-w-sm mx-auto font-medium">We will review your <span className="font-bold text-foreground">{formData.experienceType}</span> experience request for <span className="font-bold text-foreground">{celebrity?.name}</span> and verify your {user?.tier} VIP standing.</p>
            <Button 
              className="w-full bg-accent hover:bg-accent-dark text-black border-0 shadow-xl shadow-accent/20" 
              onClick={submitFinalRequest}
              disabled={submitting}
            >
              {submitting ? "Processing..." : "Submit Reservation"}
            </Button>
            <button 
              className="text-sm text-accent hover:text-accent-dark mt-6 font-bold underline underline-offset-4" 
              onClick={prevStep}
              disabled={submitting}
            >
              Make changes
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

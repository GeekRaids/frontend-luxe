"use client";

import { MessageSquare, Mail, HelpCircle, ArrowRight, Bot } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="flex-1 py-16 px-4 sm:px-6 md:px-10 relative">
      <div className="container mx-auto max-w-6xl">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary mb-6">
            <HelpCircle className="w-4 h-4" />
            <span className="text-sm font-bold tracking-widest uppercase">Concierge</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Support Center</h1>
          <p className="text-xl text-muted">Submit an inquiry to our dedicated team or review our specialized help categories for rapid resolutions.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Help Categories */}
          <div className="lg:col-span-5 flex flex-col gap-4">
             <h3 className="text-2xl font-bold mb-4">Select Help Protocol</h3>
             <button className="flex items-center justify-between p-6 bg-card border border-card-border rounded-3xl hover:border-primary transition-colors text-left group">
               <div>
                 <span className="font-bold text-lg block mb-1">Reservation Issues</span>
                 <span className="text-sm text-muted">Reschedule, cancel, or dispute experiences.</span>
               </div>
               <ArrowRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
             </button>
             <button className="flex items-center justify-between p-6 bg-card border border-card-border rounded-3xl hover:border-primary transition-colors text-left group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-2 h-full bg-accent" />
               <div>
                 <span className="font-bold text-lg block mb-1 text-accent">VIP Membership Help</span>
                 <span className="text-sm text-muted">Tier upgrades, Fan Card access, and perks.</span>
               </div>
               <ArrowRight className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
             </button>
             <button className="flex items-center justify-between p-6 bg-card border border-card-border rounded-3xl hover:border-primary transition-colors text-left group">
               <div>
                 <span className="font-bold text-lg block mb-1">Financial & Payments</span>
                 <span className="text-sm text-muted">Billing issues, charity transactions, tracking.</span>
               </div>
               <ArrowRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
             </button>
             <button className="flex items-center justify-between p-6 bg-card border border-card-border rounded-3xl hover:border-primary transition-colors text-left group">
               <div>
                 <span className="font-bold text-lg block mb-1">Technical Support</span>
                 <span className="text-sm text-muted">Camera issues, bugs, account locks.</span>
               </div>
               <ArrowRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
             </button>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-card border border-card-border rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative">
            <h3 className="text-2xl font-bold mb-8">Direct Inquiry</h3>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-bold text-muted mb-2 block uppercase tracking-widest">Full Name</label>
                      <Input type="text" placeholder="John Doe" required className="bg-background rounded-full" />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-muted mb-2 block uppercase tracking-widest">VIP Number</label>
                      <Input type="text" placeholder="Optional" className="bg-background rounded-full" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-muted mb-2 block uppercase tracking-widest">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                      <Input type="email" placeholder="john@example.com" required className="pl-12 bg-background rounded-full" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-muted mb-2 block uppercase tracking-widest">Message</label>
                    <textarea 
                      required
                      placeholder="Describe your issue in detail..."
                      className="w-full bg-background border border-card-border rounded-3xl px-6 py-4 min-h-[160px] text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none shadow-inner"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="w-full text-lg h-14 rounded-full mt-4">Submit Dispatch</Button>
                </motion.form>
              ) : (
                <motion.div 
                   key="success"
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="flex flex-col items-center justify-center py-16 text-center"
                >
                   <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                     <Mail className="w-10 h-10 text-primary" />
                   </div>
                   <h3 className="text-2xl font-bold mb-2">Inquiry Dispatched!</h3>
                   <p className="text-muted">Our dedicated concierge team will review your message immediately and respond within 2-4 hours.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Floating Live Chat Mock UI */}
        <div className="fixed bottom-6 right-6 z-50">
           <button className="w-16 h-16 rounded-full bg-accent text-black flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-105 transition-transform group">
             <MessageSquare className="w-8 h-8 group-hover:hidden" />
             <Bot className="w-8 h-8 hidden group-hover:block" />
           </button>
        </div>

      </div>
    </div>
  );
}

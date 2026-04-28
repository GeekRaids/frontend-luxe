"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TermsModal({ isOpen, onClose, onAgree }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl max-h-[80vh] bg-card border border-card-border rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-card-border">
            <h2 className="text-xl font-bold text-foreground">Terms of Service & Privacy Policy</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-muted" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-8 text-sm leading-relaxed text-muted prose prose-invert prose-onyx">
            <div className="space-y-6">
              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">1. INTRODUCTION & BINDING AGREEMENT</h3>
                <p>
                  These Terms of Service and Privacy Policy (the “Agreement”) constitute a legally binding agreement between you (“User,” “Member,” “you”) and Luxe-VIP Fanclub (“Company,” “Platform,” “we,” “us,” “our”).
                </p>
                <p>
                  By accessing, registering, subscribing, or otherwise using the Platform, you acknowledge that you have read, understood, and agree to be bound by this Agreement in its entirety, without modification or limitation. If you do not agree, you must immediately discontinue use of the Platform.
                </p>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">2. ELIGIBILITY</h3>
                <p>By using the Platform, you represent and warrant that:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>You are at least 18 years of age or have reached the age of majority in your jurisdiction</li>
                  <li>You have full legal capacity to enter into binding agreements</li>
                  <li>All information provided by you is accurate, complete, and up to date</li>
                  <li>You are using the Platform solely for lawful purposes</li>
                </ul>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">3. MEMBERSHIP & ACCESS</h3>
                <p>The Platform operates a tiered membership system, including but not limited to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Basic</li>
                  <li>Silver — $4,200/year</li>
                  <li>Gold — $7,900/year</li>
                  <li>Black — $13,800/year</li>
                </ul>
                <p>Membership grants a limited, revocable, non-exclusive, non-transferable right to access certain features and services.</p>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">4. PAYMENT TERMS (NO REFUND POLICY)</h3>
                <p className="font-bold text-accent">All payments made on the Platform are final.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>No refunds, partial refunds, credits, or exchanges will be issued under any circumstances</li>
                  <li>This includes, without limitation, dissatisfaction, non-use, denial of requests, or unmet expectations</li>
                </ul>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">5. ACCOUNT SECURITY & RESTRICTIONS</h3>
                <p>User accounts are strictly personal and may not be shared. You agree to maintain the confidentiality of your login credentials and restrict access to your account to yourself only.</p>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">6. VIP SERVICES & EXPERIENCE DISCLAIMER</h3>
                <p>All experiences are subject to availability and approval. No guarantees are made regarding participation, outcomes, or results. Access may be limited, delayed, or withdrawn at any time.</p>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">7. USER CONDUCT</h3>
                <p>Users agree to use the Platform in a lawful and respectful manner. Violation of these terms may result in immediate termination and legal action.</p>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">10. PRIVACY POLICY</h3>
                <p>The Platform collects personal information, technical data, and usage data to provide and manage services, process payments, and ensure security. User data is not sold to third parties.</p>
              </section>

              <section>
                <h3 className="text-foreground font-bold text-lg mb-3">11. LIMITATION OF LIABILITY</h3>
                <p>To the fullest extent permitted by law, the Company shall not be liable for indirect, incidental, or consequential damages. All services are provided on an “as is” and “as available” basis.</p>
              </section>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-card-border bg-black/20">
            <button
              onClick={() => {
                onAgree();
                onClose();
              }}
              className="w-full py-3 rounded-full font-bold text-sm bg-accent text-black hover:scale-[1.02] transition-transform active:scale-95"
            >
              I Agree to the Terms
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

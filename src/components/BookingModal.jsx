"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, Loader2 } from "lucide-react";

export default function BookingModal({ isOpen, onClose, status, message }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/80 backdrop-blur-md z-[300] flex items-center justify-center p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-card border border-card-border rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-xl dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
          
          <button onClick={onClose} className="absolute top-6 right-6 text-muted hover:text-foreground transition-colors p-2">
            <X className="w-5 h-5" />
          </button>

          {status === 'loading' ? (
            <div className="py-10">
              <Loader2 className="w-16 h-16 text-accent animate-spin mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-2 text-foreground">Processing...</h3>
              <p className="text-muted">Securing your VIP reservation.</p>
            </div>
          ) : (
            <div className="py-6">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Confirmed!</h3>
              <p className="text-muted mb-8 text-lg font-medium leading-snug">
                {message || "Your booking request has been sent to the celebrity's management."}
              </p>
              <button 
                onClick={onClose}
                className="w-full py-4 rounded-full font-bold text-sm bg-accent text-black shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

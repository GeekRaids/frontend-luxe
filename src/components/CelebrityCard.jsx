"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart, Crown, X, Users, ChevronDown, ChevronUp, Music, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { bookBand, bookMember } from "@/lib/api";
import BookingModal from "./BookingModal";

import { Zap, Clock } from "lucide-react";

// ── Auth gate modal ──────────────────────────────────────────────────────────
function VIPGateModal({ onClose, title = "Join VIP to Continue" }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/90 backdrop-blur-xl z-[200] flex items-center justify-center p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-card border border-card-border rounded-[3rem] p-10 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
          <button onClick={onClose} className="absolute top-8 right-8 text-muted hover:text-foreground transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Crown className="w-10 h-10 text-accent" />
          </div>
          <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-4 text-foreground">{title}</h3>
          <p className="text-muted text-sm mb-10 leading-relaxed font-medium">
            Become a part of the world's most exclusive network to access direct booking channels.
          </p>
          <div className="space-y-3">
            <Link href="/auth/signup" onClick={onClose} className="block">
              <button className="w-full py-5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] bg-accent text-black shadow-xl shadow-accent/20 hover:scale-[1.02] transition-all">
                Request Invitation
              </button>
            </Link>
            <Link href="/auth/login" onClick={onClose} className="block">
              <button className="w-full py-5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border border-card-border hover:bg-secondary text-foreground transition-all">
                Member Log In
              </button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Celebrity Card ────────────────────────────────────────────────────────────
export default function CelebrityCard({ celebrity, index = 0 }) {
  const { isLoggedIn, user, toggleFavorite, isFavorite } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [bookingStatus, setBookingStatus] = useState(null); 
  const [bookingMessage, setBookingMessage] = useState("");

  useEffect(() => { setMounted(true); }, []);

  const isGold = celebrity.tier === "Gold";
  const liked = mounted && isFavorite(celebrity.id);
  const isBand = celebrity.isBand && celebrity.members;

  const handleHeart = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!isLoggedIn) { setShowGate(true); return; }
    toggleFavorite(celebrity.id);
  };

  const onBookBand = async (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!isLoggedIn) { setShowGate(true); return; }
    setBookingStatus('loading');
    try {
      await bookBand({ userId: user.id, bandId: celebrity.id });
      setBookingMessage(`Full band booking for ${celebrity.name} is now pending approval.`);
      setBookingStatus('success');
    } catch (err) { setBookingStatus(null); }
  };

  const onBookMember = async (e, member) => {
    e.preventDefault(); e.stopPropagation();
    if (!isLoggedIn) { setShowGate(true); return; }
    
    // 🛡️ DEMO SAFEGUARD
    if (user?.role === "demo") {
      alert("DEMO MODE: Member booking simulation successful. Real requests are disabled for demo accounts.");
      return;
    }

    setBookingStatus('loading');
    try {
      await bookMember({ userId: user.id, bandId: celebrity.id, memberId: member.id });
      setBookingMessage(`Booking request for ${member.name} (${celebrity.name}) is now pending.`);
      setBookingStatus('success');
    } catch (err) { setBookingStatus(null); }
  };

  return (
    <>
      {showGate && <VIPGateModal onClose={() => setShowGate(false)} />}
      <BookingModal 
        isOpen={!!bookingStatus} 
        onClose={() => setBookingStatus(null)} 
        status={bookingStatus}
        message={bookingMessage}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative flex flex-col rounded-[2.5rem] bg-card border overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] ${
          isGold ? "border-accent/30" : "border-card-border"
        }`}
      >
        {/* Actions Overlay */}
        <div className="absolute right-6 top-6 z-30 flex flex-col gap-3">
          <motion.button
            onClick={handleHeart}
            whileTap={{ scale: 0.8 }}
            className="p-4 rounded-full bg-background/40 backdrop-blur-xl hover:bg-background/60 transition-colors border border-card-border"
          >
            <Heart className={`w-5 h-5 ${liked ? "fill-red-500 text-red-500" : "text-foreground"}`} />
          </motion.button>
        </div>

        {isGold && (
          <div className="absolute left-6 top-6 z-20 px-4 py-2 glass-morphism text-accent text-[9px] font-black uppercase tracking-[0.3em] rounded-full flex items-center gap-2 shadow-2xl">
            <Crown className="w-3 h-3" /> Gold Tier
          </div>
        )}

        <div className="relative w-full aspect-[3/4] overflow-hidden">
          <Image
            src={celebrity.image}
            alt={celebrity.name}
            fill
            className="object-cover transition-transform duration-[2s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-80" />
        </div>

        <div className="p-10 relative z-10 -mt-32 bg-gradient-to-t from-card via-card to-transparent">
          <div className="flex justify-between items-start mb-6">
            <div className="max-w-[70%]">
              <p className="text-accent text-[9px] font-black uppercase tracking-[0.4em] mb-2">{celebrity.category}</p>
              <h3 className="text-3xl font-black italic tracking-tighter uppercase leading-none text-foreground">{celebrity.name}</h3>
            </div>
            <div className="flex flex-col items-end">
               <div className="flex items-center gap-1.5 mb-1">
                 <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                 <span className="text-sm font-black italic text-foreground">{celebrity.rating}</span>
               </div>
               <p className="text-[9px] font-bold text-muted uppercase tracking-widest">{celebrity.reviews} Reviews</p>
            </div>
          </div>

          <p className="text-sm text-muted leading-relaxed mb-6 line-clamp-2 font-medium opacity-70 group-hover:opacity-100 transition-opacity">
            {celebrity.description}
          </p>

          {/* Smart Matching & Scarcity */}
          <div className="flex flex-wrap gap-2 mb-8">
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-widest ${
              celebrity.matchProbability === 'High' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
              celebrity.matchProbability === 'Low' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 
              'bg-blue-500/10 text-blue-500 border-blue-500/20'
            }`}>
              <Zap className="w-3 h-3" /> {celebrity.matchProbability} Match
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary border border-card-border text-[9px] font-black uppercase tracking-widest text-muted">
              <Clock className="w-3 h-3" /> {celebrity.schedulingWindow || 'Varies'} Window
            </div>
          </div>

          <div className="space-y-4">
             <button 
               onClick={onBookBand}
               className="group/btn w-full py-5 rounded-2xl bg-foreground text-background font-black text-[10px] uppercase tracking-[0.2em] hover:bg-accent hover:text-black transition-all flex items-center justify-center gap-2 shadow-lg"
             >
               {isBand ? "Book Full Roster" : "Request Reserve"}
               <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
             </button>

             {isBand && (
               <button 
                 onClick={(e) => { e.preventDefault(); setIsExpanded(!isExpanded); }}
                 className="w-full py-5 rounded-2xl bg-secondary border border-card-border text-foreground font-black text-[10px] uppercase tracking-[0.2em] hover:bg-background transition-all flex items-center justify-center gap-2"
               >
                 {isExpanded ? "Minimize Roster" : "View Individual Members"}
                 {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
               </button>
             )}
          </div>
        </div>

        {/* Expandable Member List */}
        <AnimatePresence>
          {isExpanded && isBand && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-secondary/50 border-t border-card-border overflow-hidden"
            >
              <div className="p-10 space-y-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Music className="w-5 h-5 text-accent" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Member Profiles</h4>
                  </div>
                  <span className="text-[9px] font-bold text-muted uppercase">{celebrity.members.length} Icons</span>
                </div>
                
                <div className="grid gap-4">
                  {celebrity.members.map((member) => (
                    <div 
                      key={member.id} 
                      className="flex items-center justify-between p-5 rounded-[1.5rem] bg-card border border-card-border hover:border-accent/40 transition-all group/member"
                    >
                      <div>
                        <p className="font-black italic text-sm uppercase tracking-tight text-foreground">{member.name}</p>
                        <p className="text-[9px] text-muted font-black uppercase tracking-[0.2em]">{member.role}</p>
                      </div>
                      <button 
                        onClick={(e) => onBookMember(e, member)}
                        className="px-6 py-2.5 rounded-full bg-accent/10 text-accent text-[9px] font-black uppercase tracking-widest hover:bg-accent hover:text-black transition-all"
                      >
                        Reserve
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, Star, Shield, Gem, Crown, Ship, Play, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import CelebrityCard from "@/components/CelebrityCard";
import { fetchCelebrities } from "@/lib/api";
import NewsSlideshow from "@/components/NewsSlideshow";

import { TIERS, TIER_DETAILS, TIER_PRICING } from "@/lib/constants";
import { getTierActions } from "@/lib/tierUtils";
import { useAuthStore } from "@/store/useAuthStore";

export default function Home() {
  const { t } = useTranslation();
  const { user, isLoggedIn } = useAuthStore();
  const [trendingCelebrities, setTrendingCelebrities] = useState([]);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    async function loadTrending() {
      try {
        const data = await fetchCelebrities({ trending: "true" });
        setTrendingCelebrities(data.slice(0, 4));
      } catch (error) {
        console.error("Error loading trending celebrities:", error);
      }
    }
    loadTrending();
  }, []);

  const packages = [
    { name: TIERS.SILVER, icon: Gem, color: "text-gray-300", ...TIER_DETAILS[TIERS.SILVER], price: TIER_PRICING[TIERS.SILVER].formatted },
    { name: TIERS.GOLD, icon: Crown, color: "text-accent", featured: true, ...TIER_DETAILS[TIERS.GOLD], price: TIER_PRICING[TIERS.GOLD].formatted },
    { name: TIERS.BLACK, icon: Shield, color: "text-primary", ...TIER_DETAILS[TIERS.BLACK], price: TIER_PRICING[TIERS.BLACK].formatted }
  ];

  return (
    <div ref={containerRef} className="flex flex-col min-h-screen bg-background">
      {/* Cinematic Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center scale-110 grayscale-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
        </motion.div>
        
        <div className="container relative z-10 px-6 mx-auto overflow-visible">
          <motion.div
            style={{ opacity }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl mx-auto text-center overflow-visible"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-card-border bg-card/5 backdrop-blur-md text-accent mb-10"
            >
              <Crown className="w-4 h-4" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase">The World's Most Exclusive Fanclub</span>
            </motion.div>
            
            <div className="hero-title-container">
              <h1 className="hero-title text-5xl md:text-8xl lg:text-9xl font-black uppercase italic">
                Luxe-VIP <br />
                <span className="text-gold-gradient tracking-tighter">Fanclub</span>
              </h1>
            </div>

            <p className="text-lg md:text-2xl text-muted mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
              Transcend the barrier between fan and icon. Secure private reserves with the global elite.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/auth/signup" className="w-full sm:w-auto">
                <button className="group relative w-full sm:w-auto px-12 py-5 bg-foreground text-background font-black text-xs uppercase tracking-[0.2em] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                  <span className="relative z-10 flex items-center gap-2">Request Invite <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
              </Link>
              <Link href="/celebrities" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-12 py-5 glass-morphism text-foreground font-black text-xs uppercase tracking-[0.2em] rounded-full hover:bg-foreground/10 transition-all">
                  Browse Roster
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Scroll to explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Elite Tiers Section */}
      <section className="py-32 relative bg-secondary">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase italic tracking-tighter text-foreground">Ascend the Ranks</h2>
            <div className="w-20 h-1 bg-accent mb-6" />
            <p className="text-muted text-lg max-w-xl">Curated membership levels designed for the world's most discerning enthusiasts.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => {
              const action = getTierActions(user?.tier, pkg.name);
              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative p-12 rounded-[3rem] border transition-all duration-500 hover:-translate-y-4 ${
                    pkg.featured 
                      ? 'bg-card border-accent/40 shadow-[0_0_50px_rgba(212,175,55,0.1)]' 
                      : 'bg-card/50 border-card-border hover:border-accent/20'
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-black text-[9px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl">
                      Elite Standard
                    </div>
                  )}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-10 ${pkg.featured ? 'bg-accent/10' : 'bg-secondary'}`}>
                    <pkg.icon className={`w-8 h-8 ${pkg.color}`} />
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-3xl font-black uppercase italic tracking-tight text-foreground">{pkg.name}</h3>
                    <span className="text-accent font-black text-sm">{pkg.price}</span>
                  </div>
                  <p className="text-muted text-sm leading-relaxed mb-10 h-12">{pkg.desc}</p>
                  
                  <ul className="space-y-4 mb-12">
                    {pkg.perks.map((perk, j) => (
                      <li key={j} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-foreground/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  <Link href={isLoggedIn ? "/dashboard" : "/auth/signup"} className="block w-full">
                    <button 
                      disabled={action.type === 'current'}
                      className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
                        action.type === 'current'
                          ? 'bg-secondary text-muted cursor-default border border-card-border'
                          : pkg.featured 
                            ? 'bg-accent text-black hover:bg-foreground hover:text-background shadow-xl shadow-accent/20' 
                            : 'border border-card-border text-foreground hover:bg-secondary'
                      }`}
                    >
                      {action.label}
                    </button>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
        </section>

        <NewsSlideshow />

        {/* Featured Icons Grid */}

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute -right-64 top-0 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Current Roster</span>
              <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter leading-none text-foreground">Global <br />Reserves</h2>
            </div>
            <Link href="/celebrities" className="group flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] border-b-2 border-accent pb-2 hover:text-accent transition-colors text-foreground">
              View All Icons <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {trendingCelebrities.map((celeb, i) => (
              <CelebrityCard key={celeb.id} celebrity={celeb} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer Decoration */}
      <footer className="py-20 border-t border-card-border bg-secondary text-center">
        <div className="container mx-auto px-6">
          <Crown className="w-8 h-8 text-accent/20 mx-auto mb-8" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-muted/40">LUXE-VIP FANCLUB © 2026</p>
        </div>
      </footer>
    </div>
  );
}

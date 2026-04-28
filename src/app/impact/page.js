"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Package, Truck, CheckCircle2, ChevronRight, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const causes = [
  { id: 1, title: "Displaced Families Relief", target: "$500,000", raised: "$320,500", percent: 64, image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=600&auto=format&fit=crop" },
  { id: 2, title: "Children's Education Fund", target: "$250,000", raised: "$210,000", percent: 84, image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop" }
];

export default function ImpactPage() {
  const [activeTab, setActiveTab] = useState("donate"); // donate, track

  return (
    <div className="flex-1 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary mb-6">
            <Heart className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium tracking-widest uppercase">Global Impact</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Make a Difference</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            A portion of all VIP memberships goes towards providing immediate relief and education to global communities in need.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-12">
          <div className="bg-card border border-card-border p-1 rounded-2xl flex relative overflow-hidden z-10 w-full max-w-sm">
            <button 
              className={`flex-1 py-3 text-sm font-bold tracking-widest uppercase rounded-xl transition-all z-20 ${activeTab === 'donate' ? 'text-white' : 'text-muted'}`}
              onClick={() => setActiveTab("donate")}
            >
              Donate
            </button>
            <button 
              className={`flex-1 py-3 text-sm font-bold tracking-widest uppercase rounded-xl transition-all z-20 ${activeTab === 'track' ? 'text-white' : 'text-muted'}`}
              onClick={() => setActiveTab("track")}
            >
              Track Goods
            </button>
            <motion.div 
               className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-xl z-10"
               animate={{ left: activeTab === 'donate' ? '4px' : 'calc(50% + 0px)' }}
               transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === "donate" && (
            <motion.div 
              key="donate" 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {causes.map((cause) => (
                <div key={cause.id} className="bg-card border border-card-border rounded-[2rem] overflow-hidden shadow-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-shadow">
                  <div className="h-64 relative overflow-hidden">
                    <img src={cause.image} alt={cause.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-8 -mt-16 z-20 relative">
                    <h3 className="text-2xl font-bold mb-6">{cause.title}</h3>
                    
                    <div className="mb-2 flex justify-between text-sm font-bold">
                      <span className="text-primary">{cause.percent}% Funded</span>
                      <span className="text-muted">{cause.raised} / {cause.target}</span>
                    </div>
                    <div className="w-full h-3 bg-background rounded-full overflow-hidden mb-8 border border-card-border">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${cause.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-primary"
                      />
                    </div>

                    <Button className="w-full rounded-2xl h-14 text-lg">
                      Contribute
                    </Button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "track" && (
            <motion.div 
              key="track"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-card border border-card-border rounded-[2rem] p-8 md:p-12 shadow-xl relative overflow-hidden">
                <Globe2 className="absolute -right-20 -bottom-20 w-96 h-96 text-primary/5 pointer-events-none" />
                
                <h3 className="text-2xl font-bold mb-2">Shipment ID: LUX-DRC-8211</h3>
                <p className="text-muted mb-12">Emergency aid to displaced families</p>

                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute left-[28px] top-0 bottom-12 w-0.5 bg-card-border" />
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: "66%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute left-[28px] top-0 w-0.5 bg-primary z-0" 
                  />

                  {/* Steps */}
                  <div className="space-y-12 relative z-10">
                    <div className="flex gap-6">
                      <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">Funds Allocated</h4>
                        <p className="text-muted text-sm mt-1">April 12, 2026 - $15,000 withdrawn for supplies.</p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                        <Package className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">Goods Packed</h4>
                        <p className="text-muted text-sm mt-1">April 14, 2026 - Medical kits and water packed in facility.</p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="w-14 h-14 rounded-full bg-card border-2 border-primary flex items-center justify-center shrink-0">
                        <Truck className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-primary">In Transit</h4>
                        <p className="text-muted text-sm mt-1">En route to distribution center. ETA: 2 days.</p>
                      </div>
                    </div>

                    <div className="flex gap-6 opacity-40">
                      <div className="w-14 h-14 rounded-full bg-card border-2 border-card-border flex items-center justify-center shrink-0">
                        <Globe2 className="w-6 h-6 text-muted" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">Delivered</h4>
                        <p className="text-muted text-sm mt-1">Pending arrival.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

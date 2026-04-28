"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star, Shield, TrendingUp, Users, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const INITIAL_ACTIVITIES = [
  { id: 1, type: 'UPGRADE', user: 'VIP_99', detail: 'Ascended to Black Tier', icon: Shield, color: 'text-accent' },
  { id: 2, type: 'REQUEST', user: 'Member_42', detail: 'Reserved Metallica (Private)', icon: Star, color: 'text-blue-400' },
  { id: 3, type: 'SYSTEM', user: 'AUTO', detail: 'Roster Availability Reset', icon: Zap, color: 'text-yellow-500' },
  { id: 4, type: 'JOIN', user: 'Luxe_User', detail: 'Joined Silver Network', icon: Users, color: 'text-slate-400' },
];

const NEW_MOCK_DATA = [
  { type: 'UPGRADE', user: 'Elite_Icon', detail: 'Ascended to Gold Tier', icon: TrendingUp, color: 'text-accent' },
  { id: 5, type: 'REQUEST', user: 'VIP_Collector', detail: 'Zendaya Virtual Session Booked', icon: Star, color: 'text-blue-400' },
  { id: 6, type: 'JOIN', user: 'Global_Fan', detail: 'Applied for Black Access', icon: Shield, color: 'text-accent' },
];

export default function LiveActivityFeed({ limit = 4, showHeader = true }) {
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomNew = NEW_MOCK_DATA[Math.floor(Math.random() * NEW_MOCK_DATA.length)];
      const freshItem = {
        ...randomNew,
        id: Date.now(),
        time: 'Just now'
      };
      setActivities(prev => [freshItem, ...prev.slice(0, limit - 1)]);
    }, 8000);
    return () => clearInterval(interval);
  }, [limit]);

  return (
    <div className="space-y-6">
      {showHeader && (
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            Live Network Intelligence
          </h3>
          <span className="text-[9px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-2 py-0.5 rounded-full">Encrypted</span>
        </div>
      )}

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {activities.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              layout
              className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50 border border-card-border/50 group hover:border-accent/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl bg-background border border-card-border ${item.color}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                     <span className="text-xs font-black uppercase tracking-tight text-foreground">{item.user}</span>
                     <span className="text-[9px] font-bold text-muted-foreground uppercase">{item.type}</span>
                  </div>
                  <p className="text-[11px] font-medium text-muted mt-0.5">{item.detail}</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-muted/40 uppercase tabular-nums">Active</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

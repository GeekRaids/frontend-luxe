"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Crown, Shield, Gem, User, Star, ArrowUpCircle, 
  History, Bell, Settings, LogOut, ChevronRight,
  ExternalLink, CheckCircle2, Clock, XCircle
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { TIERS, TIER_ORDER, TIER_PRICING, TIER_DETAILS } from "@/lib/constants";
import { getUserTier, getTierLevel, getUpgradePath, getAllowedActions } from "@/lib/tierUtils";
import { fetchUserBookings } from "@/lib/api";

import LiveActivityFeed from "@/components/LiveActivityFeed";

export default function DashboardPage() {
  const { user, isLoggedIn, logout } = useAuthStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentTier = getUserTier(user);
  const tierLevel = getTierLevel(currentTier);
  const nextTier = getUpgradePath(currentTier);
  const allowedActions = getAllowedActions(currentTier);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/auth/login");
      return;
    }

    async function loadData() {
      try {
        const data = await fetchUserBookings(user.id);
        setBookings(data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [isLoggedIn, user?.id, router]);

  if (!isLoggedIn) return null;

  const tierColors = {
    [TIERS.BASIC]: "from-slate-400 to-slate-600",
    [TIERS.SILVER]: "from-blue-300 to-slate-400",
    [TIERS.GOLD]: "from-accent to-accent-dark",
    [TIERS.BLACK]: "from-onyx to-black",
  };

  const tierIcons = {
    [TIERS.BASIC]: User,
    [TIERS.SILVER]: Gem,
    [TIERS.GOLD]: Crown,
    [TIERS.BLACK]: Shield,
  };

  const TierIcon = tierIcons[currentTier] || Star;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar - Profile & Navigation */}
        <aside className="lg:col-span-3 space-y-6">
          <div className={`relative p-6 rounded-3xl bg-card border border-card-border overflow-hidden group`}>
            {/* Dynamic Glow Based on Tier */}
            <div className={`absolute -inset-0.5 bg-gradient-to-br ${tierColors[currentTier]} opacity-20 blur-xl group-hover:opacity-30 transition-opacity`} />
            
            <div className="relative z-10 text-center">
              <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${tierColors[currentTier]} flex items-center justify-center p-1 mb-4 shadow-xl shadow-black/20`}>
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                   <span className="text-2xl font-black text-foreground">{user?.initials || "VP"}</span>
                </div>
              </div>
              <h2 className="text-xl font-black text-foreground mb-1 italic uppercase tracking-tight">{user?.name}</h2>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-black uppercase tracking-widest text-accent mb-4">
                 <CheckCircle2 className="w-3 h-3" /> Verified Luxe Member
              </div>
              
              <div className={`py-2 px-4 rounded-2xl bg-gradient-to-r ${tierColors[currentTier]} text-white text-xs font-black uppercase tracking-[0.2em] shadow-lg`}>
                {currentTier} Tier
              </div>
            </div>
          </div>

          <nav className="bg-card border border-card-border rounded-3xl p-2 space-y-1">
            {[
              { id: "overview", label: "Control Room", icon: Star },
              { id: "requests", label: "Request Center", icon: History },
              { id: "billing", label: "Billing & Vault", icon: Shield },
              { id: "settings", label: "Preferences", icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                  activeTab === item.id 
                    ? "bg-accent text-black shadow-lg" 
                    : "text-muted hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-500/10 transition-all mt-4"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Membership Status & Progression */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card border border-card-border rounded-3xl p-8 relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-sm font-black uppercase tracking-widest text-muted mb-6">Membership Overview</h3>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl font-black italic tracking-tighter text-foreground uppercase">{currentTier} Status</span>
                        <TierIcon className={`w-10 h-10 ${currentTier === TIERS.GOLD ? 'text-accent' : 'text-foreground/20'}`} />
                      </div>
                      <p className="text-muted text-sm leading-relaxed mb-8">
                        Active since {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. 
                        Renewal scheduled for April 2027.
                      </p>
                      <div className="flex gap-3">
                         <button className="flex-1 py-3 px-6 rounded-xl bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-card-border hover:border-accent/40 transition-all">
                           Manage Plan
                         </button>
                         <button className="flex-1 py-3 px-6 rounded-xl bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-card-border hover:border-accent/40 transition-all">
                           View Perks
                         </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary/50 border border-accent/20 rounded-3xl p-8 relative overflow-hidden">
                    {nextTier ? (
                      <>
                        <h3 className="text-sm font-black uppercase tracking-widest text-accent mb-6">Upgrade Recommendation</h3>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-3xl font-black italic tracking-tighter text-foreground uppercase">Path to {nextTier}</span>
                          <ArrowUpCircle className="w-8 h-8 text-accent animate-pulse" />
                        </div>
                        <p className="text-muted text-sm leading-relaxed mb-8">
                          Unlock {TIER_DETAILS[nextTier].perks[0]} and {TIER_DETAILS[nextTier].perks[1]} by ascending to the next tier of exclusivity.
                        </p>
                        <button className="w-full py-4 px-6 rounded-2xl bg-accent text-black text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all">
                          Ascend to {nextTier} — {TIER_PRICING[nextTier].formatted}
                        </button>
                      </>
                    ) : (
                      <>
                        <h3 className="text-sm font-black uppercase tracking-widest text-accent mb-6">Elite Status Active</h3>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-3xl font-black italic tracking-tighter text-foreground uppercase">Black Concierge</span>
                          <Shield className="w-8 h-8 text-accent" />
                        </div>
                        <p className="text-muted text-sm leading-relaxed mb-8">
                          You have reached the pinnacle of Luxe-VIP access. Your personal dedicated concierge is available 24/7.
                        </p>
                        <button className="w-full py-4 px-6 rounded-2xl bg-accent text-black text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all">
                          Contact Black Desk
                        </button>
                      </>
                    )}
                  </div>
                </section>

                {/* Live Activity Feed */}
                <section className="bg-card border border-card-border rounded-3xl p-8">
                  <LiveActivityFeed limit={4} />
                </section>

                {/* Active Requests */}
                <section>
                   <div className="flex items-center justify-between mb-6">
                     <h3 className="text-xl font-black italic uppercase tracking-tight text-foreground">Pending Arrangements</h3>
                     <button onClick={() => setActiveTab("requests")} className="text-accent text-[10px] font-black uppercase tracking-widest flex items-center gap-1 hover:underline">
                        View Archive <ChevronRight className="w-3 h-3" />
                     </button>
                   </div>
                   
                   {loading ? (
                     <div className="bg-card border border-card-border rounded-3xl p-12 text-center">
                        <Clock className="w-8 h-8 text-muted animate-spin mx-auto mb-4" />
                        <p className="text-muted font-bold text-sm uppercase tracking-widest">Synchronizing Vault...</p>
                     </div>
                   ) : bookings.length > 0 ? (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bookings.slice(0, 4).map((booking) => (
                          <div key={booking.id} className="bg-card border border-card-border rounded-2xl p-5 flex items-center justify-between group hover:border-accent/40 transition-all">
                             <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center overflow-hidden">
                                   {/* Placeholder image logic or fallback */}
                                   <Star className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                   <p className="text-sm font-black uppercase tracking-tight text-foreground">{booking.celebrityName || "Private Experience"}</p>
                                   <div className="flex items-center gap-2">
                                      <span className={`w-1.5 h-1.5 rounded-full ${
                                        booking.status === 'Approved' ? 'bg-green-500' : 
                                        booking.status === 'Declined' ? 'bg-red-500' : 'bg-accent'
                                      }`} />
                                      <span className="text-[10px] font-black uppercase tracking-widest text-muted">{booking.status}</span>
                                   </div>
                                </div>
                             </div>
                             <button className="p-2 rounded-lg bg-secondary text-muted group-hover:text-accent transition-colors">
                                <ExternalLink className="w-4 h-4" />
                             </button>
                          </div>
                        ))}
                     </div>
                   ) : (
                     <div className="bg-card border border-card-border rounded-3xl p-12 text-center">
                        <p className="text-muted text-sm font-medium mb-6">No active interaction requests found in your clearance level.</p>
                        <button onClick={() => router.push('/celebrities')} className="py-3 px-8 rounded-full bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-card-border hover:bg-accent hover:text-black transition-all">
                          Initiate Request
                        </button>
                     </div>
                   )}
                </section>
              </motion.div>
            )}

            {activeTab === "requests" && (
               <motion.div
                 key="requests"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="bg-card border border-card-border rounded-3xl p-8"
               >
                 <h2 className="text-2xl font-black italic uppercase tracking-tighter text-foreground mb-8">Request History</h2>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-card-border text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                          <th className="pb-4">Experience</th>
                          <th className="pb-4">Status</th>
                          <th className="pb-4">Date</th>
                          <th className="pb-4">Management Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-card-border/50">
                        {bookings.length > 0 ? bookings.map((b) => (
                          <tr key={b.id} className="group">
                             <td className="py-6 pr-4">
                               <p className="text-sm font-black text-foreground uppercase">{b.celebrityName}</p>
                               <p className="text-[10px] text-muted uppercase tracking-widest">{b.experienceType || 'Standard Arrangement'}</p>
                             </td>
                             <td className="py-6 pr-4">
                                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                  b.status === 'Approved' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                                  b.status === 'Declined' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                                  'bg-accent/10 text-accent border border-accent/20'
                                }`}>
                                   {b.status}
                                </span>
                             </td>
                             <td className="py-6 pr-4 text-xs font-bold text-muted uppercase">
                                {new Date(b.date || b.createdAt || Date.now()).toLocaleDateString()}
                             </td>
                             <td className="py-6 text-xs text-muted/60 font-medium">
                                {b.status === 'Declined' ? "Celebrity Discretion applied. Alternative icons suggested." : "Awaiting management review."}
                             </td>
                          </tr>
                        )) : (
                          <tr>
                            <td colSpan="4" className="py-12 text-center text-muted font-bold uppercase tracking-widest">
                               Vault Empty
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                 </div>
               </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

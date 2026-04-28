"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Crown, History, Shield, 
  Settings, LogOut, Search, Bell, 
  CheckCircle2, XCircle, AlertTriangle, Clock,
  MoreVertical, Filter, Download, ArrowUpRight
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { TIERS } from "@/lib/constants";

// ── ADMIN API HELPER ─────────────────────────────────────────────────────────

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

const fetchAdmin = async (endpoint, options = {}) => {
  const res = await fetch(`${API_URL}/admin${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      'Content-Type': 'application/json',
      'X-Admin-Role': 'admin' // In prod, this would be a JWT
    }
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Administrative request failed');
  }
  return res.json();
};

// ── COMPONENTS ───────────────────────────────────────────────────────────────

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-zinc-900 border border-white/5 p-6 rounded-3xl">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-xl bg-zinc-800 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Active</span>
    </div>
    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
    <p className="text-2xl font-black text-white">{value}</p>
  </div>
);

// ── MAIN DASHBOARD PAGE ──────────────────────────────────────────────────────

export default function AdminDashboard() {
  const { user, isLoggedIn, logout } = useAuthStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [u, b, l] = await Promise.all([
        fetchAdmin('/users'),
        fetchAdmin('/bookings'),
        fetchAdmin('/logs')
      ]);
      setUsers(u);
      setBookings(b);
      setLogs(l);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn || user?.role !== 'admin') {
      router.push("/admin/login");
      return;
    }
    loadData();
  }, [isLoggedIn, user, router, loadData]);

  const handleUpdateTier = async (userId, newTier) => {
    try {
      await fetchAdmin('/users/tier', {
        method: 'POST',
        body: JSON.stringify({ userId, newTier, adminId: user.id })
      });
      loadData();
    } catch (err) { alert(err.message); }
  };

  const handleBookingStatus = async (bookingId, status) => {
    try {
      await fetchAdmin('/bookings/status', {
        method: 'POST',
        body: JSON.stringify({ bookingId, status, adminId: user.id })
      });
      loadData();
    } catch (err) { alert(err.message); }
  };

  if (!isLoggedIn || user?.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 flex flex-col p-6 gap-8 bg-[#050505]">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
            <Shield className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-white font-black text-sm uppercase tracking-tighter italic">Luxe Admin</h1>
            <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Management Suite</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {[
            { id: "users", label: "Users", icon: Users },
            { id: "requests", label: "Celebrity Requests", icon: History },
            { id: "membership", label: "Tiers & Pricing", icon: Crown },
            { id: "logs", label: "System Logs", icon: Clock },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === item.id 
                  ? "bg-white text-black" 
                  : "text-zinc-500 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-black text-white">SA</div>
            <div>
              <p className="text-white text-[10px] font-black uppercase">{user?.name}</p>
              <p className="text-[9px] text-red-500 font-bold uppercase tracking-widest">Root Access</p>
            </div>
          </div>
          <button onClick={() => { logout(); router.push('/admin/login'); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black uppercase text-red-500 hover:bg-red-500/10 transition-all">
            <LogOut className="w-4 h-4" /> Terminate Session
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-12">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-2">
              {activeTab === 'users' && "User Directory"}
              {activeTab === 'requests' && "Interaction Queue"}
              {activeTab === 'membership' && "Access Control"}
              {activeTab === 'logs' && "Infrastructure Audit"}
              {activeTab === 'settings' && "Global Parameters"}
            </h2>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
              Last synchronized: {new Date().toLocaleTimeString()}
            </p>
          </div>

          <div className="flex items-center gap-4">
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Query system..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-zinc-900 border border-white/5 rounded-2xl pl-12 pr-6 py-3 text-xs text-white focus:outline-none focus:border-white/20 w-64"
                />
             </div>
             <button onClick={loadData} className="p-3 bg-zinc-900 border border-white/5 rounded-2xl text-white hover:bg-zinc-800">
                <Bell className="w-5 h-5" />
             </button>
          </div>
        </header>

        {/* Overview Stats */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard label="Total Members" value={users.length} icon={Users} color="text-blue-500" />
          <StatCard label="Pending Requests" value={bookings.filter(b => b.status === 'Pending').length} icon={History} color="text-yellow-500" />
          <StatCard label="Revenue (MTD)" value="$42,900" icon={Crown} color="text-accent" />
          <StatCard label="System Integrity" value="99.9%" icon={Shield} color="text-green-500" />
        </section>

        {/* Tab Content */}
        <div className="bg-zinc-900/50 border border-white/5 rounded-[2.5rem] overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'users' && (
              <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 border-b border-white/5">
                      <th className="pb-4">Member</th>
                      <th className="pb-4">Tier</th>
                      <th className="pb-4">Email</th>
                      <th className="pb-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.filter(u => u.email.toLowerCase().includes(search.toLowerCase()) || u.name.toLowerCase().includes(search.toLowerCase())).map(u => (
                      <tr key={u.id} className="group hover:bg-white/2 space-x-4">
                        <td className="py-6 font-bold text-white text-sm uppercase italic">{u.name}</td>
                        <td className="py-6">
                           <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                             u.tier === 'Black' ? 'bg-zinc-100 text-black' : 
                             u.tier === 'Gold' ? 'bg-accent/10 text-accent border border-accent/20' : 
                             u.tier === 'Silver' ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-900 text-zinc-500'
                           }`}>
                             {u.tier}
                           </span>
                        </td>
                        <td className="py-6 text-zinc-500 text-xs font-medium">{u.email}</td>
                        <td className="py-6">
                           <div className="flex items-center gap-2">
                             <select 
                               onChange={(e) => handleUpdateTier(u.id, e.target.value)}
                               className="bg-black border border-white/5 rounded-xl px-3 py-1.5 text-[9px] font-black text-zinc-400 uppercase tracking-widest focus:outline-none"
                             >
                                <option>Update Tier</option>
                                <option value="Basic">Basic</option>
                                <option value="Silver">Silver</option>
                                <option value="Gold">Gold</option>
                                <option value="Black">Black</option>
                             </select>
                             <button className="p-2 text-zinc-500 hover:text-red-500">
                                <XCircle className="w-4 h-4" />
                             </button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}

            {activeTab === 'requests' && (
              <motion.div key="requests" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 border-b border-white/5">
                      <th className="pb-4">Arrangement</th>
                      <th className="pb-4">Celebrity</th>
                      <th className="pb-4">Status</th>
                      <th className="pb-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {bookings.map(b => (
                      <tr key={b.id} className="group hover:bg-white/2">
                        <td className="py-6">
                           <p className="text-white text-sm font-black uppercase italic">{b.experienceType || "VIP Access"}</p>
                           <p className="text-[9px] text-zinc-500 uppercase font-bold tracking-widest">ID: {b.id}</p>
                        </td>
                        <td className="py-6 text-zinc-300 text-xs font-black uppercase">{b.celebrityName}</td>
                        <td className="py-6">
                           <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                             b.status === 'Completed' ? 'bg-blue-500/10 text-blue-500' :
                             b.status === 'Approved' ? 'bg-green-500/10 text-green-500' : 
                             b.status === 'Declined' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'
                           }`}>
                             {b.status}
                           </span>
                        </td>
                        <td className="py-6">
                           <div className="flex items-center gap-2">
                             <select 
                               value={b.status}
                               onChange={(e) => handleBookingStatus(b.id, e.target.value)}
                               className="bg-black border border-white/5 rounded-xl px-3 py-1.5 text-[9px] font-black text-zinc-400 uppercase tracking-widest focus:outline-none"
                             >
                               <option value="Pending">Pending</option>
                               <option value="Approved">Approved</option>
                               <option value="Declined">Declined</option>
                               <option value="Completed">Completed</option>
                             </select>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}

            {activeTab === 'logs' && (
              <motion.div key="logs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
                 <div className="space-y-4">
                    {logs.map(log => (
                      <div key={log.id} className="flex items-center gap-6 py-4 border-b border-white/5 last:border-0 group">
                         <div className="text-[10px] text-zinc-600 font-mono w-48">{new Date(log.timestamp).toLocaleString()}</div>
                         <div className={`text-[10px] font-black uppercase tracking-widest w-40 ${log.isAdminAction ? 'text-red-500' : 'text-blue-500'}`}>
                            {log.action}
                         </div>
                         <div className="flex-1 text-xs text-zinc-400 font-medium">
                            {JSON.stringify(log.details)}
                         </div>
                         <div className="text-[9px] text-zinc-700 font-bold uppercase tracking-widest">
                            User: {log.userId}
                         </div>
                      </div>
                    ))}
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

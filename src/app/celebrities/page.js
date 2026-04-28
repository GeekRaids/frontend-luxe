"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Flame } from "lucide-react";
import { categories } from "@/lib/data";
import { fetchCelebrities } from "@/lib/api";
import CelebrityCard from "@/components/CelebrityCard";

export default function CelebritiesPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <CelebritiesInner />
    </Suspense>
  );
}

function CelebritiesInner() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const initialCat = searchParams.get("cat") || "all";

  const [search, setSearch] = useState(initialQ);
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [showTrending, setShowTrending] = useState(false);
  const [celebrities, setCelebrities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCelebrities = async () => {
      setLoading(true);
      try {
        const data = await fetchCelebrities({
          category: activeCategory !== "all" ? activeCategory : undefined,
          trending: showTrending ? "true" : undefined
        });
        setCelebrities(data);
      } catch (error) {
        console.error("Error loading celebrities:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCelebrities();
  }, [activeCategory, showTrending]);

  const filteredCelebrities = useMemo(() => {
    return celebrities.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      return matchSearch;
    });
  }, [search, celebrities]);

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 md:px-10">
      <div className="container mx-auto">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Celebrities</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto md:mx-0">
            Browse our exclusive roster of global icons and send your VIP booking requests.
          </p>
        </div>

        {/* Minimal Search & Filter Bar */}
        <div className="bg-card/50 backdrop-blur-xl border border-card-border rounded-3xl md:rounded-full p-2 mb-12 flex flex-col md:flex-row gap-3 items-center relative z-20 shadow-xl w-full">
          
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input 
              type="text" 
              placeholder="Search by name..." 
              className="w-full bg-background/80 hover:bg-background focus:bg-background border border-transparent focus:border-primary/50 transition-colors rounded-full pl-14 pr-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex flex-1 w-full gap-2 relative h-full">
            <div className="relative w-full">
               <select 
                 className="w-full h-full min-h-[46px] bg-background/80 hover:bg-background transition-colors appearance-none rounded-full py-3 pl-6 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/20 border border-transparent focus:border-primary/50 text-sm font-medium text-foreground cursor-pointer"
                 value={activeCategory}
                 onChange={(e) => setActiveCategory(e.target.value)}
               >
                 <option value="all">All Categories</option>
                 {categories.map(cat => (
                   <option key={cat.id} value={cat.id}>{cat.name}</option>
                 ))}
               </select>
               <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                 <Filter className="w-4 h-4" />
               </div>
            </div>

            <button 
              onClick={() => setShowTrending(!showTrending)}
              className={`flex items-center gap-2 h-full min-h-[46px] px-6 rounded-full font-bold text-sm transition-all shadow-sm ${
                showTrending 
                  ? 'bg-orange-500/20 text-orange-500 border border-orange-500/30' 
                  : 'bg-background/80 border border-transparent text-muted hover:text-foreground'
              }`}
            >
              <Flame className={`w-4 h-4 ${showTrending ? 'animate-pulse' : ''}`} />
              <span className="hidden sm:inline">Trending</span>
            </button>
          </div>
        </div>

        {/* Results Grid */}
        <AnimatePresence mode="popLayout">
          {filteredCelebrities.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredCelebrities.map((celeb, i) => (
                <CelebrityCard key={celeb.id} celebrity={celeb} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center"
            >
              <Filter className="w-16 h-16 text-card-border mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No celebrities found</h3>
              <p className="text-muted">We couldn't find any icons matching exactly that criteria.</p>
              <button 
                onClick={() => { setSearch(""); setActiveCategory("all"); setShowTrending(false); }}
                className="mt-6 text-primary hover:text-primary-dark font-medium underline underline-offset-4"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

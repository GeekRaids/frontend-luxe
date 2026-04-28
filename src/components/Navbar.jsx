"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Menu, X, Sun, Moon, Globe, Crown, Search,
  ChevronDown, Check, LogOut, Heart, LayoutDashboard
} from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/useAuthStore";
import { categories, celebrities } from "@/lib/data";
import { TIERS } from "@/lib/constants";

const MAJOR_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const { isLoggedIn, user, login, logout } = useAuthStore();
  const router = useRouter();

  // mounted prevents SSR mismatch for theme icons & auth state
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      router.push(`/celebrities?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
    if (e.key === "Escape") {
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const profileRef = useRef(null);

  useEffect(() => { setMounted(true); }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    function handleOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(['en', 'es'].includes(lng) ? lng : 'en');
    setLangMenuOpen(false);
  };

  const navLinks = [
    { href: "/fan-card", label: t('navbar.getVipCard', 'Get VIP Card') },
    { href: "/impact", label: t('navbar.charityImpact', 'Charity Impact') },
    { href: "/track", label: t('navbar.dispatchTracking', 'Dispatch Tracking') },
  ];

  // ─── Right-Controls: shown at ALL screen sizes. ───────────────────────────
  // Auth section uses TWO separate rendering paths:
  //   • !mounted OR !isLoggedIn → Login button (SSR-safe, always renders)
  //   • mounted && isLoggedIn   → Avatar + profile dropdown
  const AuthControls = () => {
    if (mounted && isLoggedIn) {
      return (
        <div className="relative shrink-0" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((p) => !p)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 border border-accent/30 hover:border-accent/60 transition-all shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]"
          >
            <span className="text-sm font-bold text-foreground">{user?.initials || "VP"}</span>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute right-0 top-[calc(100%+12px)] w-56 bg-card/95 backdrop-blur-xl border border-card-border rounded-3xl shadow-2xl overflow-hidden py-3 z-50"
              >
                <div className="px-5 pb-3 pt-2 border-b border-card-border/50 mb-2">
                  <span className="text-sm font-bold text-foreground block">{user?.name}</span>
                  <span className="text-xs uppercase tracking-widest text-accent font-bold">{user?.tier} Tier</span>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setProfileOpen(false)}
                  className="px-5 py-2.5 text-sm hover:bg-secondary flex items-center gap-3 transition-colors text-foreground"
                >
                  <LayoutDashboard className="w-4 h-4 text-accent" /> Dashboard
                </Link>
                <Link
                  href="/dashboard?tab=favorites"
                  onClick={() => setProfileOpen(false)}
                  className="px-5 py-2.5 text-sm hover:bg-secondary flex items-center gap-3 transition-colors text-foreground"
                >
                  <Heart className="w-4 h-4 text-red-500" /> Favorites
                </Link>
                <div className="px-4 mt-2 pt-2 border-t border-card-border/50">
                  <button
                    onClick={() => { logout(); setProfileOpen(false); }}
                    className="w-full flex items-center gap-3 px-2 py-2 text-sm text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-2xl transition-colors font-medium"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    // SSR-safe fallback — renders on server AND before hydration
    return (
      <div className="flex items-center gap-2 shrink-0">
        <Link href="/auth/login">
          <button
            className="flex items-center gap-2 px-4 sm:px-5 py-2 h-10 rounded-full font-bold text-sm bg-card border border-card-border hover:border-accent/40 hover:shadow-sm text-foreground transition-all"
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Log In</span>
          </button>
        </Link>
        <Link href="/auth/signup" className="hidden lg:block">
          <button className="flex items-center gap-2 px-5 py-2 h-10 rounded-full font-bold text-sm bg-accent text-black transition-all shadow-lg shadow-accent/20 hover:scale-105">
            Join VIP
          </button>
        </Link>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-card-border bg-background/80 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto flex items-center flex-nowrap justify-between px-4 sm:px-6 md:px-10 h-20 gap-x-3 relative">

        {/* ── Logo ─────────────────────────────────────────────── */}
        <Link href="/" className="flex items-center gap-2 group shrink-0 z-10">
          <Crown className="w-7 h-7 text-accent group-hover:text-foreground transition-colors" />
          <span className="text-xl font-bold bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent hidden sm:block">
            LUXE-VIP FANCLUB
          </span>
        </Link>

        {/* ── Center Nav (desktop xl+) ─────────────────────────── */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden xl:flex items-center gap-x-6 z-10 pointer-events-none xl:pointer-events-auto">
          {/* Celebrities mega-menu */}
          <div
            className="relative"
            onMouseEnter={() => setCategoryOpen(true)}
            onMouseLeave={() => setCategoryOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-bold text-muted hover:text-foreground transition-colors py-2 whitespace-nowrap">
              Celebrities <ChevronDown className="w-4 h-4 opacity-70" />
            </button>
            <AnimatePresence>
              {categoryOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-0 w-64 bg-card border border-card-border rounded-b-3xl shadow-2xl py-4"
                >
                  <Link href="/celebrities" className="px-6 py-2 text-sm hover:bg-secondary block text-accent font-bold mb-2 border-b border-card-border/50 transition-colors">
                    View All Roster &rarr;
                  </Link>
                  {categories.map((cat) => (
                    <Link key={cat.id} href={`/celebrities?cat=${cat.id}`} className="block px-6 py-2 text-sm text-foreground hover:bg-secondary hover:text-accent transition-colors font-medium">
                      {cat.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-bold text-muted hover:text-foreground transition-colors py-2 whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ── Right Controls — ALWAYS VISIBLE, flex-nowrap, shrink-0 ── */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0 ml-auto z-10">

          {/* Search */}
          <button onClick={() => setSearchOpen(true)} className="p-2 text-muted hover:text-foreground transition-colors">
            <Search className="w-5 h-5" />
          </button>

          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen((p) => !p)}
              className="p-2 text-muted hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Globe className="w-5 h-5" />
              <span className="text-xs uppercase font-bold hidden md:inline">
                {mounted ? (i18n.language?.toUpperCase().slice(0, 2) || 'EN') : 'EN'}
              </span>
            </button>
            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 bg-card border border-card-border rounded-3xl shadow-2xl py-2 max-h-72 overflow-y-auto z-50"
                >
                  <div className="px-4 py-2 border-b border-card-border/50 text-xs text-muted font-bold uppercase tracking-widest">Select Language</div>
                  {MAJOR_LANGUAGES.map((lng) => (
                    <button key={lng.code} onClick={() => changeLanguage(lng.code)} className="w-full text-left px-4 py-2 text-sm hover:bg-secondary flex items-center gap-2 transition-colors">
                      <span className="text-base">{lng.flag}</span>
                      <span className={`flex-1 ${i18n.language === lng.code ? 'text-accent font-bold' : 'text-foreground'}`}>{lng.name}</span>
                      {i18n.language === lng.code && <Check className="w-4 h-4 text-accent" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme toggle — fixed-size box prevents layout shift on mount */}
          <div className="w-9 h-9 flex items-center justify-center shrink-0">
            {mounted && (
              <button
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className="p-2 text-muted hover:text-foreground transition-colors"
              >
                {resolvedTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
          </div>

          {/* Auth — Login or Profile */}
          <AuthControls />

          {/* Hamburger (mobile / tablet) */}
          <button
            className="xl:hidden p-2 text-foreground hover:text-accent transition-colors shrink-0"
            onClick={() => setMobileMenuOpen((p) => !p)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ── Search Overlay — fixed full-screen, outside container ── */}
      <AnimatePresence>
        {searchOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
            />
            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-x-0 top-0 z-[101] flex justify-center pt-24 md:pt-28 px-4"
            >
              <div className="w-full max-w-2xl bg-card border border-card-border rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
                {/* Search input row */}
                <div className="relative flex items-center px-2 py-2">
                  <Search className="w-5 h-5 text-muted absolute left-8 pointer-events-none" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search for celebrities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearch}
                    className="w-full bg-transparent pl-14 pr-14 py-4 text-lg font-medium focus:outline-none text-foreground placeholder:text-muted"
                  />
                  <button
                    onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                    className="absolute right-4 p-2 rounded-full hover:bg-secondary text-muted hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {/* Divider + hint */}
                <div className="border-t border-card-border px-6 py-3 flex items-center justify-between">
                  <p className="text-xs text-muted font-medium">Press <kbd className="px-1.5 py-0.5 bg-secondary border border-card-border rounded text-xs font-mono">Enter</kbd> to search · <kbd className="px-1.5 py-0.5 bg-secondary border border-card-border rounded text-xs font-mono">Esc</kbd> to close</p>
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="text-xs text-muted hover:text-foreground transition-colors font-bold"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {/* Live suggestions */}
                {searchQuery.trim() && (
                  <div className="border-t border-card-border py-2">
                    <p className="px-6 py-2 text-xs font-bold text-muted uppercase tracking-widest">Suggestions</p>
                    {(() => {
                      const matches = celebrities.filter(c =>
                        c.name.toLowerCase().includes(searchQuery.toLowerCase())
                      ).slice(0, 5);
                      return matches.length > 0 ? matches.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            router.push(`/celebrities/${c.id}`);
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="w-full text-left px-6 py-3 hover:bg-secondary transition-colors flex items-center gap-3"
                        >
                          <Search className="w-4 h-4 text-muted shrink-0" />
                          <span className="text-sm font-medium text-foreground">{c.name}</span>
                          <span className="text-xs text-muted ml-auto capitalize font-bold">{c.category}</span>
                        </button>
                      )) : (
                        <p className="px-6 py-3 text-sm text-muted font-medium">No celebrities found for &ldquo;{searchQuery}&rdquo;</p>
                      );
                    })()}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Mobile Menu ──────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="xl:hidden absolute w-full bg-card backdrop-blur-xl border-t border-card-border rounded-b-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-2">
              
              {/* Mobile Search */}
              <div className="relative mb-2">
                <Search className="w-5 h-5 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search Celebrities..."
                  className="w-full bg-secondary border border-card-border rounded-full pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-accent text-foreground"
                />
              </div>

              {/* Mobile Theme Toggle */}
              {mounted && (
                <div className="flex items-center justify-between py-2 border-b border-card-border/30 mb-2">
                  <span className="text-sm font-bold text-muted">Theme</span>
                  <button
                    onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                    className="p-2 border border-card-border rounded-full bg-secondary text-foreground"
                  >
                    {resolvedTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  </button>
                </div>
              )}

              {/* Celebrities accordion */}
              <div className="border-b border-card-border/30 pb-2 mb-2">
                <button
                  onClick={() => setMobileCategoryOpen((p) => !p)}
                  className="flex items-center justify-between w-full text-lg font-bold text-foreground py-2"
                >
                  Celebrities
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${mobileCategoryOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileCategoryOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden flex flex-col pl-4 pt-1 gap-1"
                    >
                      <Link href="/celebrities" className="text-accent font-bold py-1.5 text-sm block" onClick={() => setMobileMenuOpen(false)}>All Celebrities &rarr;</Link>
                      {categories.map((cat) => (
                        <Link key={cat.id} href={`/celebrities?cat=${cat.id}`} className="text-muted hover:text-accent py-1.5 text-sm block transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>
                          {cat.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-foreground hover:text-accent transition-colors py-2 border-b border-card-border/30 block"
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Auth */}
              <div className="pt-6 pb-2">
                {mounted && isLoggedIn ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3 px-4 py-3 bg-secondary border border-card-border rounded-2xl mb-2">
                      <div className="w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center">
                        <span className="text-sm font-bold">{user?.initials || "VP"}</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold block text-foreground">{user?.name}</span>
                        <span className="text-xs text-accent uppercase tracking-widest font-bold">{user?.tier} Tier</span>
                      </div>
                    </div>
                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-5 py-3 bg-card border border-card-border rounded-2xl hover:border-accent transition-colors">
                      <LayoutDashboard className="w-5 h-5 text-accent" />
                      <span className="text-sm font-bold text-foreground">Dashboard</span>
                    </Link>
                    <Link href="/dashboard?tab=favorites" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-5 py-3 bg-card border border-card-border rounded-2xl hover:border-red-500/50 transition-colors">
                      <Heart className="w-5 h-5 text-red-500" />
                      <span className="text-sm font-bold text-foreground">Favorites</span>
                    </Link>
                    <button
                      onClick={() => { logout(); setMobileMenuOpen(false); }}
                      className="flex items-center gap-3 px-5 py-3 mt-1 text-red-500 hover:bg-red-500/10 rounded-2xl transition-colors w-full text-sm font-bold"
                    >
                      <LogOut className="w-5 h-5" /> Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                      <button
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-bold text-sm border border-card-border bg-card hover:border-accent/50 transition-all text-foreground"
                      >
                        <User className="w-4 h-4" /> Log In
                      </button>
                    </Link>
                    <Link href="/auth/signup" onClick={() => setMobileMenuOpen(false)}>
                      <button className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-bold text-sm bg-accent text-black shadow-lg">
                        Join VIP
                      </button>
                    </Link>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

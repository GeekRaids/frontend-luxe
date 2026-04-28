"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Hash, Star, Link as LinkIcon, Mail, Crown } from "lucide-react";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="w-full border-t border-card-border bg-secondary mt-24">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Crown className="w-6 h-6 text-accent" />
              <span className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">
                LUXE-VIP FANCLUB
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed font-medium">
              {t('footer.desc', 'The exclusive fanclub ecosystem granting you unprecedented access to reserve experiences with global icons.')}
            </p>
            <div className="flex items-center gap-4 text-muted pt-4">
              <a href="#" className="hover:text-accent transition-colors"><Hash className="w-5 h-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Star className="w-5 h-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><LinkIcon className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-foreground font-bold uppercase tracking-widest text-xs mb-6">{t('footer.vipAccess', 'VIP Access')}</h4>
            <ul className="space-y-3 text-sm text-muted font-medium">
              <li><Link href="/celebrities?cat=actors" className="hover:text-accent transition-colors">{t('footer.hollywood', 'Hollywood Elite')}</Link></li>
              <li><Link href="/celebrities?cat=metal-bands" className="hover:text-accent transition-colors">{t('footer.heavyMetal', 'Heavy Metal Vanguard')}</Link></li>
              <li><Link href="/fan-card" className="hover:text-accent transition-colors">{t('footer.claimCard', 'Claim VIP Card')}</Link></li>
              <li><Link href="/impact" className="hover:text-accent transition-colors">{t('footer.charityTracker', 'Charity Tracker')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold uppercase tracking-widest text-xs mb-6">{t('footer.membership', 'Membership')}</h4>
            <ul className="space-y-3 text-sm text-muted font-medium">
              <li><Link href="/auth/signup" className="hover:text-accent transition-colors">{t('footer.apply', 'Apply for Access')}</Link></li>
              <li><Link href="/auth/login" className="hover:text-accent transition-colors">{t('footer.portal', 'Member Portal')}</Link></li>
              <li><Link href="/track" className="hover:text-accent transition-colors">{t('navbar.dispatchTracking', 'Dispatch Tracking')}</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/support" className="hover:text-accent transition-colors">Support Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold uppercase tracking-widest text-xs mb-6">{t('footer.dispatch', 'Dispatch')}</h4>
            <p className="text-sm text-muted mb-4 font-medium">{t('footer.dispatchDesc', 'Receive invitations to private virtual experiences and physical meet & greets.')}</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter email..." 
                className="w-full bg-background border border-card-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent text-foreground"
              />
              <button type="submit" className="bg-accent hover:opacity-90 text-black p-2 rounded-xl transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-card-border mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted font-bold tracking-widest">
          <p>© {new Date().getFullYear()} {t('footer.rights', 'Luxe VIP Fanclub. All rights reserved.')}</p>
          <div className="flex items-center gap-6">
            <Link href="/admin/login" className="opacity-10 hover:opacity-100 transition-opacity">Infrastructure</Link>
            <Link href="#" className="hover:text-accent transition-colors">{t('footer.privacy', 'Privacy Vault')}</Link>
            <Link href="#" className="hover:text-accent transition-colors">{t('footer.terms', 'Membership Terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

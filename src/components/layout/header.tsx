"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const { user, loading, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <nav className="glass rounded-[32px] border border-white/10 px-6 py-3 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <Link href="/" className="flex items-center gap-3 group">
          <motion.img 
            whileHover={{ rotate: 10, scale: 1.1 }}
            src="/logo.png" 
            alt="BrineSkins" 
            className="h-9 w-auto" 
          />
          <span className="font-display font-black text-lg tracking-tighter uppercase hidden sm:block">
            BRINE<span className="text-primary italic">SKINS</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-8">
          <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5">
            {user && (
              <>
                <NavLink href="/dashboard">Dashboard</NavLink>
                <NavLink href="/generate">Generate</NavLink>
                <NavLink href="/gallery">Gallery</NavLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {loading ? (
              <div className="h-10 w-10 animate-pulse rounded-full bg-white/5" />
            ) : user ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 rounded-full p-1 hover:bg-white/10 transition-all border border-white/10"
                >
                  {user.user_metadata?.avatar_url ? (
                    <img
                      src={user.user_metadata.avatar_url}
                      alt="Avatar"
                      className="h-8 w-8 rounded-full"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-xs text-white font-bold">
                      {(user.user_metadata?.full_name || user.email || "U")[0].toUpperCase()}
                    </div>
                  )}
                  <ChevronDown className={`h-4 w-4 text-muted-foreground mr-2 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-4 w-60 rounded-3xl border border-white/10 bg-[#0a0a15]/90 backdrop-blur-2xl py-3 shadow-2xl overflow-hidden"
                    >
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-6 py-3 text-sm hover:bg-primary/10 hover:text-primary transition-colors md:hidden"
                        onClick={() => setMenuOpen(false)}
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          signOut();
                        }}
                        className="flex w-full items-center gap-3 px-6 py-3 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/login">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-primary px-6 py-2.5 rounded-2xl text-white text-sm font-bold tracking-tight hover:shadow-[0_0_20px_rgba(176,102,255,0.4)] transition-all"
                >
                  SIGN IN
                </motion.button>
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>


  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-xs font-bold px-4 py-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all"
    >
      {children}
    </Link>
  );
}

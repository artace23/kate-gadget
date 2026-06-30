import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, MessageCircle, Menu, X, Sun, Moon, Zap, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { messengerLink } from "@/lib/site";
import SearchOverlay from "./SearchOverlay";
import { useTheme } from "@/lib/useTheme";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Categories", to: "/categories" },
  { label: "Installment", to: "/installment" },
  { label: "Branches", to: "/branches" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3">
        <motion.nav
          className={`max-w-7xl mx-auto flex items-center justify-between gap-3 rounded-2xl px-4 sm:px-5 h-14 sm:h-16 transition-all duration-300 ${
            scrolled ? "glass bg-background/70 border border-border shadow-lg" : "bg-transparent border border-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-2 font-bold tracking-tight text-lg shrink-0">
            <span className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center">
              <img src="/logo.jpg" alt="Kate Gadgets Logo" className="w-full h-full object-cover" />
            </span>
            <span className="hidden xs:inline sm:inline">Kate<span className="text-primary">Gadgets</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.to} to={l.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition hover:text-primary ${
                  pathname === l.to ? "text-primary" : "text-foreground/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Link to="/admin/login" className="p-2.5 rounded-xl hover:bg-muted transition" aria-label="Admin" title="Admin Panel">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </Link>
            <button onClick={() => setSearchOpen(true)} className="p-2.5 rounded-xl hover:bg-muted transition" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={toggle} className="p-2.5 rounded-xl hover:bg-muted transition" aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <a
              href={messengerLink()} target="_blank" rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition"
            >
              <MessageCircle className="w-4 h-4" /> Messenger
            </a>
            <button onClick={() => setMenuOpen((v) => !v)} className="lg:hidden p-2.5 rounded-xl hover:bg-muted transition" aria-label="Menu">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="lg:hidden max-w-7xl mx-auto mt-2 glass bg-background/90 border border-border rounded-2xl shadow-lg p-2"
            >
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to} className={`block px-4 py-3 rounded-xl font-medium transition hover:bg-muted ${pathname === l.to ? "text-primary" : ""}`}>
                  {l.label}
                </Link>
              ))}
              <a href={messengerLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mt-1 mx-2 mb-1 justify-center bg-primary text-primary-foreground px-4 py-3 rounded-xl font-semibold">
                <MessageCircle className="w-4 h-4" /> Message Us
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
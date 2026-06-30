
import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { formatPrice } from "@/lib/site";
import { supabase } from "@/lib/supabase";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (open && products.length === 0) {
      supabase.from('products').select('*').then(({ data }) => setProducts(data || [])).catch(() => {});
    }
    if (open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
      (p.brand || "").toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query, products]);

  const trending = products.filter((p) => p.featured).slice(0, 5);

  const go = (slug) => { onClose(); navigate(`/products/${slug}`); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[110]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-background/80 glass" onClick={onClose} />
          <motion.div
            className="relative max-w-2xl mx-auto mt-20 px-4"
            initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
          >
            <div className="bg-card border border-border rounded-3xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
                <Search className="w-5 h-5 text-muted-foreground shrink-0" />
                <input
                  autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search gadgets, brands, categories..."
                  className="flex-1 bg-transparent outline-none text-lg"
                />
                <button onClick={onClose} className="p-1.5 rounded-full hover:bg-muted" aria-label="Close search">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="max-h-[55vh] overflow-y-auto p-3 no-scrollbar">
                {query.trim() ? (
                  results.length ? results.map((p) => (
                    <button key={p.id} onClick={() => go(p.slug)} className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-muted text-left transition">
                      <img src={p.image_url} alt={p.name} loading="lazy" className="w-12 h-12 rounded-xl object-cover bg-muted" />
                      <span className="flex-1">
                        <span className="block font-medium">{p.name}</span>
                        <span className="block text-sm text-muted-foreground">{p.category}</span>
                      </span>
                      <span className="font-semibold text-primary">{formatPrice(p.price)}</span>
                    </button>
                  )) : <p className="text-center text-muted-foreground py-10">No results for "{query}"</p>
                ) : (
                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground px-3 pt-2 pb-1">
                      <TrendingUp className="w-3.5 h-3.5" /> Trending gadgets
                    </p>
                    {trending.map((p) => (
                      <button key={p.id} onClick={() => go(p.slug)} className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-muted text-left transition">
                        <img src={p.image_url} alt={p.name} loading="lazy" className="w-12 h-12 rounded-xl object-cover bg-muted" />
                        <span className="flex-1 font-medium">{p.name}</span>
                        <span className="text-sm text-muted-foreground">{p.category}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
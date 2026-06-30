import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('categories').select('*').order('name', { ascending: true })
      .then(({ data }) => setCategories(data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-28 sm:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Categories</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-2">Shop by category</h1>
          <p className="text-muted-foreground mt-3 text-lg">Explore curated collections across every type of device.</p>
        </div>
        
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-12">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-muted rounded-3xl aspect-[4/3] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-12">
            {categories.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}>
                <Link to={`/products?category=${encodeURIComponent(c.name)}`} className="group relative block rounded-3xl overflow-hidden bg-[#F5F5F7] dark:bg-muted aspect-[4/3]">
                  {c.image_url && <img src={c.image_url} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <h3 className="text-2xl font-bold">{c.name}</h3>
                    <p className="text-sm text-white/80 mt-1">{c.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold mt-3 group-hover:gap-2 transition-all">Browse <ArrowUpRight className="w-4 h-4" /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
            {categories.length === 0 && <p className="col-span-full py-12 text-center text-muted-foreground">No categories available.</p>}
          </div>
        )}

      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { SectionHeader } from "@/components/Section";

export default function FeaturedCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('categories').select('*').order('name', { ascending: true })
      .then(({ data }) => setCategories(data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="categories" className="max-w-7xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader eyebrow="Browse by category" title="Find your next device" subtitle="Curated collections across every category you care about." />
      
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[...Array(3)].map((_, i) => (
             <div key={i} className="bg-muted rounded-3xl aspect-[4/3] sm:aspect-[16/10] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Link
                to={`/products?category=${encodeURIComponent(c.name)}`}
                className="group relative block rounded-3xl overflow-hidden bg-[#F5F5F7] dark:bg-muted aspect-[4/3] sm:aspect-[16/10]"
              >
                {c.image_url && <img src={c.image_url} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end text-white">
                  <h3 className="text-xl sm:text-2xl font-bold">{c.name}</h3>
                  <p className="text-sm text-white/80">{c.description}</p>
                </div>
                <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 glass flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </Link>
            </motion.div>
          ))}
          {categories.length === 0 && <p className="col-span-full py-12 text-center text-muted-foreground">No categories available.</p>}
        </div>
      )}
    </section>
  );
}

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

import { SectionHeader } from "@/components/Section";
import { supabase } from "@/lib/supabase";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    supabase.from('reviews').select('*').then(({ data }) => setReviews(data || [])).catch(() => {});
  }, []);

  return (
    <section className="bg-[#F5F5F7] dark:bg-muted/30 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeader center eyebrow="Customer reviews" title="Loved by thousands of customers" subtitle="Real experiences from people who shop with confidence." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="bg-card rounded-3xl p-6 border border-border flex flex-col"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className={`w-4 h-4 ${s < (r.rating || 5) ? "text-amber-400 fill-amber-400" : "text-muted"}`} />
                ))}
              </div>
              <p className="text-sm leading-relaxed mt-4 flex-1">"{r.text}"</p>
              <div className="flex items-center gap-3 mt-5 pt-5 border-t border-border">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center">
                  {r.customer_name?.[0]}
                </span>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1">
                    {r.customer_name}
                    {r.verified && <BadgeCheck className="w-4 h-4 text-primary" />}
                  </p>
                  <p className="text-xs text-muted-foreground">{r.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
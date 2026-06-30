
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { SectionHeader } from "@/components/Section";
import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/Skeletons";
import { supabase } from "@/lib/supabase";

export default function FeaturedProducts({ onQuickView, onInquire }) {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .limit(8)
      .then(({ data }) => setProducts(data || []))
      .catch(() => setProducts([]));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader
        eyebrow="Featured products" title="Handpicked for you"
        subtitle="A selection of our most popular premium devices."
        action={
          <Link to="/products" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
            View all products <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />
      {products === null ? (
        <ProductGridSkeleton count={8} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={onQuickView} onInquire={onInquire} />
          ))}
        </div>
      )}
      <div className="mt-10 text-center sm:hidden">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          View all products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
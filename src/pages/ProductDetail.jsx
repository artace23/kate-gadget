
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ChevronLeft, MessageCircle, Phone, BadgeCheck, ShieldCheck, Truck } from "lucide-react";

import { formatPrice, telLink } from "@/lib/site";
import InstallmentCalculator from "@/components/InstallmentCalculator";
import InquiryDrawer from "@/components/InquiryDrawer";
import ProductCard from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";

const availColor = {
  "In Stock": "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10",
  "Limited Stock": "text-amber-600 bg-amber-50 dark:bg-amber-500/10",
  "Out of Stock": "text-red-600 bg-red-50 dark:bg-red-500/10",
};

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(undefined);
  const [related, setRelated] = useState([]);
  const [inquiry, setInquiry] = useState(false);

  useEffect(() => {
    let active = true;
    setProduct(undefined);
    supabase.from('products').select('*').eq('slug', slug).single()
      .then(({ data: p }) => {
        if (!active) return;
        setProduct(p || null);
        if (p) {
          supabase.from('products').select('*').eq('category', p.category).neq('id', p.id).limit(4)
            .then(({ data }) => { if (active) setRelated(data || []); });
        }
      })
      .catch(() => setProduct(null));
    return () => { active = false; };
  }, [slug]);

  if (product === undefined) {
    return (
      <div className="pt-32 max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-10">
        <div className="aspect-square rounded-3xl bg-muted animate-pulse" />
        <div className="space-y-4 pt-4">
          <div className="h-8 w-2/3 bg-muted rounded animate-pulse" />
          <div className="h-6 w-32 bg-muted rounded animate-pulse" />
          <div className="h-24 w-full bg-muted rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (product === null) {
    return (
      <div className="pt-40 pb-20 text-center px-5">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="text-muted-foreground mt-2">The product you're looking for doesn't exist.</p>
        <Link to="/products" className="inline-block mt-6 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-5">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition mb-6">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28 self-start"
          >
            <div className="rounded-[2rem] overflow-hidden bg-[#F5F5F7] dark:bg-muted aspect-square">
              <img src={product.image_url} alt={`${product.name} — ${product.short_description}`} className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">{product.brand} · {product.category}</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-2">{product.name}</h1>
            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.old_price && <span className="text-lg text-muted-foreground line-through">{formatPrice(product.old_price)}</span>}
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${availColor[product.availability] || ""}`}>{product.availability}</span>
            </div>
            <p className="text-muted-foreground mt-5 text-lg leading-relaxed">{product.short_description}</p>

            {(product.storage || product.ram) && (
              <div className="flex flex-wrap gap-2 mt-5">
                {product.storage && product.storage !== "—" && <span className="px-3 py-1.5 rounded-xl bg-muted text-sm font-medium">Storage: {product.storage}</span>}
                {product.ram && product.ram !== "—" && <span className="px-3 py-1.5 rounded-xl bg-muted text-sm font-medium">RAM: {product.ram}</span>}
              </div>
            )}

            {product.specs?.length > 0 && (
              <div className="mt-7">
                <h3 className="font-semibold mb-3">Key specifications</h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {product.specs.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary shrink-0" /> {s}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 mt-8">
              <button onClick={() => setInquiry(true)} className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3.5 rounded-2xl hover:opacity-90 transition">
                <MessageCircle className="w-5 h-5" /> Inquire Now
              </button>
              <a href={telLink()} className="inline-flex items-center justify-center gap-2 border border-border font-semibold py-3.5 rounded-2xl hover:bg-muted transition">
                <Phone className="w-5 h-5" /> Call to order
              </a>
            </div>

            <div className="flex flex-wrap gap-4 mt-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="w-4 h-4 text-primary" /> Original</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> Warranty</span>
              <span className="inline-flex items-center gap-1.5"><Truck className="w-4 h-4 text-primary" /> Delivery available</span>
            </div>

            <div className="mt-8">
              <InstallmentCalculator price={product.price} productName={product.name} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold tracking-tight mb-6">You may also like</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} onInquire={() => navigate(`/products/${p.slug}`)} onQuickView={() => navigate(`/products/${p.slug}`)} />)}
            </div>
          </div>
        )}
      </div>

      <InquiryDrawer open={inquiry} productName={product.name} onClose={() => setInquiry(false)} />
    </div>
  );
}
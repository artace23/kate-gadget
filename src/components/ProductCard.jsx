import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, MessageCircle } from "lucide-react";
import { formatPrice } from "@/lib/site";

const availColor = {
  "In Stock": "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10",
  "Limited Stock": "text-amber-600 bg-amber-50 dark:bg-amber-500/10",
  "Out of Stock": "text-red-600 bg-red-50 dark:bg-red-500/10",
};

export default function ProductCard({ product, onQuickView, onInquire }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-card rounded-3xl border border-transparent hover:border-border hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      <Link to={`/products/${product.slug}`} className="block relative bg-[#F5F5F7] dark:bg-muted aspect-square overflow-hidden">
        {product.old_price && (
          <span className="absolute top-3 left-3 z-10 text-xs font-bold bg-primary text-primary-foreground px-2.5 py-1 rounded-lg">
            Save {formatPrice(product.old_price - product.price)}
          </span>
        )}
        <img
          src={product.image_url} alt={product.name} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.category}</span>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${availColor[product.availability] || ""}`}>
            {product.availability}
          </span>
        </div>
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg leading-tight hover:text-primary transition">{product.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.short_description}</p>

        {(product.storage !== "—" || product.ram !== "—") && (product.storage || product.ram) && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.storage && product.storage !== "—" && <span className="text-xs px-2 py-1 rounded-lg bg-muted">{product.storage}</span>}
            {product.ram && product.ram !== "—" && <span className="text-xs px-2 py-1 rounded-lg bg-muted">{product.ram} RAM</span>}
          </div>
        )}

        <div className="mt-4 flex items-end gap-2">
          <span className="text-2xl font-bold tracking-tight">{formatPrice(product.price)}</span>
          {product.old_price && <span className="text-sm text-muted-foreground line-through mb-0.5">{formatPrice(product.old_price)}</span>}
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-border">
          <button onClick={() => onQuickView?.(product)} className="flex items-center justify-center gap-1.5 text-sm font-medium py-2.5 rounded-xl border border-border hover:bg-muted transition">
            <Eye className="w-4 h-4" /> View
          </button>
          <button onClick={() => onInquire?.(product)} className="flex items-center justify-center gap-1.5 text-sm font-semibold py-2.5 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition">
            <MessageCircle className="w-4 h-4" /> Inquire
          </button>
        </div>
      </div>
    </motion.div>
  );
}
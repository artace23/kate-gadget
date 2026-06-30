import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "@/lib/site";

export default function QuickView({ product, onClose, onInquire }) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-3xl bg-card rounded-3xl shadow-2xl overflow-hidden border border-border max-h-[90vh] overflow-y-auto no-scrollbar"
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 p-2 rounded-full bg-background/80 glass hover:bg-muted transition" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <div className="grid sm:grid-cols-2">
              <div className="bg-[#F5F5F7] dark:bg-muted aspect-square sm:aspect-auto">
                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 sm:p-8">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.brand} · {product.category}</span>
                <h3 className="text-2xl font-bold tracking-tight mt-1">{product.name}</h3>
                <div className="flex items-end gap-2 mt-3">
                  <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
                  {product.old_price && <span className="text-muted-foreground line-through mb-1">{formatPrice(product.old_price)}</span>}
                </div>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{product.short_description}</p>
                <ul className="mt-5 space-y-2">
                  {(product.specs || []).map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-2 mt-6">
                  <button onClick={() => onInquire?.(product)} className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition">
                    <MessageCircle className="w-4 h-4" /> Inquire Now
                  </button>
                  <Link to={`/products/${product.slug}`} onClick={onClose} className="flex items-center justify-center gap-2 border border-border font-medium py-3 rounded-xl hover:bg-muted transition">
                    View full details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
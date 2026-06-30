import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, MapPin, CreditCard, BadgeCheck } from "lucide-react";
import { messengerLink } from "@/lib/site";

const trust = [
  { icon: BadgeCheck, label: "Original Products" },
  { icon: ShieldCheck, label: "Warranty Available" },
  { icon: MapPin, label: "Multiple Branches" },
  { icon: CreditCard, label: "Installment Options" },
];

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-12 overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center relative">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> New arrivals in store now
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mt-5 text-balance"
          >
            Original Gadgets,<br /><span className="text-primary">Premium</span> Experience
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}
            className="text-lg sm:text-xl text-muted-foreground mt-6 max-w-xl leading-relaxed"
          >
            Explore the latest smartphones, laptops, gaming devices, and accessories with installment options available.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-wrap gap-3 mt-8"
          >
            <Link to="/products" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3.5 rounded-2xl hover:opacity-90 transition shadow-lg shadow-primary/20">
              Browse Products <ArrowRight className="w-5 h-5" />
            </Link>
            <a href={messengerLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-border font-semibold px-6 py-3.5 rounded-2xl hover:bg-muted transition">
              <MessageCircle className="w-5 h-5" /> Message Us
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10"
          >
            {trust.map((t) => (
              <div key={t.label} className="flex items-center gap-2 text-sm font-medium">
                <t.icon className="w-5 h-5 text-primary shrink-0" /> {t.label}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="rounded-[2rem] overflow-hidden bg-[#F5F5F7] dark:bg-muted shadow-2xl">
            <img src="/hero.jpg" alt="Premium composition of a laptop, smartphone, smartwatch and wireless earbuds floating in a studio" className="w-full h-full object-cover" />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-3 sm:left-6 bg-card glass border border-border rounded-2xl shadow-xl px-5 py-3"
          >
            <p className="text-2xl font-bold">26+</p>
            <p className="text-xs text-muted-foreground">Branches Across Mindanao</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
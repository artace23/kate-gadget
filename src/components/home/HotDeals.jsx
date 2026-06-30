import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame, CreditCard, Clock, ArrowRight } from "lucide-react";
import { messengerLink } from "@/lib/site";

const deals = [
  { icon: Flame, badge: "Featured Discount", title: "Up to 20% off flagship phones", text: "Save big on the latest Titan & Pulse devices this week.", to: "/products?category=Smartphones" },
  { icon: CreditCard, badge: "Installment Offer", title: "0% interest for 6 months", text: "Take home a laptop today and pay over time, interest-free.", to: "/installment" },
  { icon: Clock, badge: "Limited Time", title: "Gaming bundle deals", text: "Console + controller bundles while stocks last.", to: "/products?category=Gaming" },
];

export default function HotDeals() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-16 sm:py-24">
      <div className="grid lg:grid-cols-3 gap-5">
        {deals.map((d, i) => (
          <motion.div
            key={d.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`relative overflow-hidden rounded-3xl p-7 flex flex-col ${i === 0 ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}
          >
            <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-2xl ${i === 0 ? "bg-white/20" : "bg-primary/10"}`} />
            <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider w-fit px-3 py-1 rounded-full ${i === 0 ? "bg-white/20" : "bg-primary/10 text-primary"}`}>
              <d.icon className="w-3.5 h-3.5" /> {d.badge}
            </span>
            <h3 className="text-2xl font-bold mt-4 relative">{d.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed relative ${i === 0 ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{d.text}</p>
            <div className="mt-6 flex gap-3 relative">
              <Link to={d.to} className={`inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2.5 rounded-xl transition ${i === 0 ? "bg-white text-primary hover:opacity-90" : "bg-primary text-primary-foreground hover:opacity-90"}`}>
                Explore <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={messengerLink()} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center text-sm font-medium px-4 py-2.5 rounded-xl border transition ${i === 0 ? "border-white/30 hover:bg-white/10" : "border-border hover:bg-muted"}`}>
                Inquire
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
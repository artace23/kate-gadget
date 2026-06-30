import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, CreditCard, MapPin, Headphones } from "lucide-react";
import { SectionHeader } from "@/components/Section";

const items = [
  { icon: BadgeCheck, title: "Original Products", text: "100% authentic, sealed devices sourced from official distributors." },
  { icon: ShieldCheck, title: "Warranty Support", text: "Genuine warranty and reliable after-sales support on every device." },
  { icon: CreditCard, title: "Installment Available", text: "Flexible monthly plans so premium tech fits your budget." },
  { icon: MapPin, title: "Multiple Branches", text: "Visit us in person across convenient locations in Metro City." },
  { icon: Headphones, title: "Fast Customer Support", text: "Quick replies on WhatsApp, Messenger and phone — every day." },
];

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader center eyebrow="Why choose us" title="Trust built into every purchase" subtitle="The reasons thousands of customers choose Kate Original Gadgets." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="p-7 rounded-3xl bg-card border border-border hover:shadow-lg hover:border-primary/30 transition"
          >
            <span className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <it.icon className="w-6 h-6" />
            </span>
            <h3 className="text-lg font-semibold mt-4">{it.title}</h3>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{it.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
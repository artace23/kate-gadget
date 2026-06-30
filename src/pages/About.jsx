import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, Users, Store } from "lucide-react";
import { STORE_IMAGE } from "@/lib/site";
import ContactCTA from "@/components/home/ContactCTA";

const stats = [
  { value: "15k+", label: "Happy customers" },
  { value: "3", label: "Branches" },
  { value: "100%", label: "Original products" },
  { value: "4.9★", label: "Average rating" },
];

const values = [
  { icon: BadgeCheck, title: "Authenticity first", text: "We only sell genuine, sealed products from official distributors — never anything less." },
  { icon: ShieldCheck, title: "Real warranty", text: "Every device is backed by genuine warranty and dependable after-sales support." },
  { icon: Users, title: "Customer obsessed", text: "Fast, friendly help on WhatsApp, Messenger and in store — before and after you buy." },
  { icon: Store, title: "Always nearby", text: "Multiple branches so you can see, touch and collect your gadget in person." },
];

export default function About() {
  return (
    <div className="pt-28 sm:pt-32 pb-8">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">About us</span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mt-2 text-balance">A premium gadget experience you can trust</h1>
            <p className="text-muted-foreground mt-5 text-lg leading-relaxed">Kate Original Gadgets began with a simple mission: make premium, original technology accessible to everyone — with honest pricing, real warranties and flexible installment options. Today, we're proud to be a trusted destination for the latest devices across Metro City.</p>
            <p className="text-muted-foreground mt-4 leading-relaxed">We're not a faceless online store. We're a team of gadget lovers who care about helping you find the right device and stand behind every product we sell.</p>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="rounded-[2rem] overflow-hidden bg-[#F5F5F7] dark:bg-muted shadow-2xl">
            <img src="/about.jpg" alt="Premium gadgets composition" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-6 rounded-3xl bg-card border border-border">
              <p className="text-3xl sm:text-4xl font-extrabold text-primary">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-20">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-[2rem] overflow-hidden bg-[#F5F5F7] dark:bg-muted shadow-xl order-2 lg:order-1">
            <img src="/about2.jpg" alt="Kate Gadgets store interior" className="w-full h-full object-cover" />
          </motion.div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">What we stand for</h2>
            <div className="grid sm:grid-cols-2 gap-5 mt-8">
              {values.map((v) => (
                <div key={v.title} className="p-6 rounded-3xl bg-card border border-border">
                  <span className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><v.icon className="w-5 h-5" /></span>
                  <h3 className="font-semibold mt-4">{v.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ContactCTA />
    </div>
  );
}
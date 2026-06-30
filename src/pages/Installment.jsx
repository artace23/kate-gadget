import React from "react";
import { motion } from "framer-motion";
import { CreditCard, CheckCircle2, MessageCircle, FileText, Smartphone, ThumbsUp } from "lucide-react";
import { waLink } from "@/lib/site";
import FAQ from "@/components/home/FAQ";

const steps = [
  { icon: Smartphone, title: "Pick your device", text: "Browse the catalog and choose the gadget you love." },
  { icon: MessageCircle, title: "Message us", text: "Reach out on WhatsApp or Messenger to start your application." },
  { icon: FileText, title: "Quick eligibility check", text: "Share a few basic details — approval is fast and simple." },
  { icon: ThumbsUp, title: "Take it home", text: "Get approved and pay in easy monthly installments." },
];

const benefits = ["0% interest plans available", "Flexible 3–24 month terms", "Fast approval process", "Available across all branches", "Works on phones, laptops & more"];

export default function Installment() {
  return (
    <div className="pt-28 sm:pt-32 pb-8">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Installment plans</span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mt-2 text-balance">Premium tech, easy monthly payments</h1>
            <p className="text-muted-foreground mt-5 text-lg leading-relaxed">Own the latest devices without paying everything upfront. Flexible installment options make premium gadgets affordable.</p>
            <a href={waLink("Hi! I'd like to know more about your installment options.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3.5 rounded-2xl hover:opacity-90 transition">
              <MessageCircle className="w-5 h-5" /> Start on WhatsApp
            </a>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="rounded-3xl bg-primary text-primary-foreground p-8 sm:p-10">
            <CreditCard className="w-10 h-10" />
            <p className="text-sm uppercase tracking-wider opacity-80 mt-6">Why installments</p>
            <ul className="mt-4 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 shrink-0" /> {b}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold tracking-tight text-center">How it works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {steps.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="relative p-7 rounded-3xl bg-card border border-border">
                <span className="absolute top-5 right-6 text-5xl font-extrabold text-muted/60">{i + 1}</span>
                <span className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><s.icon className="w-6 h-6" /></span>
                <h3 className="font-semibold mt-4">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <FAQ />
    </div>
  );
}
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { messengerLink, telLink, SITE } from "@/lib/site";

export default function ContactCTA() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-[#0A0A0B] text-white px-6 sm:px-16 py-16 sm:py-24 text-center"
      >
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-10 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        <div className="relative">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance">Looking for a gadget?</h2>
          <p className="text-white/70 text-lg mt-5 max-w-xl mx-auto">Tell us what you need and our team will help you find the perfect device — no account or checkout required.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-9">
            <a href={messengerLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3.5 rounded-2xl hover:opacity-90 transition">
              <MessageCircle className="w-5 h-5" /> Message on Messenger
            </a>
            <a href={telLink()} className="inline-flex items-center gap-2 bg-white text-[#0A0A0B] font-semibold px-6 py-3.5 rounded-2xl hover:opacity-90 transition">
              <Phone className="w-5 h-5" /> Call Us
            </a>
            <Link to="/branches" className="inline-flex items-center gap-2 border border-white/30 font-semibold px-6 py-3.5 rounded-2xl hover:bg-white/10 transition">
              <MapPin className="w-5 h-5" /> Visit Branch
            </Link>
          </div>
          <p className="text-white/40 text-sm mt-6">Or call {SITE.phone} · We reply within minutes</p>
        </div>
      </motion.div>
    </section>
  );
}
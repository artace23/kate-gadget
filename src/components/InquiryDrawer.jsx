import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Phone, Send } from "lucide-react";
import { SITE, waLink, messengerLink, telLink } from "@/lib/site";

export default function InquiryDrawer({ open, onClose, productName }) {
  const text = productName
    ? `Hi! I'd like to inquire about the ${productName}.`
    : "Hi! I'd like to inquire about a gadget.";

  const options = [
    { label: "WhatsApp", desc: "Fastest reply", icon: MessageCircle, href: waLink(text), color: "bg-[#25D366]" },
    { label: "Messenger", desc: "Chat on Facebook", icon: Send, href: messengerLink(), color: "bg-[#0084FF]" },
    { label: "Call us", desc: SITE.phone, icon: Phone, href: telLink(), color: "bg-primary" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-md bg-card rounded-3xl shadow-2xl p-6 border border-border"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <button onClick={onClose} className="absolute right-4 top-4 p-2 rounded-full hover:bg-muted transition" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold tracking-tight">Inquire now</h3>
            <p className="text-muted-foreground text-sm mt-1">
              {productName ? `About ${productName}` : "Choose how you'd like to reach us"}
            </p>
            <div className="mt-5 space-y-3">
              {options.map((o) => (
                <a
                  key={o.label} href={o.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary hover:bg-muted/50 transition group"
                >
                  <span className={`w-11 h-11 rounded-xl ${o.color} text-white flex items-center justify-center shrink-0`}>
                    <o.icon className="w-5 h-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{o.label}</span>
                    <span className="block text-sm text-muted-foreground">{o.desc}</span>
                  </span>
                  <span className="text-muted-foreground group-hover:text-primary transition">→</span>
                </a>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-5 text-center">
              No account needed · We typically reply within minutes
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
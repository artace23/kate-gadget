import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Send, X, Plus } from "lucide-react";
import { waLink, messengerLink, telLink, SITE } from "@/lib/site";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const items = [
    { icon: MessageCircle, label: "WhatsApp", href: waLink(), color: "bg-[#25D366]" },
    { icon: Send, label: "Messenger", href: messengerLink(), color: "bg-[#0084FF]" },
    { icon: Phone, label: "Call", href: telLink(), color: "bg-primary" },
  ];
  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && items.map((it, i) => (
          <motion.a
            key={it.label} href={it.href} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.05 } }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="flex items-center gap-3"
          >
            <span className="text-sm font-medium bg-card border border-border px-3 py-1.5 rounded-lg shadow-sm">{it.label}</span>
            <span className={`w-12 h-12 rounded-full ${it.color} text-white flex items-center justify-center shadow-lg`}>
              <it.icon className="w-5 h-5" />
            </span>
          </motion.a>
        ))}
      </AnimatePresence>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Contact options"
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center hover:scale-105 transition"
      >
        <motion.span animate={{ rotate: open ? 45 : 0 }}>
          {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </motion.span>
      </button>
    </div>
  );
}
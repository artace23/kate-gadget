
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Send, Mail, MapPin, CheckCircle2 } from "lucide-react";

import { SITE, waLink, messengerLink, telLink } from "@/lib/site";
import { supabase } from "@/lib/supabase";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", product_name: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Please enter your name."); return; }
    setError(""); setSubmitting(true);
    try {
      const { error: insertError } = await supabase.from('inquiries').insert(form);
      if (insertError) throw insertError;
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again or message us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const channels = [
    { icon: MessageCircle, label: "WhatsApp", desc: "Fastest reply", href: waLink(), color: "bg-[#25D366]" },
    { icon: Send, label: "Messenger", desc: "Chat on Facebook", href: messengerLink(), color: "bg-[#0084FF]" },
    { icon: Phone, label: "Call us", desc: SITE.phone, href: telLink(), color: "bg-primary" },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Contact</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-2">Let's find your gadget</h1>
          <p className="text-muted-foreground mt-3 text-lg">Reach out any way you like — we typically reply within minutes.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-12">
          <div className="space-y-3">
            {channels.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-card hover:border-primary hover:shadow-md transition group">
                <span className={`w-12 h-12 rounded-xl ${c.color} text-white flex items-center justify-center shrink-0`}><c.icon className="w-5 h-5" /></span>
                <span className="flex-1">
                  <span className="block font-semibold">{c.label}</span>
                  <span className="block text-sm text-muted-foreground">{c.desc}</span>
                </span>
                <span className="text-muted-foreground group-hover:text-primary transition">→</span>
              </a>
            ))}
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3 text-sm">
              <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-primary" /> <a href={`mailto:${SITE.email}`} className="hover:text-primary">{SITE.email}</a></p>
              <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-primary" /> 3 branches across Metro City</p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                <CheckCircle2 className="w-14 h-14 text-primary mx-auto" />
                <h3 className="text-2xl font-bold mt-4">Thank you!</h3>
                <p className="text-muted-foreground mt-2">We've received your inquiry and will get back to you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <h3 className="text-xl font-bold">Send an inquiry</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name *" value={form.name} onChange={set("name")} placeholder="Your name" />
                  <Field label="Phone" value={form.phone} onChange={set("phone")} placeholder="Phone number" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email" type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" />
                  <Field label="Product of interest" value={form.product_name} onChange={set("product_name")} placeholder="e.g. Titan Pro Max" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Message</label>
                  <textarea value={form.message} onChange={set("message")} rows={4} placeholder="How can we help?" className="w-full px-4 py-3 rounded-2xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 transition resize-none" />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3.5 rounded-2xl hover:opacity-90 transition disabled:opacity-60">
                  {submitting ? "Sending..." : "Send inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input {...props} className="w-full px-4 py-3 rounded-2xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 transition" />
    </div>
  );
}
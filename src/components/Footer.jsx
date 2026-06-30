import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Zap, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { SITE, telLink } from "@/lib/site";
import { supabase } from "@/lib/supabase";

export default function Footer() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    supabase.from('categories').select('name').order('name', { ascending: true }).limit(5)
      .then(({ data }) => setCategories(data || []));
  }, []);

  return (
    <footer className="bg-[#0A0A0B] text-white/80 mt-24">
      <div className="max-w-7xl mx-auto px-5 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white">
            <span className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center">
              <img src="/logo.jpg" alt="Kate Gadgets Logo" className="w-full h-full object-cover" />
            </span>
            Kate<span className="text-primary">Gadgets</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Original gadgets, premium experience. Browse, compare and inquire — warranty and installment options available across all branches.
          </p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-primary flex items-center justify-center transition" aria-label="Social link">
                <Icon className="w-4 h-4 text-white" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[["Products", "/products"], ["Installment", "/installment"], ["Branches", "/branches"], ["About", "/about"], ["Contact", "/contact"]].map(([l, to]) => (
              <li key={to}><Link to={to} className="hover:text-primary transition">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h4>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.name}>
                <Link to={`/products?category=${encodeURIComponent(c.name)}`} className="hover:text-primary transition">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get in touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" /><a href={telLink()} className="hover:text-primary">{SITE.phone}</a></li>
            <li className="flex items-start gap-3"><Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" /><a href={`mailto:${SITE.email}`} className="hover:text-primary">{SITE.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" /><span>3 branches across Metro City</span></li>
          </ul>
          <div className="mt-5">
            <p className="text-xs uppercase tracking-wider text-white/40 mb-2">Payment partners</p>
            <div className="flex flex-wrap gap-2">
              {["Visa", "Mastercard", "GCash", "Installment"].map((p) => (
                <span key={p} className="text-xs px-2.5 py-1 rounded-lg bg-white/10">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/about" className="hover:text-white">Privacy</Link>
            <Link to="/about" className="hover:text-white">Terms</Link>
            <Link to="/contact" className="hover:text-white">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
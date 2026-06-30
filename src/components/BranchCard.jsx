import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export default function BranchCard({ branch, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-xl transition group"
    >
      <div className="aspect-[16/10] bg-[#F5F5F7] dark:bg-muted overflow-hidden">
        <img src={branch.image_url} alt={branch.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold">{branch.name}</h3>
        <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
          <li className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" /> {branch.address}</li>
          {branch.phone && <li className="flex items-start gap-3"><Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" /><a href={`tel:${branch.phone}`} className="hover:text-primary">{branch.phone}</a></li>}
          {branch.hours && <li className="flex items-start gap-3"><Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" /> {branch.hours}</li>}
        </ul>
        <a
          href={branch.map_url || `https://maps.google.com/?q=${encodeURIComponent(branch.address)}`}
          target="_blank" rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
        >
          View on map <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}
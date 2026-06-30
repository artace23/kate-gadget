
import React, { useEffect, useState } from "react";

import { Plus, Pencil, Trash2, X } from "lucide-react";
import { supabase } from "@/lib/supabase";

const EMPTY = { name: "", address: "", phone: "", hours: "", image_url: "", map_url: "" };

export default function Branches() {
  const [branches, setBranches] = useState([]);
  useEffect(() => {
    supabase.from('branches').select('*').then(({ data }) => setBranches(data || [])).catch(() => {});
  }, []);

  return (
    <div className="pt-28 sm:pt-32 pb-8">
      <div className="max-w-7xl mx-auto px-5">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Branches</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-2">Visit us in person</h1>
          <p className="text-muted-foreground mt-3 text-lg">Experience our gadgets first-hand. Our team is ready to help you find the right device.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {branches.map((b, i) => <BranchCard key={b.id} branch={b} index={i} />)}
        </div>
      </div>
    </div>
  );
}

function BranchCard({ branch: b }) {
  return (
    <div className="bg-card rounded-3xl border border-border overflow-hidden">
      {b.image_url && <img src={b.image_url} alt={b.name} className="w-full h-48 object-cover" />}
      <div className="p-6">
        <h2 className="font-bold text-lg">{b.name}</h2>
        <p className="text-sm text-muted-foreground mt-1">{b.address}</p>
        {b.phone && <p className="text-sm text-muted-foreground mt-1">{b.phone}</p>}
        {b.hours && <p className="text-sm text-muted-foreground">{b.hours}</p>}
        {b.map_url && (
          <a href={b.map_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm font-medium text-primary hover:underline">
            View on map →
          </a>
        )}
      </div>
    </div>
  );
}
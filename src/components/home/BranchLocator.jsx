
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { SectionHeader } from "@/components/Section";
import BranchCard from "@/components/BranchCard";
import { supabase } from "@/lib/supabase";

export default function BranchLocator() {
  const [branches, setBranches] = useState([]);
  useEffect(() => {
    supabase.from('branches').select('*').then(({ data }) => setBranches(data || [])).catch(() => {});
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader
        eyebrow="Branch locator" title="Visit us in person"
        subtitle="Experience the gadgets first-hand at any of our branches."
        action={
          <Link to="/branches" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
            All branches <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((b, i) => <BranchCard key={b.id} branch={b} index={i} />)}
      </div>
    </section>
  );
}
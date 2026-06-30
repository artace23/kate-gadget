
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/Skeletons";
import QuickView from "@/components/QuickView";
import InquiryDrawer from "@/components/InquiryDrawer";
import { supabase } from "@/lib/supabase";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A–Z" },
];

export default function Products() {
  const [products, setProducts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [quickView, setQuickView] = useState(null);
  const [inquiry, setInquiry] = useState({ open: false, product: null });

  const activeCat = params.get("category") || "All";

  useEffect(() => {
    Promise.all([
      supabase.from('products').select('*'),
      supabase.from('categories').select('*').order('name', { ascending: true })
    ]).then(([prodRes, catRes]) => {
      setProducts(prodRes.data || []);
      setCategories(catRes.data || []);
    }).catch(() => {
      setProducts([]);
      setCategories([]);
    });
  }, []);

  const setCat = (c) => {
    const next = new URLSearchParams(params);
    if (c === "All") next.delete("category"); else next.set("category", c);
    setParams(next);
  };

  const filtered = useMemo(() => {
    if (!products) return [];
    let list = [...products];
    if (activeCat !== "All") list = list.filter((p) => p.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || (p.brand || "").toLowerCase().includes(q));
    }
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }, [products, activeCat, search, sort]);

  const openInquiry = (p) => { setQuickView(null); setInquiry({ open: true, product: p }); };

  return (
    <div className="pt-28 sm:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Catalog</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-2">All Products</h1>
          <p className="text-muted-foreground mt-3 text-lg">Browse our full range of original gadgets. Inquire on any product — no checkout required.</p>
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or brand..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-border bg-card outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
            </div>
            <div className="relative">
              <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <select
                value={sort} onChange={(e) => setSort(e.target.value)}
                className="appearance-none pl-11 pr-10 py-3 rounded-2xl border border-border bg-card outline-none focus:ring-2 focus:ring-primary/40 transition cursor-pointer w-full sm:w-auto"
              >
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {["All", ...categories.map((c) => c.name)].map((c) => (
              <button
                key={c} onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition border ${
                  activeCat === c ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-muted"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10">
          {products === null ? (
            <ProductGridSkeleton count={8} />
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-lg font-medium">No products found</p>
              <p className="text-muted-foreground mt-1">Try a different category or search term.</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-5">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickView} onInquire={openInquiry} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <QuickView product={quickView} onClose={() => setQuickView(null)} onInquire={openInquiry} />
      <InquiryDrawer open={inquiry.open} productName={inquiry.product?.name} onClose={() => setInquiry({ open: false, product: null })} />
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import { Plus, Pencil, Trash2, X, Upload } from "lucide-react";
import { CATEGORIES } from "@/lib/site";
import { formatPrice } from "@/lib/site";

const EMPTY = {
  name: "", slug: "", category: "Smartphones", brand: "", price: "", old_price: "",
  image_url: "", short_description: "", storage: "", ram: "", specs: [],
  availability: "In Stock", featured: false, hot_deal: false,
};

const AVAIL = ["In Stock", "Limited Stock", "Out of Stock"];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [specsInput, setSpecsInput] = useState("");
  const [imageUploading, setImageUploading] = useState(false);

  const [categories, setCategories] = useState([]);

  const load = () => {
    setLoading(true);
    Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }).limit(200),
      supabase.from('categories').select('*').order('name', { ascending: true })
    ])
      .then(([productsRes, catsRes]) => {
        setProducts(productsRes.data || []);
        setCategories(catsRes.data || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const open = (mode, data = EMPTY) => {
    setModal({ mode, data: { ...EMPTY, ...data } });
    setSpecsInput((data.specs || []).join("\n"));
  };

  const set = (k) => (e) => setModal((m) => ({ ...m, data: { ...m.data, [k]: e.target.value } }));
  const setCheck = (k) => (e) => setModal((m) => ({ ...m, data: { ...m.data, [k]: e.target.checked } }));

  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageUploading(true);
    try {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from('product-images').upload(fileName, file);
      if (error) {
        alert("Image upload failed: " + error.message);
        return;
      }
      const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(fileName);
      setModal((m) => ({ ...m, data: { ...m.data, image_url: publicUrl } }));
    } catch (err) {
      alert("Unexpected error: " + err.message);
    } finally {
      setImageUploading(false);
    }
  };

  const save = async () => {
    setSaving(true);
    try {
      const d = {
        ...modal.data,
        price: Number(modal.data.price) || 0,
        old_price: modal.data.old_price ? Number(modal.data.old_price) : null,
        specs: specsInput.split("\n").map((s) => s.trim()).filter(Boolean),
        slug: modal.data.slug || modal.data.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      };
      
      let res;
      if (modal.mode === "edit") {
        res = await supabase.from('products').update(d).eq('id', modal.data.id);
      } else {
        res = await supabase.from('products').insert(d);
      }

      if (res.error) {
        alert("Failed to save product: " + res.error.message);
        return;
      }

      setModal(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await supabase.from('products').delete().eq('id', id);
    load();
  };

  const stockColor = { "In Stock": "text-emerald-600", "Limited Stock": "text-amber-600", "Out of Stock": "text-red-600" };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Products</h1>
        <button onClick={() => open("add")} className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(6)].map((_, i) => <div key={i} className="h-28 rounded-2xl bg-white dark:bg-card animate-pulse" />)}</div>
      ) : (
        <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/40">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Product</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-medium">Price</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Stock</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-muted/20 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.image_url && <img src={p.image_url} alt={p.name} className="w-10 h-10 rounded-xl object-cover bg-muted shrink-0" />}
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{p.category}</td>
                  <td className="px-4 py-3 font-semibold">{formatPrice(p.price)}</td>
                  <td className={`px-4 py-3 font-medium hidden md:table-cell ${stockColor[p.availability]}`}>{p.availability}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => open("edit", p)} className="p-2 rounded-lg hover:bg-muted transition"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => remove(p.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && <p className="text-center text-muted-foreground py-12">No products yet. Add your first one!</p>}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto bg-black/40 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white dark:bg-card rounded-3xl shadow-2xl my-8 border border-border">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="text-lg font-bold">{modal.mode === "add" ? "Add Product" : "Edit Product"}</h2>
              <button onClick={() => setModal(null)} className="p-2 rounded-xl hover:bg-muted"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Product Name *" value={modal.data.name} onChange={set("name")} />
                <Field label="Brand" value={modal.data.brand} onChange={set("brand")} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Category</label>
                  <select value={modal.data.category} onChange={set("category")} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="">Select Category</option>
                    {categories.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Availability</label>
                  <select value={modal.data.availability} onChange={set("availability")} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40">
                    {AVAIL.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Price (₱) *" type="number" value={modal.data.price} onChange={set("price")} />
                <Field label="Old Price (₱)" type="number" value={modal.data.old_price || ""} onChange={set("old_price")} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Storage (e.g. 256GB)" value={modal.data.storage || ""} onChange={set("storage")} />
                <Field label="RAM (e.g. 8GB)" value={modal.data.ram || ""} onChange={set("ram")} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Short Description</label>
                <textarea value={modal.data.short_description || ""} onChange={set("short_description")} rows={2} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Key Specs (one per line)</label>
                <textarea value={specsInput} onChange={(e) => setSpecsInput(e.target.value)} rows={4} placeholder={"6.7-inch OLED display\n12MP triple camera\n5000mAh battery"} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 resize-none font-mono text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Product Image</label>
                <div className="flex items-center gap-3">
                  {modal.data.image_url && <img src={modal.data.image_url} alt="preview" className="w-16 h-16 rounded-xl object-cover bg-muted" />}
                  <label className="inline-flex items-center gap-2 cursor-pointer px-4 py-2.5 rounded-xl border border-border hover:bg-muted transition text-sm font-medium">
                    <Upload className="w-4 h-4" /> {imageUploading ? "Uploading..." : "Upload image"}
                    <input type="file" accept="image/*" className="hidden" onChange={uploadImage} disabled={imageUploading} />
                  </label>
                </div>
                <input value={modal.data.image_url || ""} onChange={set("image_url")} placeholder="Or paste image URL" className="mt-2 w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 text-sm" />
              </div>
              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input type="checkbox" checked={!!modal.data.featured} onChange={setCheck("featured")} className="rounded" /> Featured
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input type="checkbox" checked={!!modal.data.hot_deal} onChange={setCheck("hot_deal")} className="rounded" /> Hot Deal
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
              <button onClick={() => setModal(null)} className="px-5 py-2.5 rounded-xl border border-border hover:bg-muted transition text-sm font-medium">Cancel</button>
              <button onClick={save} disabled={saving} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition disabled:opacity-60">
                {saving ? "Saving..." : modal.mode === "add" ? "Add Product" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input {...props} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 transition" />
    </div>
  );
}
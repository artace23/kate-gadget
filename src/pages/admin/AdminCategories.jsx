import React, { useState, useEffect } from "react";
import { Pencil, X, Check, Upload, Trash2, Plus } from "lucide-react";
import { supabase } from "@/lib/supabase";

const EMPTY_CAT = { name: "", tagline: "", image_url: "" };

export default function AdminCategories() {
  const [cats, setCats] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const load = () => {
    setLoading(true);
    supabase.from('categories').select('*').order('created_at', { ascending: true })
      .then(({ data }) => setCats(data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const startEdit = (c) => setEditing({ ...c, tagline: c.description || "" });
  const startAdd = () => setEditing({ ...EMPTY_CAT, isNew: true });
  const set = (k) => (e) => setEditing((prev) => ({ ...prev, [k]: e.target.value }));

  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageUploading(true);
    try {
      const ext = file.name.split('.').pop();
      const fileName = `cat_${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from('product-images').upload(fileName, file);
      if (error) {
        alert("Upload failed: " + error.message);
        return;
      }
      const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(fileName);
      setEditing((m) => ({ ...m, image_url: publicUrl }));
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
        name: editing.name,
        description: editing.tagline,
        image_url: editing.image_url,
      };
      
      let res;
      if (editing.isNew) {
        res = await supabase.from('categories').insert(d);
      } else {
        res = await supabase.from('categories').update(d).eq('id', editing.id);
      }

      if (res.error) {
        alert("Failed to save category: " + res.error.message);
        return;
      }

      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this category? This might affect products linked to it.")) return;
    await supabase.from('categories').delete().eq('id', id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage categories in the database.</p>
        </div>
        <button onClick={startAdd} className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition">
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(3)].map((_, i) => <div key={i} className="h-48 rounded-2xl bg-white dark:bg-card animate-pulse" />)}</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cats.map((c) => (
            <div key={c.id} className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
              <div className="relative h-36">
                {c.image_url ? (
                  <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">No image</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <p className="font-bold">{c.name}</p>
                  <p className="text-xs opacity-80">{c.description}</p>
                </div>
              </div>
              <div className="p-4 flex items-center justify-end gap-2 mt-auto">
                <button onClick={() => startEdit(c)} className="p-2 rounded-lg hover:bg-muted transition text-foreground"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => remove(c.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
          {cats.length === 0 && <div className="col-span-full py-12 text-center text-muted-foreground bg-white dark:bg-card rounded-2xl border border-border">No categories found.</div>}
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="text-lg font-bold">{editing.isNew ? "Add Category" : "Edit Category"}</h2>
              <button onClick={() => setEditing(null)} className="p-2 rounded-xl hover:bg-muted"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <Field label="Category Name *" value={editing.name} onChange={set("name")} />
              <Field label="Description (Tagline)" value={editing.tagline} onChange={set("tagline")} />
              <div>
                <label className="block text-sm font-medium mb-1.5">Cover Image</label>
                <div className="flex items-center gap-3">
                  {editing.image_url && <img src={editing.image_url} alt="preview" className="w-16 h-16 rounded-xl object-cover bg-muted shrink-0" />}
                  <label className="inline-flex items-center gap-2 cursor-pointer px-4 py-2.5 rounded-xl border border-border hover:bg-muted transition text-sm font-medium">
                    <Upload className="w-4 h-4" /> {imageUploading ? "Uploading..." : "Upload image"}
                    <input type="file" accept="image/*" className="hidden" onChange={uploadImage} disabled={imageUploading} />
                  </label>
                </div>
                <input value={editing.image_url} onChange={set("image_url")} placeholder="Or paste image URL" className="mt-2 w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 text-sm" />
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
              <button onClick={() => setEditing(null)} className="px-5 py-2.5 rounded-xl border border-border hover:bg-muted text-sm font-medium">Cancel</button>
              <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-50">
                <Check className="w-4 h-4" /> {saving ? "Saving..." : "Save"}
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
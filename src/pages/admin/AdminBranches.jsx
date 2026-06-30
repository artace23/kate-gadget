
import React, { useEffect, useState } from "react";

import { Plus, Pencil, Trash2, X, MapPin } from "lucide-react";
import { supabase } from "@/lib/supabase";

const EMPTY = { name: "", address: "", phone: "", hours: "", image_url: "", map_url: "" };

export default function AdminBranches() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    supabase.from('branches').select('*').then(({ data }) => setBranches(data || [])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const open = (mode, data = EMPTY) => setModal({ mode, data: { ...EMPTY, ...data } });
  const set = (k) => (e) => setModal((m) => ({ ...m, data: { ...m.data, [k]: e.target.value } }));

  const save = async () => {
    setSaving(true);
    try {
      if (modal.mode === "edit") {
        await supabase.from('branches').update(modal.data).eq('id', modal.data.id);
      } else {
        await supabase.from('branches').insert(modal.data);
      }
      setModal(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this branch?")) return;
    await supabase.from('branches').delete().eq('id', id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Branches</h1>
        <button onClick={() => open("add")} className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition">
          <Plus className="w-4 h-4" /> Add Branch
        </button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(3)].map((_, i) => <div key={i} className="h-36 rounded-2xl bg-white dark:bg-card animate-pulse" />)}</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map((b) => (
            <div key={b.id} className="bg-white dark:bg-card rounded-2xl border border-border p-5">
              {b.image_url && <img src={b.image_url} alt={b.name} className="w-full h-32 object-cover rounded-xl mb-4 bg-muted" />}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{b.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />{b.address}</p>
                  {b.phone && <p className="text-sm text-muted-foreground mt-1">{b.phone}</p>}
                  {b.hours && <p className="text-sm text-muted-foreground">{b.hours}</p>}
                </div>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => open("edit", b)} className="p-2 rounded-lg hover:bg-muted transition"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => remove(b.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
          {branches.length === 0 && <p className="text-muted-foreground col-span-3 py-12 text-center">No branches yet.</p>}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-card rounded-3xl shadow-2xl border border-border">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="text-lg font-bold">{modal.mode === "add" ? "Add Branch" : "Edit Branch"}</h2>
              <button onClick={() => setModal(null)} className="p-2 rounded-xl hover:bg-muted"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <Field label="Branch Name *" value={modal.data.name} onChange={set("name")} />
              <Field label="Address *" value={modal.data.address} onChange={set("address")} />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Phone" value={modal.data.phone || ""} onChange={set("phone")} />
                <Field label="Hours (e.g. Mon–Sat 9AM–7PM)" value={modal.data.hours || ""} onChange={set("hours")} />
              </div>
              <Field label="Image URL" value={modal.data.image_url || ""} onChange={set("image_url")} placeholder="https://..." />
              <Field label="Google Maps URL" value={modal.data.map_url || ""} onChange={set("map_url")} placeholder="https://maps.google.com/..." />
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
              <button onClick={() => setModal(null)} className="px-5 py-2.5 rounded-xl border border-border hover:bg-muted transition text-sm font-medium">Cancel</button>
              <button onClick={save} disabled={saving} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition disabled:opacity-60">
                {saving ? "Saving..." : modal.mode === "add" ? "Add Branch" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, placeholder, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input placeholder={placeholder} {...props} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 transition" />
    </div>
  );
}
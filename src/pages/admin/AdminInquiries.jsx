
import React, { useEffect, useState } from "react";

import { MessageCircle, Phone, Trash2 } from "lucide-react";
import { waLink } from "@/lib/site";
import moment from "moment";
import { supabase } from "@/lib/supabase";

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    supabase.from('inquiries').select('*').order('created_at', { ascending: false }).limit(200)
      .then(({ data }) => setInquiries(data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this inquiry?")) return;
    await supabase.from('inquiries').delete().eq('id', id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Inquiries</h1>
        <span className="text-sm text-muted-foreground">{inquiries.length} total</span>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-20 rounded-2xl bg-white dark:bg-card animate-pulse" />)}</div>
      ) : inquiries.length === 0 ? (
        <p className="text-center text-muted-foreground py-20">No inquiries yet.</p>
      ) : (
        <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/40">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Customer</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Product</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Message</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Date</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-muted/20 transition">
                  <td className="px-4 py-3">
                    <p className="font-medium">{inq.name}</p>
                    {inq.email && <p className="text-muted-foreground text-xs">{inq.email}</p>}
                    {inq.phone && <p className="text-muted-foreground text-xs">{inq.phone}</p>}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{inq.product_name || "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground max-w-xs truncate hidden lg:table-cell">{inq.message || "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs hidden md:table-cell">{moment(inq.created_at).fromNow()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {inq.phone && (
                        <a href={waLink(`Hi ${inq.name}! Following up on your inquiry${inq.product_name ? ` about ${inq.product_name}` : ""}.`)} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-[#25D366]/10 text-[#25D366] transition" title="WhatsApp">
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      )}
                      {inq.phone && (
                        <a href={`tel:${inq.phone}`} className="p-2 rounded-lg hover:bg-muted transition" title="Call"><Phone className="w-4 h-4" /></a>
                      )}
                      <button onClick={() => remove(inq.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
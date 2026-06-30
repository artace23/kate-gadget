
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      sessionStorage.setItem("admin_auth", "1");
      navigate("/admin/products");
    } catch (err) {
      setError(err.message || "Incorrect email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-background dark:to-background px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-primary items-center justify-center mb-4 shadow-lg shadow-primary/30">
            <Heart className="w-8 h-8 text-white" fill="white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Access</h1>
          <p className="text-muted-foreground text-sm mt-1">Kate Original Gadgets</p>
        </div>
        <form onSubmit={submit} className="bg-white dark:bg-card rounded-3xl border border-border shadow-xl p-7 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Admin Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder="admin@example.com"
                className="w-full px-4 py-3 pl-10 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 transition"
                autoFocus
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Admin Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                placeholder="Enter password"
                className="w-full px-4 py-3 pl-10 pr-11 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
              <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition disabled:opacity-60">
            {loading ? "Signing In..." : "Sign In"}
          </button>
          <a href="/" className="block text-center text-sm text-muted-foreground hover:text-primary transition mt-1">← Back to site</a>
        </form>
      </div>
    </div>
  );
}
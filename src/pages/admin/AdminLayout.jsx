import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Package, MapPin, MessageSquare, X, Menu, Zap, Home, Tag, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

const links = [
  { to: "/admin/products", icon: Package, label: "Products" },
  { to: "/admin/branches", icon: MapPin, label: "Branches" },
  { to: "/admin/categories", icon: Tag, label: "Categories" },
  { to: "/admin/inquiries", icon: MessageSquare, label: "Inquiries" },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Simple session guard
  if (!sessionStorage.getItem("admin_auth")) {
    navigate("/admin/login");
    return null;
  }

  const logout = async () => { 
    await supabase.auth.signOut();
    sessionStorage.removeItem("admin_auth"); 
    navigate("/admin/login"); 
  };

  return (
    <div className="min-h-screen flex bg-[#F5F5F7] dark:bg-background">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-card border-r border-border flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <div className="flex items-center gap-2 px-6 h-16 border-b border-border shrink-0">
          <img src="/logo.jpg" alt="Logo" className="w-6 h-6 object-cover rounded" />
          <span className="font-bold text-sm">Kate Admin</span>
          <button onClick={() => setOpen(false)} className="ml-auto lg:hidden p-1 rounded-lg hover:bg-muted"><X className="w-4 h-4" /></button>
        </div>
        <nav className="p-3 flex-1 space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>
              <Icon className="w-4 h-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-border space-y-1">
          <NavLink to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-muted transition">
            <Home className="w-4 h-4" /> Back to site
          </NavLink>
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-muted transition text-red-500">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {open && <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <header className="h-16 bg-white dark:bg-card border-b border-border px-5 flex items-center lg:hidden">
          <button onClick={() => setOpen(true)} className="p-2 rounded-xl hover:bg-muted"><Menu className="w-5 h-5" /></button>
          <span className="font-bold ml-3">Kate Admin</span>
        </header>
        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
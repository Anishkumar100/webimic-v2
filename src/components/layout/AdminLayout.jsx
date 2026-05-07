import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Users, BarChart3, Settings, ChevronLeft, LogOut, Menu, X } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import logoPath from "@assets/webimic-logo_1778192448869.png";

const adminNav = [
  { icon: LayoutDashboard, label: "Overview",   href: "/admin" },
  { icon: Users,           label: "Users",      href: "/admin/users" },
  { icon: BarChart3,       label: "Analytics",  href: "/admin/analytics" },
  { icon: Settings,        label: "Settings",   href: "/admin/settings" },
];

function NavItem({ icon: Icon, label, href, onClick }) {
  const [location] = useLocation();
  const isActive = href === "/admin" ? location === "/admin" : location.startsWith(href);
  return (
    <Link href={href} onClick={onClick}>
      <div className={`flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm cursor-pointer transition-all ${
        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-white/5"
      }`}>
        <Icon size={16} className="shrink-0" />
        <span>{label}</span>
      </div>
    </Link>
  );
}

function SidebarContent({ onClose }) {
  const { user, logout } = useAuthStore();
  return (
    <>
      <div className="flex items-center justify-between h-14 px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <img src={logoPath} alt="Webimic" className="h-6 w-auto" />
          <span className="text-sm font-semibold text-foreground">Webimic</span>
          <span className="ml-1 px-1.5 py-0.5 text-[9px] font-bold bg-destructive/20 text-destructive rounded uppercase tracking-wider">Admin</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground lg:hidden">
            <X size={16} />
          </button>
        )}
      </div>
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {adminNav.map((item) => <NavItem key={item.href} {...item} onClick={onClose} />)}
      </nav>
      <div className="px-3 py-3 border-t border-sidebar-border space-y-2">
        <Link href="/dashboard">
          <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer rounded-lg hover:bg-white/5">
            <ChevronLeft size={13} /> Back to app
          </div>
        </Link>
        <div className="flex items-center gap-2 px-2 py-2 rounded-lg bg-white/5">
          <div className="w-7 h-7 rounded-full bg-destructive/20 flex items-center justify-center text-xs font-semibold text-destructive shrink-0">
            {user?.name?.[0] ?? "A"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-foreground truncate">{user?.name ?? "Admin"}</p>
            <p className="text-[10px] text-muted-foreground">Administrator</p>
          </div>
          <button onClick={logout} className="p-1 text-muted-foreground hover:text-foreground">
            <LogOut size={13} />
          </button>
        </div>
      </div>
    </>
  );
}

export default function AdminLayout({ children }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentPage = adminNav.find((n) => n.href === "/admin" ? location === "/admin" : location.startsWith(n.href));

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside className="hidden lg:flex w-[220px] flex-col h-full bg-sidebar border-r border-sidebar-border shrink-0">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.aside initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-[220px] bg-sidebar border-r border-sidebar-border z-50 flex flex-col lg:hidden">
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="flex items-center h-14 px-4 sm:px-6 border-b border-border bg-background/80 backdrop-blur-sm shrink-0 gap-3">
          <button className="lg:hidden p-2 text-muted-foreground hover:text-foreground" onClick={() => setMobileOpen(true)}>
            <Menu size={18} />
          </button>
          <h1 className="text-sm font-semibold text-foreground">{currentPage?.label ?? "Admin"}</h1>
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-destructive/10 text-destructive rounded uppercase tracking-wider">Admin Panel</span>
        </header>
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div key={location} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="min-h-full">
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

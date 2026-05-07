import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, ScanLine, FolderOpen, Palette, FileText,
  Settings, ChevronLeft, ChevronRight, LogOut, X, Menu
} from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useAuthStore } from "@/stores/useAuthStore";
import logoPath from "@assets/webimic-logo_1778192448869.png";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard",  href: "/dashboard" },
  { icon: ScanLine,        label: "New Scan",   href: "/dashboard/scan" },
  { icon: FolderOpen,      label: "Projects",   href: "/dashboard/projects" },
  { icon: Palette,         label: "Tokens",     href: "/dashboard/tokens" },
  { icon: FileText,        label: "Reports",    href: "/dashboard/reports" },
  { icon: Settings,        label: "Settings",   href: "/dashboard/settings" },
];

function NavItem({ icon: Icon, label, href, collapsed, onClick }) {
  const [location] = useLocation();
  const isActive = href === "/dashboard"
    ? location === "/dashboard"
    : location.startsWith(href);

  return (
    <Link href={href} onClick={onClick}>
      <motion.div
        whileHover={{ x: collapsed ? 0 : 2 }}
        className={`flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm cursor-pointer transition-all ${
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
        }`}
        title={collapsed ? label : undefined}
      >
        <Icon size={16} className="shrink-0" />
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.15 }}
              className="truncate whitespace-nowrap overflow-hidden"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}

/* Mobile overlay sidebar */
export function MobileSidebar({ open, onClose }) {
  const { user, logout } = useAuthStore();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 w-[220px] bg-sidebar border-r border-sidebar-border z-50 flex flex-col lg:hidden"
          >
            <div className="flex items-center justify-between h-14 px-4 border-b border-sidebar-border">
              <div className="flex items-center gap-2">
                <img src={logoPath} alt="Webimic" className="h-6 w-auto" />
                <span className="text-sm font-semibold text-foreground">Webimic</span>
              </div>
              <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground">
                <X size={16} />
              </button>
            </div>
            <nav className="flex-1 px-2 py-3 space-y-0.5">
              {navItems.map((item) => (
                <NavItem key={item.href} {...item} collapsed={false} onClick={onClose} />
              ))}
            </nav>
            <div className="px-3 py-3 border-t border-sidebar-border">
              <div className="flex items-center gap-2 px-2 py-2 rounded-lg bg-white/5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-semibold text-white shrink-0">
                  {user?.name?.[0] ?? "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{user?.name ?? "User"}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{user?.plan ?? "free"} plan</p>
                </div>
                <button onClick={logout} className="p-1 text-muted-foreground hover:text-foreground">
                  <LogOut size={13} />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* Desktop sidebar */
export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 60 : 220 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="relative hidden lg:flex flex-col h-full bg-sidebar border-r border-sidebar-border shrink-0 overflow-hidden"
    >
      <div className="flex items-center h-14 px-3 border-b border-sidebar-border">
        {sidebarCollapsed ? (
          <img src={logoPath} alt="Webimic" className="h-6 w-auto mx-auto" />
        ) : (
          <AnimatePresence initial={false}>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 flex-1 min-w-0"
            >
              <img src={logoPath} alt="Webimic" className="h-6 w-auto shrink-0" />
              <span className="text-sm font-semibold text-foreground truncate">Webimic</span>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {navItems.map((item) => (
          <NavItem key={item.href} {...item} collapsed={sidebarCollapsed} />
        ))}
      </nav>

      {!sidebarCollapsed && (
        <div className="px-3 py-3 border-t border-sidebar-border">
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg bg-white/5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-semibold text-white shrink-0">
              {user?.name?.[0] ?? "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground truncate">{user?.name ?? "User"}</p>
              <p className="text-[10px] text-muted-foreground truncate">{user?.plan ?? "free"} plan</p>
            </div>
            <button onClick={logout} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <LogOut size={13} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all z-10 shadow-md"
      >
        {sidebarCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>
  );
}

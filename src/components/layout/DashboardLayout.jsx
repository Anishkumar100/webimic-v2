import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Search, ChevronDown, Shield, Menu } from "lucide-react";
import Sidebar, { MobileSidebar } from "./Sidebar";
import { useUIStore } from "@/stores/useUIStore";
import { useAuthStore } from "@/stores/useAuthStore";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/dashboard/scan": "New Scan",
  "/dashboard/projects": "Projects",
  "/dashboard/tokens": "Design Tokens",
  "/dashboard/reports": "Reports",
  "/dashboard/settings": "Profile Settings",
};

export default function DashboardLayout({ children }) {
  const { notifications } = useUIStore();
  const { user } = useAuthStore();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const title = Object.entries(pageTitles).find(([k]) =>
    k === "/dashboard" ? location === "/dashboard" : location.startsWith(k)
  )?.[1] ?? "Dashboard";

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="flex items-center gap-3 h-14 px-4 sm:px-6 border-b border-border bg-background/80 backdrop-blur-sm shrink-0">
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={18} />
          </button>

          <div className="flex-1 flex items-center gap-3 min-w-0">
            <span className="text-sm font-semibold text-foreground hidden sm:block">{title}</span>
            <div className="relative hidden md:block">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search projects..."
                className="w-48 lg:w-56 pl-8 pr-3 py-1.5 text-xs bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/admin">
              <button className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-white/5">
                <Shield size={12} />
                <span className="hidden md:inline">Admin</span>
              </button>
            </Link>
            <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
              <Bell size={15} />
              {unread > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              )}
            </button>
            <button className="flex items-center gap-1.5 p-1 rounded-lg hover:bg-white/5 transition-colors">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-[10px] font-semibold text-white">
                {user?.name?.[0] ?? "U"}
              </div>
              <ChevronDown size={11} className="text-muted-foreground hidden sm:block" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="min-h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ScanLine, TrendingUp, Layers, Clock, Plus, ExternalLink,
  MoreHorizontal, CheckCircle, ArrowUpRight, Zap, FolderOpen, Palette, FileText
} from "lucide-react";
import { useScanStore } from "@/stores/useScanStore";
import { useAuthStore } from "@/stores/useAuthStore";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

import heroBrowserSketch from "@assets/hero-browser-sketch_1778192448871.jpeg";
import featurePdf        from "@assets/feature-pdf-spread_1778192448871.jpeg";
import featureBAImg      from "@assets/feature-before-after_1778192448871.jpeg";

function ScoreRing({ score, size = 44 }) {
  const r = size / 2 - 4;
  const c = 2 * Math.PI * r;
  const color = score >= 90 ? "hsl(142 71% 45%)" : score >= 75 ? "hsl(var(--primary))" : "hsl(45 93% 47%)";
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 absolute">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="3"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (score/100)*c} />
      </svg>
      <span className="text-[10px] font-bold text-foreground relative z-10">{score}</span>
    </div>
  );
}

const quickActions = [
  { icon: ScanLine, label: "New Scan",      href: "/dashboard/scan",     desc: "Analyze any website" },
  { icon: FolderOpen, label: "Projects",    href: "/dashboard/projects", desc: "View all scanned sites" },
  { icon: Palette, label: "Token Library",  href: "/dashboard/tokens",   desc: "Browse design tokens" },
  { icon: FileText, label: "Reports",       href: "/dashboard/reports",  desc: "Export documentation" },
];

const timeAgo = (iso) => {
  const s = Math.round((Date.now() - new Date(iso)) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.round(s/60)}m ago`;
  if (s < 86400) return `${Math.round(s/3600)}h ago`;
  return `${Math.round(s/86400)}d ago`;
};

export default function DashboardHome() {
  const { projects } = useScanStore();
  const { user } = useAuthStore();
  const [hovered, setHovered] = useState(null);

  const stats = [
    { label: "Total Scans",      value: projects.length, icon: ScanLine,    change: "+2 this week" },
    { label: "Avg Score",        value: Math.round(projects.reduce((a,p)=>a+p.score,0)/Math.max(projects.length,1)), icon: TrendingUp, suffix: "", change: "+3pts" },
    { label: "Tokens Saved",     value: projects.reduce((a,p)=>a+(p.colorTokens?.length??0),0), icon: Layers, change: "all projects" },
    { label: "Scans This Month", value: projects.filter(p=>new Date(p.scannedAt)>new Date(Date.now()-30*86400000)).length, icon: Clock, change: "last 30d" },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground mb-1">
            {greeting}, {user?.name?.split(" ")[0] ?? "there"} 👋
          </h1>
          <p className="text-sm text-muted-foreground">Here's an overview of your design intelligence workspace.</p>
        </div>
        <Link href="/dashboard/scan">
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary hover:opacity-90 whitespace-nowrap self-start sm:self-auto">
            <Plus size={14} /> New scan
          </motion.button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <s.icon size={14} className="text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              <AnimatedCounter end={s.value} />{s.suffix}
            </div>
            <p className="text-[10px] text-muted-foreground">{s.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-3">Quick actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action, i) => (
            <Link key={action.href} href={action.href}>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                whileHover={{ y: -2, scale: 1.01 }}
                className="p-4 bg-card border border-border rounded-xl cursor-pointer hover:border-primary/40 transition-all group">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <action.icon size={15} className="text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground mb-0.5">{action.label}</p>
                <p className="text-xs text-muted-foreground">{action.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent projects */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground">Recent Projects</h2>
            <Link href="/dashboard/projects">
              <span className="text-xs text-primary hover:underline cursor-pointer">View all</span>
            </Link>
          </div>
          <div className="space-y-2">
            {projects.slice(0, 4).map((project, i) => (
              <motion.div key={project.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                onHoverStart={() => setHovered(project.id)} onHoverEnd={() => setHovered(null)}
                className="group flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all">
                <div className="w-10 h-10 rounded-lg bg-muted overflow-hidden shrink-0">
                  <img src={project.thumbnail} alt={project.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-foreground truncate">{project.name}</span>
                    <span className={`hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                      project.status === "completed" ? "text-green-400 bg-green-400/10" : "text-primary bg-primary/10"
                    }`}>
                      <CheckCircle size={8} /> {project.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{project.url}</p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  {project.colorTokens?.slice(0,4).map((c,j) => (
                    <div key={j} className="w-3.5 h-3.5 rounded-full border border-border/50" style={{ background: c }} />
                  ))}
                </div>
                <ScoreRing score={project.score} />
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: hovered === project.id ? 1 : 0 }}>
                  <Link href={`/dashboard/project/${project.id}`}>
                    <button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all">
                      <ExternalLink size={13} />
                    </button>
                  </Link>
                </motion.div>
              </motion.div>
            ))}
            {projects.length === 0 && (
              <div className="py-12 text-center border border-dashed border-border rounded-xl">
                <ScanLine size={28} className="text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-3">No scans yet</p>
                <Link href="/dashboard/scan">
                  <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm mx-auto">
                    <Plus size={13} /> New scan
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Side widgets */}
        <div className="space-y-4">
          {/* Dashboard preview card */}
          <div className="p-4 bg-card border border-border rounded-2xl overflow-hidden">
            <h3 className="text-xs font-semibold text-foreground mb-3">Last scan preview</h3>
            <div className="rounded-xl overflow-hidden border border-border aspect-video mb-3">
              <img src={projects[0]?.thumbnail ?? heroBrowserSketch} alt="Preview" className="w-full h-full object-cover" />
            </div>
            {projects[0] && (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-foreground">{projects[0].name}</p>
                  <p className="text-[10px] text-muted-foreground">{timeAgo(projects[0].scannedAt)}</p>
                </div>
                <Link href={`/dashboard/project/${projects[0].id}`}>
                  <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                    View <ArrowUpRight size={11} />
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* PDF preview */}
          <div className="p-4 bg-card border border-border rounded-2xl overflow-hidden">
            <h3 className="text-xs font-semibold text-foreground mb-3">Latest report</h3>
            <div className="rounded-xl overflow-hidden border border-border aspect-video mb-3">
              <img src={featurePdf} alt="Report" className="w-full h-full object-cover" />
            </div>
            <Link href="/dashboard/reports">
              <button className="w-full text-xs text-primary text-center hover:underline flex items-center justify-center gap-1">
                <FileText size={11} /> View all reports
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

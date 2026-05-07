import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Search, ScanLine, CheckCircle, ExternalLink, Grid3X3, List,
  MoreHorizontal, Trash2, Download, Clock, TrendingUp, Filter
} from "lucide-react";
import { useScanStore } from "@/stores/useScanStore";

import heroBrowserSketch from "@assets/hero-browser-sketch_1778192448871.jpeg";

const statusConfig = {
  completed: { label: "Completed", color: "text-green-400 bg-green-400/10" },
  scanning:  { label: "Scanning",  color: "text-primary bg-primary/10" },
  failed:    { label: "Failed",    color: "text-destructive bg-destructive/10" },
};

const timeAgo = (iso) => {
  const s = Math.round((Date.now() - new Date(iso)) / 1000);
  if (s < 3600) return `${Math.round(s/60)}m ago`;
  if (s < 86400) return `${Math.round(s/3600)}h ago`;
  return `${Math.round(s/86400)}d ago`;
};

function ScoreBar({ score }) {
  const color = score >= 90 ? "bg-green-400" : score >= 75 ? "bg-primary" : "bg-yellow-400";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div className={`h-full rounded-full ${color}`} initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
      </div>
      <span className="text-[10px] font-semibold text-foreground w-6">{score}</span>
    </div>
  );
}

function GridCard({ project, onMenu, menuOpen, onCloseMenu }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all group">
      <div className="relative aspect-video bg-muted overflow-hidden">
        <img src={project.thumbnail ?? heroBrowserSketch} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold ${statusConfig[project.status]?.color}`}>
            {statusConfig[project.status]?.label}
          </span>
          <div className="relative">
            <button onClick={(e) => { e.stopPropagation(); onMenu(); }}
              className="p-1.5 rounded-lg bg-black/40 text-white hover:bg-black/60 transition-colors">
              <MoreHorizontal size={13} />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
                  className="absolute bottom-8 right-0 z-20 w-36 bg-popover border border-border rounded-xl shadow-xl py-1">
                  <Link href={`/dashboard/project/${project.id}`}>
                    <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-white/5">
                      <ExternalLink size={11} /> View project
                    </button>
                  </Link>
                  <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-white/5">
                    <Download size={11} /> Export PDF
                  </button>
                  <div className="h-px bg-border mx-2 my-1" />
                  <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-destructive hover:bg-destructive/10">
                    <Trash2 size={11} /> Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-0.5 truncate">{project.name}</h3>
        <p className="text-xs text-muted-foreground truncate mb-3">{project.url}</p>
        <ScoreBar score={project.score} />
        <div className="flex items-center justify-between mt-3">
          <div className="flex gap-1">
            {project.colorTokens?.slice(0,5).map((c,i) => (
              <div key={i} className="w-4 h-4 rounded-full border border-border/50 shadow-sm" style={{ background: c }} title={c} />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Clock size={9} /> {timeAgo(project.scannedAt)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function ListRow({ project, index }) {
  return (
    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}
      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all group">
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-muted overflow-hidden shrink-0">
        <img src={project.thumbnail ?? heroBrowserSketch} alt={project.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-medium text-foreground truncate">{project.name}</span>
          <span className={`hidden sm:inline px-1.5 py-0.5 rounded-full text-[9px] font-semibold ${statusConfig[project.status]?.color}`}>
            {statusConfig[project.status]?.label}
          </span>
        </div>
        <p className="text-xs text-muted-foreground truncate">{project.url}</p>
      </div>
      <div className="hidden md:flex items-center gap-1">
        {project.colorTokens?.slice(0,5).map((c,i) => (
          <div key={i} className="w-3.5 h-3.5 rounded-full border border-border/50" style={{ background: c }} />
        ))}
      </div>
      <div className="hidden sm:block w-24">
        <ScoreBar score={project.score} />
      </div>
      <span className="hidden md:block text-xs text-muted-foreground whitespace-nowrap">{timeAgo(project.scannedAt)}</span>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Link href={`/dashboard/project/${project.id}`}>
          <button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all">
            <ExternalLink size={13} />
          </button>
        </Link>
        <button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all">
          <Download size={13} />
        </button>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const { projects } = useScanStore();
  const [viewMode, setViewMode] = useState("grid");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openMenu, setOpenMenu] = useState(null);

  const filtered = projects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.url.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground mb-1">Projects</h1>
          <p className="text-sm text-muted-foreground">{projects.length} scanned websites</p>
        </div>
        <Link href="/dashboard/scan">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary self-start sm:self-auto">
            <Plus size={14} /> New scan
          </motion.button>
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-8 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary/50" />
        </div>
        <div className="flex gap-2">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2.5 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
            <option value="all">All status</option>
            <option value="completed">Completed</option>
            <option value="scanning">Scanning</option>
            <option value="failed">Failed</option>
          </select>
          <div className="flex items-center gap-1 p-1 bg-card border border-border rounded-xl">
            <button onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <Grid3X3 size={14} />
            </button>
            <button onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-border rounded-2xl">
          <ScanLine size={32} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground mb-1">No projects found</p>
          <p className="text-xs text-muted-foreground mb-4">{search ? "Try a different search" : "Start by scanning a website."}</p>
          {!search && (
            <Link href="/dashboard/scan">
              <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm mx-auto">
                <Plus size={13} /> New scan
              </button>
            </Link>
          )}
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5" onClick={() => setOpenMenu(null)}>
          {filtered.map((p, i) => (
            <GridCard key={p.id} project={p} menuOpen={openMenu === p.id}
              onMenu={() => setOpenMenu(openMenu === p.id ? null : p.id)}
              onCloseMenu={() => setOpenMenu(null)} />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((p, i) => <ListRow key={p.id} project={p} index={i} />)}
        </div>
      )}
    </div>
  );
}

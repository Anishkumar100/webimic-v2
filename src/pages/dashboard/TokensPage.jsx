import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Download, Search, Palette, FileText, Layers, Box } from "lucide-react";
import { useScanStore } from "@/stores/useScanStore";

import featureTokensVid from "@assets/feature-tokens_1778192448873.mp4";

const allColors = [
  { name: "primary", value: "#5B5BD6", group: "Brand" },
  { name: "primary-light", value: "#8585E0", group: "Brand" },
  { name: "primary-dark", value: "#3D3DB0", group: "Brand" },
  { name: "accent", value: "#8B5CF6", group: "Brand" },
  { name: "accent-light", value: "#A78BFA", group: "Brand" },
  { name: "bg-base", value: "#0D0F15", group: "Background" },
  { name: "bg-card", value: "#141720", group: "Background" },
  { name: "bg-muted", value: "#1C1F2E", group: "Background" },
  { name: "text-primary", value: "#F2F2F7", group: "Text" },
  { name: "text-secondary", value: "#8E8EA0", group: "Text" },
  { name: "text-muted", value: "#5A5A72", group: "Text" },
  { name: "success", value: "#4ADE80", group: "Semantic" },
  { name: "warning", value: "#FBBF24", group: "Semantic" },
  { name: "error", value: "#F87171", group: "Semantic" },
  { name: "info", value: "#60A5FA", group: "Semantic" },
  { name: "border", value: "#23263A", group: "UI" },
  { name: "border-focus", value: "#5B5BD6", group: "UI" },
];

const typeTokens = [
  { name: "font-display", value: "'Inter', sans-serif", usage: "Hero headlines" },
  { name: "font-heading", value: "'Inter', sans-serif", usage: "Section titles" },
  { name: "font-body", value: "'Inter', sans-serif", usage: "Body text" },
  { name: "font-mono", value: "'Menlo', monospace", usage: "Code blocks" },
  { name: "text-xs",  value: "12px / 1.4", usage: "Captions" },
  { name: "text-sm",  value: "14px / 1.5", usage: "Secondary text" },
  { name: "text-base", value: "16px / 1.5", usage: "Body" },
  { name: "text-lg",  value: "18px / 1.4", usage: "Lead text" },
  { name: "text-xl",  value: "20px / 1.3", usage: "Sub-headings" },
  { name: "text-2xl", value: "24px / 1.3", usage: "H3" },
  { name: "text-3xl", value: "30px / 1.2", usage: "H2" },
  { name: "text-4xl", value: "36px / 1.1", usage: "H1" },
  { name: "text-5xl", value: "48px / 1.1", usage: "Display" },
];

const spacingTokens = [
  { name: "space-1",  value: "4px",   rem: "0.25rem" },
  { name: "space-2",  value: "8px",   rem: "0.5rem" },
  { name: "space-3",  value: "12px",  rem: "0.75rem" },
  { name: "space-4",  value: "16px",  rem: "1rem" },
  { name: "space-5",  value: "20px",  rem: "1.25rem" },
  { name: "space-6",  value: "24px",  rem: "1.5rem" },
  { name: "space-8",  value: "32px",  rem: "2rem" },
  { name: "space-10", value: "40px",  rem: "2.5rem" },
  { name: "space-12", value: "48px",  rem: "3rem" },
  { name: "space-16", value: "64px",  rem: "4rem" },
  { name: "space-20", value: "80px",  rem: "5rem" },
  { name: "space-24", value: "96px",  rem: "6rem" },
];

const shadowTokens = [
  { name: "shadow-xs",  value: "0 1px 2px rgba(0,0,0,0.3)" },
  { name: "shadow-sm",  value: "0 2px 4px rgba(0,0,0,0.35)" },
  { name: "shadow-md",  value: "0 4px 12px rgba(0,0,0,0.4)" },
  { name: "shadow-lg",  value: "0 8px 24px rgba(0,0,0,0.45)" },
  { name: "shadow-xl",  value: "0 16px 48px rgba(0,0,0,0.5)" },
  { name: "shadow-glow", value: "0 0 20px rgba(91,91,214,0.4)" },
];

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return (
    <button onClick={copy} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all">
      {copied ? <Check size={11} className="text-green-400" /> : <Copy size={11} />}
    </button>
  );
}

const tabs = [
  { id: "colors",   label: "Colors",   icon: Palette },
  { id: "type",     label: "Typography", icon: FileText },
  { id: "spacing",  label: "Spacing",  icon: Layers },
  { id: "shadows",  label: "Shadows",  icon: Box },
];

export default function TokensPage() {
  const { projects } = useScanStore();
  const [activeTab, setActiveTab] = useState("colors");
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All");

  const groups = ["All", ...new Set(allColors.map(c => c.group))];
  const filteredColors = allColors.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.value.toLowerCase().includes(search.toLowerCase());
    const matchGroup = selectedGroup === "All" || c.group === selectedGroup;
    return matchSearch && matchGroup;
  });

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground mb-1">Design Token Library</h1>
          <p className="text-sm text-muted-foreground">All extracted tokens aggregated from your scanned projects.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary self-start sm:self-auto">
          <Download size={14} /> Export all
        </button>
      </div>

      {/* Feature video */}
      <div className="rounded-2xl overflow-hidden border border-border mb-6 aspect-video max-h-48">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={featureTokensVid} />
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Color tokens",    value: allColors.length, icon: Palette },
          { label: "Type tokens",     value: typeTokens.length, icon: FileText },
          { label: "Spacing tokens",  value: spacingTokens.length, icon: Layers },
          { label: "Shadow tokens",   value: shadowTokens.length, icon: Box },
        ].map((s) => (
          <div key={s.label} className="p-4 bg-card border border-border rounded-xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <s.icon size={14} className="text-primary" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted/30 rounded-xl mb-5 overflow-x-auto">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap flex-shrink-0 transition-all ${
              activeTab === tab.id ? "bg-card text-foreground border border-border shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}>
            <tab.icon size={12} /> {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>

          {activeTab === "colors" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tokens..."
                    className="w-full pl-8 pr-4 py-2 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
                </div>
                <div className="flex gap-1 flex-wrap">
                  {groups.map(g => (
                    <button key={g} onClick={() => setSelectedGroup(g)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedGroup === g ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"
                      }`}>{g}</button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredColors.map((token, i) => (
                  <motion.div key={token.name} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl hover:border-primary/30 transition-all">
                    <div className="w-10 h-10 rounded-xl border border-border shrink-0 shadow-sm" style={{ background: token.value }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono font-medium text-foreground truncate">--{token.name}</p>
                      <p className="text-[10px] font-mono text-muted-foreground">{token.value}</p>
                    </div>
                    <CopyButton value={token.value} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "type" && (
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border">
                      {["Token", "Value", "Usage", "Preview", ""].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-muted-foreground font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {typeTokens.map((t, i) => (
                      <motion.tr key={t.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                        className="hover:bg-white/2 transition-colors">
                        <td className="px-4 py-3 font-mono text-primary">{t.name}</td>
                        <td className="px-4 py-3 font-mono text-muted-foreground whitespace-nowrap">{t.value}</td>
                        <td className="px-4 py-3 text-muted-foreground">{t.usage}</td>
                        <td className="px-4 py-3">
                          {t.name.startsWith("text-") && (
                            <span className="text-foreground" style={{ fontSize: t.value.split("/")[0].trim() }}>Aa</span>
                          )}
                        </td>
                        <td className="px-4 py-3"><CopyButton value={t.value} /></td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "spacing" && (
            <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
              {spacingTokens.map((s, i) => (
                <motion.div key={s.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-4">
                  <span className="text-xs font-mono text-primary w-20 shrink-0">--{s.name}</span>
                  <div className="bg-primary/25 rounded-sm flex-shrink-0" style={{ height: 10, width: parseInt(s.value) * 2 }} />
                  <span className="text-xs font-mono text-muted-foreground">{s.value} / {s.rem}</span>
                  <CopyButton value={`var(--${s.name})`} />
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "shadows" && (
            <div className="grid sm:grid-cols-2 gap-4">
              {shadowTokens.map((s, i) => (
                <motion.div key={s.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="p-5 bg-card border border-border rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-primary">--{s.name}</span>
                    <CopyButton value={s.value} />
                  </div>
                  <div className="w-16 h-16 bg-card border border-border rounded-xl mx-auto" style={{ boxShadow: s.value }} />
                  <p className="text-[10px] font-mono text-muted-foreground text-center mt-3 break-all">{s.value}</p>
                </motion.div>
              ))}
            </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}

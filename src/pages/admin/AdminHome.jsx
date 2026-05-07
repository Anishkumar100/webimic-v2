import { motion } from "framer-motion";
import { Users, ScanLine, TrendingUp, DollarSign, ArrowUpRight, Activity, Globe, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Link } from "wouter";

import featureDashVid from "@assets/feature-dashboard_1778192448873.mp4";

const dailyScans = [
  { day: "Mon", scans: 312 }, { day: "Tue", scans: 445 }, { day: "Wed", scans: 398 },
  { day: "Thu", scans: 521 }, { day: "Fri", scans: 689 }, { day: "Sat", scans: 234 }, { day: "Sun", scans: 187 },
];

const planData = [
  { name: "Free",   value: 1842, color: "hsl(var(--muted-foreground))" },
  { name: "Pro",    value: 1104, color: "hsl(var(--primary))" },
  { name: "Agency", value: 295,  color: "hsl(var(--accent))" },
];

const recentActivity = [
  { user: "priya@vercel.com",    action: "Scanned stripe.com",               time: "2m ago",  type: "scan" },
  { user: "james@figma.com",     action: "Exported PDF for linear.app",      time: "8m ago",  type: "export" },
  { user: "sara@stripe.com",     action: "Upgraded to Agency plan",           time: "15m ago", type: "upgrade" },
  { user: "marco@linear.com",    action: "Scanned apple.com",                time: "31m ago", type: "scan" },
  { user: "li@notion.so",        action: "Downloaded token JSON",            time: "1h ago",  type: "export" },
  { user: "yuki@shopify.com",    action: "Created new workspace",            time: "2h ago",  type: "signup" },
  { user: "ravi@atlassian.com",  action: "Scanned figma.com",               time: "3h ago",  type: "scan" },
  { user: "alex@airbnb.com",     action: "Account suspended by admin",       time: "4h ago",  type: "admin" },
];

const activityColors = {
  scan: "bg-primary/10 text-primary",
  export: "bg-accent/10 text-accent",
  upgrade: "bg-green-400/10 text-green-400",
  signup: "bg-blue-400/10 text-blue-400",
  admin: "bg-destructive/10 text-destructive",
};

const kpis = [
  { label: "Total Users",     value: 3241,  icon: Users,      change: "+12.4%", up: true, prefix: "" },
  { label: "Total Scans",     value: 47823, icon: ScanLine,   change: "+8.7%",  up: true, prefix: "" },
  { label: "Monthly Revenue", value: 28450, icon: DollarSign, change: "+15.2%", up: true, prefix: "$" },
  { label: "Avg Score",       value: 87,    icon: TrendingUp, change: "+2.1%",  up: true, prefix: "" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 bg-card border border-border rounded-lg shadow-xl">
      <p className="text-[10px] text-muted-foreground mb-1">{label}</p>
      <p className="text-sm font-semibold text-foreground">{payload[0].value} scans</p>
    </div>
  );
};

export default function AdminHome() {
  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground mb-1">Platform Overview</h1>
        <p className="text-sm text-muted-foreground">Platform health, revenue, and key metrics at a glance.</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground">{kpi.label}</span>
              <kpi.icon size={14} className="text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {kpi.prefix}<AnimatedCounter end={kpi.value} />
            </div>
            <div className="flex items-center gap-1">
              <ArrowUpRight size={11} className="text-green-400" />
              <span className="text-[10px] font-medium text-green-400">{kpi.change}</span>
              <span className="text-[10px] text-muted-foreground">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 p-5 bg-card border border-border rounded-2xl">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-foreground">Daily Scans (7d)</h2>
            <span className="px-2 py-0.5 text-[10px] bg-primary/10 text-primary rounded-full font-medium">This week</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={dailyScans}>
              <defs>
                <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "hsl(var(--border))" }} />
              <Area type="monotone" dataKey="scans" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#scanGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="p-5 bg-card border border-border rounded-2xl">
          <h2 className="text-sm font-semibold text-foreground mb-4">Plan Distribution</h2>
          <div className="flex flex-col items-center">
            <PieChart width={150} height={150}>
              <Pie data={planData} cx={75} cy={75} innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {planData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
            </PieChart>
            <div className="space-y-2 w-full mt-2">
              {planData.map((p) => (
                <div key={p.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: p.color }} />
                    <span className="text-xs text-muted-foreground">{p.name}</span>
                  </div>
                  <span className="text-xs font-medium text-foreground">{p.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dashboard feature video + Activity */}
      <div className="grid lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="p-5 bg-card border border-border rounded-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={14} className="text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">Recent Activity</h2>
          </div>
          <div className="space-y-2.5">
            {recentActivity.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.04 }}
                className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${activityColors[item.type]}`}>
                  {item.user[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-foreground">{item.action}</span>
                  <span className="text-[10px] text-muted-foreground ml-1.5">by {item.user}</span>
                </div>
                <span className="text-[10px] text-muted-foreground shrink-0">{item.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="p-5 bg-card border border-border rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Platform Preview</h2>
            <Link href="/admin/analytics">
              <span className="text-xs text-primary hover:underline cursor-pointer">Full analytics →</span>
            </Link>
          </div>
          <div className="rounded-xl overflow-hidden border border-border aspect-video mb-4">
            <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={featureDashVid} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Uptime", value: "99.98%" },
              { label: "P99 Latency", value: "340ms" },
              { label: "Error Rate", value: "0.12%" },
            ].map((item) => (
              <div key={item.label} className="p-2.5 bg-muted/30 border border-border rounded-lg text-center">
                <p className="text-sm font-bold text-foreground">{item.value}</p>
                <p className="text-[9px] text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick links */}
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { icon: Users,    label: "Manage users",    desc: "View, filter, suspend accounts", href: "/admin/users" },
          { icon: TrendingUp, label: "Analytics",    desc: "Revenue, scans, feature usage",   href: "/admin/analytics" },
          { icon: Zap,      label: "System settings", desc: "Flags, email, API, retention",   href: "/admin/settings" },
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <motion.div whileHover={{ y: -2 }} className="p-4 bg-card border border-border rounded-xl cursor-pointer hover:border-primary/30 transition-all">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <item.icon size={14} className="text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground mb-0.5">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}

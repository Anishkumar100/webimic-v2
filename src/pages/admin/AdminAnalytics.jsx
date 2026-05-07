import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from "recharts";

const mrrData = [
  { month: "Nov", mrr: 18200 }, { month: "Dec", mrr: 21400 }, { month: "Jan", mrr: 22100 },
  { month: "Feb", mrr: 23800 }, { month: "Mar", mrr: 25600 }, { month: "Apr", mrr: 27100 },
  { month: "May", mrr: 28450 },
];

const featureUsage = [
  { feature: "URL Scan", usage: 47823 },
  { feature: "PDF Export", usage: 28104 },
  { feature: "Token Extract", usage: 35672 },
  { feature: "Before/After", usage: 21890 },
  { feature: "API Access", usage: 9234 },
  { feature: "Bulk Scan", usage: 4102 },
];

const scanVolume = [
  { day: "Mon", free: 102, pro: 187, agency: 94 },
  { day: "Tue", free: 145, pro: 212, agency: 108 },
  { day: "Wed", free: 98, pro: 198, agency: 112 },
  { day: "Thu", free: 167, pro: 241, agency: 133 },
  { day: "Fri", free: 203, pro: 289, agency: 197 },
  { day: "Sat", free: 67, pro: 112, agency: 55 },
  { day: "Sun", free: 48, pro: 89, agency: 50 },
];

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 bg-card border border-border rounded-lg shadow-xl">
      <p className="text-[10px] text-muted-foreground mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-xs text-muted-foreground">{p.name}:</span>
          <span className="text-xs font-semibold text-foreground">{typeof p.value === "number" && p.value > 999 ? `$${(p.value / 1000).toFixed(1)}k` : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function AdminAnalytics() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-foreground mb-1">Analytics</h1>
        <p className="text-sm text-muted-foreground">Platform usage and revenue trends.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-card border border-border rounded-2xl"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Monthly Recurring Revenue</h2>
              <p className="text-xs text-muted-foreground">7-month trend</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-foreground">$28,450</p>
              <p className="text-xs text-green-400">+15.2% vs last month</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mrrData}>
              <defs>
                <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: "hsl(var(--border))" }} />
              <Area type="monotone" dataKey="mrr" name="MRR" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#mrrGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 bg-card border border-border rounded-2xl"
        >
          <div className="mb-5">
            <h2 className="text-sm font-semibold text-foreground">Feature Usage</h2>
            <p className="text-xs text-muted-foreground">Total uses all-time</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={featureUsage} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <YAxis type="category" dataKey="feature" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.02)" }} />
              <Bar dataKey="usage" name="Uses" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-5 bg-card border border-border rounded-2xl"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Scan Volume by Plan</h2>
            <p className="text-xs text-muted-foreground">Last 7 days breakdown</p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { label: "Free", color: "hsl(var(--muted-foreground))" },
              { label: "Pro", color: "hsl(var(--primary))" },
              { label: "Agency", color: "hsl(var(--accent))" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                <span className="text-[10px] text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={scanVolume} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.02)" }} />
            <Bar dataKey="free" name="Free" fill="hsl(var(--muted-foreground))" radius={[2, 2, 0, 0]} opacity={0.6} />
            <Bar dataKey="pro" name="Pro" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
            <Bar dataKey="agency" name="Agency" fill="hsl(var(--accent))" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

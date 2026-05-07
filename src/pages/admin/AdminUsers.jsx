import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MoreHorizontal, ChevronUp, ChevronDown, Filter, UserCheck, UserX, Trash2 } from "lucide-react";

const mockUsers = [
  { id: 1, name: "Priya Mehta", email: "priya@vercel.com", plan: "Agency", scans: 142, status: "active", joined: "Jan 12, 2024" },
  { id: 2, name: "James Thornton", email: "james@figma.com", plan: "Pro", scans: 87, status: "active", joined: "Feb 3, 2024" },
  { id: 3, name: "Sara Okonkwo", email: "sara@stripe.com", plan: "Pro", scans: 203, status: "active", joined: "Dec 28, 2023" },
  { id: 4, name: "Marco Alvarez", email: "marco@linear.com", plan: "Free", scans: 5, status: "active", joined: "Mar 15, 2024" },
  { id: 5, name: "Li Wei", email: "li@notion.so", plan: "Agency", scans: 318, status: "active", joined: "Nov 1, 2023" },
  { id: 6, name: "Alex Kim", email: "alex@airbnb.com", plan: "Pro", scans: 41, status: "suspended", joined: "Apr 2, 2024" },
  { id: 7, name: "Yuki Tanaka", email: "yuki@shopify.com", plan: "Free", scans: 3, status: "active", joined: "May 10, 2024" },
  { id: 8, name: "Ravi Patel", email: "ravi@atlassian.com", plan: "Agency", scans: 455, status: "active", joined: "Oct 8, 2023" },
];

const planColors = {
  Free: "text-muted-foreground bg-muted",
  Pro: "text-primary bg-primary/10",
  Agency: "text-accent bg-accent/10",
};

const statusColors = {
  active: "text-green-400 bg-green-400/10",
  suspended: "text-destructive bg-destructive/10",
};

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("scans");
  const [sortAsc, setSortAsc] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const toggleSort = (key) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  const filtered = mockUsers
    .filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortAsc ? cmp : -cmp;
    });

  const SortIcon = ({ k }) => sortKey === k
    ? (sortAsc ? <ChevronUp size={11} className="text-primary" /> : <ChevronDown size={11} className="text-primary" />)
    : <ChevronDown size={11} className="text-muted-foreground opacity-40" />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground mb-1">Users</h1>
          <p className="text-sm text-muted-foreground">{mockUsers.length} total accounts</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 text-xs text-muted-foreground bg-card border border-border rounded-lg hover:text-foreground hover:border-border/60 transition-all">
            <Filter size={12} />
            Filter
          </button>
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full max-w-xs pl-8 pr-4 py-2 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {[
                  { key: "name", label: "User" },
                  { key: "plan", label: "Plan" },
                  { key: "scans", label: "Scans" },
                  { key: "status", label: "Status" },
                  { key: "joined", label: "Joined" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => toggleSort(col.key)}
                    className="px-4 py-3 text-left cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                      {col.label}
                      <SortIcon k={col.key} />
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((user, i) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="hover:bg-white/3 transition-colors group"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/40 to-accent/40 flex items-center justify-center text-xs font-semibold text-foreground shrink-0">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${planColors[user.plan]}`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground font-medium">{user.scans.toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColors[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{user.joined}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative">
                      <button
                        onClick={() => setOpenMenu(openMenu === user.id ? null : user.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal size={14} />
                      </button>
                      {openMenu === user.id && (
                        <div className="absolute right-0 top-8 z-20 w-40 bg-popover border border-popover-border rounded-xl shadow-xl py-1">
                          <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-white/5 transition-colors">
                            <UserCheck size={12} /> Activate
                          </button>
                          <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-white/5 transition-colors">
                            <UserX size={12} /> Suspend
                          </button>
                          <div className="h-px bg-border mx-2 my-1" />
                          <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors">
                            <Trash2 size={12} /> Delete user
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-muted-foreground">No users match your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

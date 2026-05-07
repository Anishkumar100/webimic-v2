import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Save, Check, Camera, User, Mail, Building, Lock, Eye, EyeOff, AlertTriangle, Trash2 } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useLocation } from "wouter";

function Input({ label, value, onChange, type = "text", placeholder, icon: Icon, disabled }) {
  const [showPw, setShowPw] = useState(false);
  const isPw = type === "password";
  return (
    <div>
      {label && <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>}
      <div className="relative">
        {Icon && <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />}
        <input
          type={isPw && showPw ? "text" : type}
          value={value} onChange={onChange} placeholder={placeholder}
          disabled={disabled}
          className={`w-full ${Icon ? "pl-9" : "pl-3"} ${isPw ? "pr-10" : "pr-3"} py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
        />
        {isPw && (
          <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        )}
      </div>
    </div>
  );
}

function Section({ title, desc, children }) {
  return (
    <div className="p-5 sm:p-6 bg-card border border-border rounded-2xl">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {desc && <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  const [, setLocation] = useLocation();
  const [name, setName] = useState(user?.name ?? "Design Lead");
  const [email, setEmail] = useState(user?.email ?? "user@example.com");
  const [company, setCompany] = useState("Acme Design Co.");
  const [bio, setBio] = useState("I design at the intersection of craft and code.");
  const [website, setWebsite] = useState("https://myportfolio.com");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [saved, setSaved] = useState(false);
  const [pwSaved, setPwSaved] = useState(false);
  const [pwError, setPwError] = useState("");
  const fileRef = useRef(null);
  const [avatar, setAvatar] = useState(null);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handlePwSave = () => {
    setPwError("");
    if (!currentPw) { setPwError("Enter your current password."); return; }
    if (newPw.length < 8) { setPwError("New password must be at least 8 characters."); return; }
    if (newPw !== confirmPw) { setPwError("Passwords don't match."); return; }
    setPwSaved(true);
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    setTimeout(() => setPwSaved(false), 2500);
  };

  const handleDeleteAccount = () => {
    if (confirm("This will permanently delete your account and all data. Are you sure?")) {
      logout();
      setLocation("/");
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatar(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto space-y-5">
      <div className="mb-2">
        <h1 className="text-xl font-semibold text-foreground mb-1">Profile Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your personal profile and account preferences.</p>
      </div>

      {/* Avatar */}
      <Section title="Profile Photo" desc="Upload a photo to personalize your account.">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white overflow-hidden">
              {avatar ? <img src={avatar} alt="Avatar" className="w-full h-full object-cover" /> : (name[0] ?? "U")}
            </div>
            <button onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary border-2 border-background flex items-center justify-center hover:opacity-90 transition-opacity">
              <Camera size={12} className="text-white" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
          <div>
            <button onClick={() => fileRef.current?.click()} className="text-sm font-medium text-primary hover:underline">Upload photo</button>
            <p className="text-xs text-muted-foreground mt-0.5">JPG, PNG or GIF · Max 5MB</p>
          </div>
        </div>
      </Section>

      {/* Personal info */}
      <Section title="Personal Information" desc="Your name and contact details.">
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" icon={User} />
          <Input label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@email.com" icon={Mail} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <Input label="Company / Studio" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Where you work" icon={Building} />
          <Input label="Website" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://yoursite.com" />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5">Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
            className="w-full px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none"
            placeholder="A little about yourself..." />
        </div>
        <div className="flex justify-end mt-4">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary">
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save changes</>}
          </motion.button>
        </div>
      </Section>

      {/* Plan info (read-only) */}
      <Section title="Subscription" desc="Your current plan details.">
        <div className="flex items-center justify-between p-4 bg-primary/8 border border-primary/20 rounded-xl">
          <div>
            <p className="text-sm font-semibold text-primary capitalize">{user?.plan ?? "Free"} Plan</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {user?.plan === "pro" ? "Unlimited scans · $29/month" : "5 scans/month · Free forever"}
            </p>
          </div>
          <button className="px-3 py-1.5 text-xs border border-primary/30 text-primary rounded-lg hover:bg-primary/10 transition-colors">
            Upgrade plan
          </button>
        </div>
      </Section>

      {/* Change password */}
      <Section title="Change Password" desc="Update your password regularly to stay secure.">
        <div className="space-y-3">
          <Input label="Current password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} type="password" placeholder="••••••••" icon={Lock} />
          <Input label="New password" value={newPw} onChange={(e) => setNewPw(e.target.value)} type="password" placeholder="At least 8 characters" icon={Lock} />
          <Input label="Confirm new password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} type="password" placeholder="Repeat new password" icon={Lock} />
          {pwError && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-destructive">{pwError}</motion.p>}
          <div className="flex justify-end pt-1">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handlePwSave}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary">
              {pwSaved ? <><Check size={14} /> Updated!</> : <><Lock size={14} /> Update password</>}
            </motion.button>
          </div>
        </div>
      </Section>

      {/* Danger zone */}
      <div className="p-5 bg-destructive/8 border border-destructive/25 rounded-2xl">
        <div className="flex items-start gap-3">
          <AlertTriangle size={16} className="text-destructive mt-0.5 shrink-0" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-destructive mb-1">Delete Account</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Permanently delete your account, all scanned projects, tokens, and reports. This action cannot be undone.
            </p>
            <button onClick={handleDeleteAccount}
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-destructive border border-destructive/40 rounded-xl hover:bg-destructive/10 transition-colors">
              <Trash2 size={12} /> Delete my account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

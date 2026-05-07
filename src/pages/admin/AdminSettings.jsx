import { useState } from "react";
import { motion } from "framer-motion";
import {
  Save, Check, AlertTriangle, Shield, Zap, Globe, Database,
  Mail, CreditCard, Code, Bell, Palette, Server, Lock, Eye, EyeOff, RefreshCw
} from "lucide-react";

function Toggle({ defaultChecked, label, desc, danger }) {
  const [on, setOn] = useState(defaultChecked ?? false);
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <div className="flex-1 pr-4">
        <p className={`text-sm ${danger ? "text-destructive" : "text-foreground"}`}>{label}</p>
        {desc && <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>}
      </div>
      <button onClick={() => setOn(!on)}
        className={`relative inline-flex w-9 h-5 rounded-full transition-colors shrink-0 ${on ? (danger ? "bg-destructive" : "bg-primary") : "bg-muted"}`}>
        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <div>
      {label && <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>}
      {children}
      {hint && <p className="text-[10px] text-muted-foreground mt-1">{hint}</p>}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = "text", icon: Icon }) {
  const [showPw, setShowPw] = useState(false);
  const isPw = type === "password";
  return (
    <div className="relative">
      {Icon && <Icon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />}
      <input type={isPw && showPw ? "text" : type} value={value} onChange={onChange} placeholder={placeholder}
        className={`w-full ${Icon ? "pl-9" : "pl-3"} ${isPw ? "pr-9" : "pr-3"} py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring`} />
      {isPw && (
        <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
          {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
      )}
    </div>
  );
}

function Section({ icon: Icon, title, desc, children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      className="p-5 bg-card border border-border rounded-2xl">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border">
        <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <Icon size={15} className="text-primary" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          {desc && <p className="text-[11px] text-muted-foreground">{desc}</p>}
        </div>
      </div>
      {children}
    </motion.div>
  );
}

export default function AdminSettings() {
  const [saved, setSaved] = useState(false);
  const [freeScans, setFreeScans] = useState("5");
  const [proScans, setProScans] = useState("unlimited");
  const [maxScanTime, setMaxScanTime] = useState("30");
  const [concurrentScans, setConcurrentScans] = useState("100");
  const [smtpHost, setSmtpHost] = useState("smtp.sendgrid.net");
  const [smtpPort, setSmtpPort] = useState("587");
  const [smtpUser, setSmtpUser] = useState("apikey");
  const [smtpPass, setSmtpPass] = useState("");
  const [fromEmail, setFromEmail] = useState("noreply@webimic.app");
  const [apiVersion, setApiVersion] = useState("v1");
  const [apiRateLimit, setApiRateLimit] = useState("100");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [stripeKey, setStripeKey] = useState("");
  const [analyticsId, setAnalyticsId] = useState("G-XXXXXXXXXX");
  const [retention, setRetention] = useState("365");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground mb-1">System Settings</h1>
          <p className="text-sm text-muted-foreground">Configure every aspect of the Webimic platform.</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary self-start sm:self-auto">
          {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save all settings</>}
        </motion.button>
      </div>

      <div className="space-y-4">
        {/* Feature Flags */}
        <Section icon={Zap} title="Feature Flags" desc="Toggle platform-wide features on or off instantly." delay={0}>
          <Toggle defaultChecked label="AI Redesign Generation" desc="Enable AI-powered before/after redesign comparison for all scans" />
          <Toggle defaultChecked label="PDF Export" desc="Allow users to download design documentation as formatted PDF" />
          <Toggle defaultChecked label="Design Token Export" desc="Enable JSON, CSS, and Figma token file downloads" />
          <Toggle defaultChecked label="Before/After Comparison" desc="Show interactive slider comparison on marketing pages" />
          <Toggle label="Bulk Scanning" desc="Allow multiple URLs in one job (Agency plan only)" />
          <Toggle defaultChecked label="REST API Access" desc="Enable the developer API for Pro and Agency plans" />
          <Toggle defaultChecked label="Webhook Notifications" desc="Send POST requests to configured webhook URLs on scan completion" />
          <Toggle label="Beta Features" desc="Expose experimental features to opted-in users" />
          <Toggle defaultChecked label="Public Changelog" desc="Show platform updates on the public changelog page" />
        </Section>

        {/* Scan Engine */}
        <Section icon={Server} title="Scan Engine" desc="Configure scanning behavior, limits, and timeouts." delay={0.05}>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="Free plan monthly scans" hint="Set 0 for unlimited">
              <Input value={freeScans} onChange={(e) => setFreeScans(e.target.value)} placeholder="5" />
            </Field>
            <Field label="Pro plan monthly scans" hint="Use 'unlimited' for no cap">
              <Input value={proScans} onChange={(e) => setProScans(e.target.value)} placeholder="unlimited" />
            </Field>
            <Field label="Scan timeout (seconds)" hint="Max time before a scan is aborted">
              <Input value={maxScanTime} onChange={(e) => setMaxScanTime(e.target.value)} placeholder="30" />
            </Field>
            <Field label="Max concurrent scans" hint="Platform-wide concurrency limit">
              <Input value={concurrentScans} onChange={(e) => setConcurrentScans(e.target.value)} placeholder="100" />
            </Field>
          </div>
          <Field label="Default scan depth">
            <select defaultValue="full" className="w-full px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option value="quick">Quick — CSS only (5s)</option>
              <option value="standard">Standard — CSS + computed (15s)</option>
              <option value="full">Full — CSS + computed + screenshots (30s)</option>
              <option value="deep">Deep — Full + component analysis (60s)</option>
            </select>
          </Field>
        </Section>

        {/* Security */}
        <Section icon={Shield} title="Security" desc="Authentication, authorization, and compliance controls." delay={0.1}>
          <Toggle defaultChecked label="Rate limiting" desc="Limit API and scan requests per user per minute" />
          <Toggle defaultChecked label="Require email verification" desc="Users must verify email before accessing any feature" />
          <Toggle label="Enforce 2FA for admins" desc="Require two-factor authentication for all admin accounts" />
          <Toggle defaultChecked label="Audit logging" desc="Log all admin actions, user logins, and exports for compliance" />
          <Toggle label="IP allowlist" desc="Restrict admin panel access to specific IP ranges" />
          <Toggle defaultChecked label="HTTPS-only cookies" desc="Set Secure flag on all session cookies" />
          <Toggle defaultChecked label="CSRF protection" desc="Enable cross-site request forgery tokens on all forms" />
          <div className="pt-3">
            <Field label="Session timeout" hint="Inactive users are signed out after this duration">
              <select defaultValue="24h" className="w-full sm:w-48 px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
                <option value="1h">1 hour</option>
                <option value="8h">8 hours</option>
                <option value="24h">24 hours (default)</option>
                <option value="7d">7 days</option>
                <option value="never">Never (remember me)</option>
              </select>
            </Field>
          </div>
        </Section>

        {/* Email / SMTP */}
        <Section icon={Mail} title="Email Configuration" desc="SMTP settings for transactional emails." delay={0.15}>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="SMTP host">
              <Input value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} placeholder="smtp.example.com" icon={Server} />
            </Field>
            <Field label="SMTP port">
              <Input value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} placeholder="587" />
            </Field>
            <Field label="SMTP username">
              <Input value={smtpUser} onChange={(e) => setSmtpUser(e.target.value)} placeholder="apikey" />
            </Field>
            <Field label="SMTP password">
              <Input value={smtpPass} onChange={(e) => setSmtpPass(e.target.value)} type="password" placeholder="••••••••" icon={Lock} />
            </Field>
          </div>
          <Field label="From email address" hint="This appears in the 'From' field of all platform emails">
            <Input value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} placeholder="noreply@webimic.app" icon={Mail} />
          </Field>
          <div className="pt-3 flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 text-xs bg-muted border border-border rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all">
              <RefreshCw size={11} /> Send test email
            </button>
          </div>
          <div className="mt-4 border-t border-border pt-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">Email notifications sent on:</p>
            <Toggle defaultChecked label="Scan completion" desc="Notify user when their scan finishes" />
            <Toggle defaultChecked label="Plan upgrade/downgrade" desc="Confirmation when subscription changes" />
            <Toggle defaultChecked label="Invoice / receipt" desc="Send PDF receipt on successful payment" />
            <Toggle label="Weekly digest" desc="Summary of scan activity sent every Monday" />
          </div>
        </Section>

        {/* API & Integrations */}
        <Section icon={Code} title="API & Integrations" desc="Developer API configuration and third-party integrations." delay={0.2}>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="API version" hint="Changing this affects all clients — update SDKs first">
              <select value={apiVersion} onChange={(e) => setApiVersion(e.target.value)}
                className="w-full px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
                <option value="v1">v1 (stable)</option>
                <option value="v2">v2 (beta)</option>
              </select>
            </Field>
            <Field label="Rate limit (req/min per token)">
              <Input value={apiRateLimit} onChange={(e) => setApiRateLimit(e.target.value)} placeholder="100" />
            </Field>
          </div>
          <Field label="Webhook URL" hint="POST requests sent on scan completion events">
            <Input value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="https://your-app.com/webhook" icon={Globe} />
          </Field>
          <div className="mt-4 pt-3 border-t border-border">
            <Field label="Stripe secret key" hint="For subscription management. Stored encrypted.">
              <Input value={stripeKey} onChange={(e) => setStripeKey(e.target.value)} type="password" placeholder="sk_live_..." icon={CreditCard} />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Google Analytics ID" hint="GA4 measurement ID for platform analytics">
              <Input value={analyticsId} onChange={(e) => setAnalyticsId(e.target.value)} placeholder="G-XXXXXXXXXX" />
            </Field>
          </div>
        </Section>

        {/* Appearance */}
        <Section icon={Palette} title="Appearance" desc="Branding and UI customization for the platform." delay={0.25}>
          <div className="grid sm:grid-cols-2 gap-4 mb-3">
            <Field label="Platform name">
              <Input defaultValue="Webimic" placeholder="Platform name" />
            </Field>
            <Field label="Support email">
              <Input defaultValue="support@webimic.app" placeholder="support@..." icon={Mail} />
            </Field>
          </div>
          <Field label="Default color theme">
            <select defaultValue="dark" className="w-full sm:w-48 px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
              <option value="dark">Dark (default)</option>
              <option value="light">Light</option>
              <option value="system">System preference</option>
            </select>
          </Field>
          <div className="mt-3">
            <Toggle defaultChecked label="Show changelog badge" desc="Display new update dot in sidebar when changelog has unread items" />
            <Toggle defaultChecked label="Onboarding flow" desc="Show setup wizard to new users on first login" />
            <Toggle label="White-label mode" desc="Remove Webimic branding from PDF exports (Agency plan)" />
          </div>
        </Section>

        {/* Notifications */}
        <Section icon={Bell} title="Admin Notifications" desc="Alert conditions for the admin team." delay={0.3}>
          <Toggle defaultChecked label="New user signup" desc="Slack/webhook ping when a new account is created" />
          <Toggle defaultChecked label="Plan upgrade" desc="Notify when a user upgrades to Pro or Agency" />
          <Toggle defaultChecked label="Scan error spike" desc="Alert when error rate exceeds 5% in any 10-minute window" />
          <Toggle defaultChecked label="Server resource warning" desc="Alert when CPU or memory exceeds 80%" />
          <Toggle label="Daily summary" desc="Receive a daily digest of key platform metrics" />
          <div className="pt-3">
            <Field label="Admin notification email(s)" hint="Comma-separated list of emails">
              <Input defaultValue="admin@webimic.app, ops@webimic.app" placeholder="admin@..." icon={Mail} />
            </Field>
          </div>
        </Section>

        {/* Data Retention */}
        <Section icon={Database} title="Data Retention" desc="Control how long user data is stored on the platform." delay={0.35}>
          <div className="grid sm:grid-cols-2 gap-4 mb-3">
            <Field label="Default retention period (days)">
              <Input value={retention} onChange={(e) => setRetention(e.target.value)} placeholder="365" />
            </Field>
            <Field label="Retention by plan">
              <select defaultValue="perplan" className="w-full px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
                <option value="same">Same for all plans</option>
                <option value="perplan">Per plan (recommended)</option>
                <option value="custom">Custom by user</option>
              </select>
            </Field>
          </div>
          <Toggle defaultChecked label="Auto-delete expired scans" desc="Remove scan data beyond retention period automatically" />
          <Toggle defaultChecked label="Anonymize deleted user data" desc="Replace PII with anonymized identifiers on account deletion" />
          <Toggle label="Export before delete" desc="Generate a data export archive before deleting user data" />
          <div className="pt-3 border-t border-border mt-2">
            <p className="text-xs font-medium text-muted-foreground mb-2">Retention per plan:</p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { plan: "Free", days: "30" },
                { plan: "Pro", days: "365" },
                { plan: "Agency", days: "Unlimited" },
              ].map((item) => (
                <div key={item.plan} className="p-3 bg-muted/30 border border-border rounded-xl">
                  <p className="text-xs font-semibold text-foreground">{item.plan}</p>
                  <p className="text-sm font-bold text-primary mt-0.5">{item.days}</p>
                  <p className="text-[10px] text-muted-foreground">days</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Danger Zone */}
        <div className="p-5 bg-destructive/8 border border-destructive/25 rounded-2xl">
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle size={16} className="text-destructive mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-destructive">Danger Zone</p>
              <p className="text-xs text-muted-foreground mt-0.5">These actions are irreversible. They may affect all users. Proceed with extreme caution.</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: "Clear scan cache",        desc: "Invalidates all cached page data and thumbnails" },
              { label: "Reset rate limits",        desc: "Clears all per-user rate limit counters" },
              { label: "Purge expired tokens",     desc: "Removes all expired API tokens from the database" },
              { label: "Reset feature flags",      desc: "Revert all feature flags to their factory defaults" },
              { label: "Flush analytics queue",    desc: "Discard pending analytics events not yet written" },
              { label: "Force re-index all scans", desc: "Triggers a background re-indexing job (slow)" },
            ].map((action) => (
              <button key={action.label}
                className="text-left p-3 text-xs text-destructive border border-destructive/30 rounded-xl hover:bg-destructive/10 transition-colors">
                <p className="font-medium mb-0.5">{action.label}</p>
                <p className="text-muted-foreground">{action.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

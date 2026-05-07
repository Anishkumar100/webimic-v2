import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import AdminLayout from "@/components/layout/AdminLayout";

const LandingPage    = lazy(() => import("@/pages/LandingPage"));
const LoginPage      = lazy(() => import("@/pages/LoginPage"));
const SignupPage     = lazy(() => import("@/pages/SignupPage"));
const FeaturesPage   = lazy(() => import("@/pages/FeaturesPage"));
const DashboardHome  = lazy(() => import("@/pages/dashboard/DashboardHome"));
const ProjectsPage   = lazy(() => import("@/pages/dashboard/ProjectsPage"));
const ProjectView    = lazy(() => import("@/pages/dashboard/ProjectView"));
const ScanPage       = lazy(() => import("@/pages/dashboard/ScanPage"));
const TokensPage     = lazy(() => import("@/pages/dashboard/TokensPage"));
const ReportsPage    = lazy(() => import("@/pages/dashboard/ReportsPage"));
const SettingsPage   = lazy(() => import("@/pages/dashboard/SettingsPage"));
const AdminHome      = lazy(() => import("@/pages/admin/AdminHome"));
const AdminUsers     = lazy(() => import("@/pages/admin/AdminUsers"));
const AdminAnalytics = lazy(() => import("@/pages/admin/AdminAnalytics"));
const AdminSettings  = lazy(() => import("@/pages/admin/AdminSettings"));

const queryClient = new QueryClient();

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

function DashboardRoutes() {
  const [loc] = useLocation();
  return (
    <DashboardLayout>
      <Suspense fallback={<Loader />}>
        <Switch>
          <Route path="/dashboard/scan"          component={ScanPage} />
          <Route path="/dashboard/projects"      component={ProjectsPage} />
          <Route path="/dashboard/project/:id"   component={ProjectView} />
          <Route path="/dashboard/tokens"        component={TokensPage} />
          <Route path="/dashboard/reports"       component={ReportsPage} />
          <Route path="/dashboard/settings"      component={SettingsPage} />
          <Route                                 component={DashboardHome} />
        </Switch>
      </Suspense>
    </DashboardLayout>
  );
}

function AdminRoutes() {
  return (
    <AdminLayout>
      <Suspense fallback={<Loader />}>
        <Switch>
          <Route path="/admin/users"      component={AdminUsers} />
          <Route path="/admin/analytics"  component={AdminAnalytics} />
          <Route path="/admin/settings"   component={AdminSettings} />
          <Route                          component={AdminHome} />
        </Switch>
      </Suspense>
    </AdminLayout>
  );
}

function Router() {
  return (
    <Suspense fallback={<Loader />}>
      <Switch>
        <Route path="/"         component={LandingPage} />
        <Route path="/features" component={FeaturesPage} />
        <Route path="/login"    component={LoginPage} />
        <Route path="/signup"   component={SignupPage} />
        <Route path="/dashboard/:rest*" component={DashboardRoutes} />
        <Route path="/dashboard"        component={DashboardRoutes} />
        <Route path="/admin/:rest*"     component={AdminRoutes} />
        <Route path="/admin"            component={AdminRoutes} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

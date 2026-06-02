import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { Loader2 } from "lucide-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Cases from "./pages/Cases";
import CaseDetail from "./pages/CaseDetail";
import Contact from "./pages/Contact";
import MyInquiries from "./pages/MyInquiries";
import AdminDashboard from "./pages/AdminDashboard";
import InquiryDetail from "./pages/InquiryDetail";
import Profile from "./pages/Profile";

function ProtectedRoute({ component: Component, requiredRole }: any) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!user) {
    return <NotFound />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <NotFound />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/services/:id" component={ServiceDetail} />
      <Route path="/cases" component={Cases} />
      <Route path="/cases/:id" component={CaseDetail} />
      <Route path="/contact" component={Contact} />
      <Route path="/profile" component={(params: any) => <ProtectedRoute component={Profile} />} />
      <Route path="/my-inquiries" component={(params: any) => <ProtectedRoute component={MyInquiries} />} />
      <Route path="/inquiries/:id" component={(params: any) => <ProtectedRoute component={InquiryDetail} />} />
      <Route path="/admin" component={(params: any) => <ProtectedRoute component={AdminDashboard} requiredRole="admin" />} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

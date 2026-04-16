import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Managers from "./pages/Managers";
import Employees from "./pages/Employees";
import UploadData from "./pages/UploadData";
import ActivityLog from "./pages/ActivityLog";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// 🔐 PROTECTED ROUTE (FIXED)
const ProtectedRoute = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: string[];
}) => {
  const role = localStorage.getItem("role");

  // ❌ Not logged in
  if (!role) {
    return <Navigate to="/auth" replace />;
  }

  // ❌ Role not allowed
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// 🔓 AUTH ROUTE (FIXED)
const AuthRoute = ({ children }: { children: React.ReactNode }) => {
  const role = localStorage.getItem("role");

  if (role) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Default */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Auth */}
          <Route path="/auth" element={<AuthRoute><Auth /></AuthRoute>} />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Projects */}
          <Route
            path="/projects"
            element={
              <ProtectedRoute allowedRoles={["super_admin", "manager"]}>
                <Projects />
              </ProtectedRoute>
            }
          />

          {/* Managers */}
          <Route
            path="/managers"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <Managers />
              </ProtectedRoute>
            }
          />

          {/* Employees */}
          <Route
            path="/employees"
            element={
              <ProtectedRoute allowedRoles={["super_admin", "manager"]}>
                <Employees />
              </ProtectedRoute>
            }
          />

          {/* Upload */}
          <Route
            path="/upload"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <UploadData />
              </ProtectedRoute>
            }
          />

          {/* Activity */}
          <Route
            path="/activity"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <ActivityLog />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
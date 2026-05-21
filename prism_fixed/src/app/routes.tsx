import { createBrowserRouter, Navigate } from "react-router";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { DashboardPage } from "./components/DashboardPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { MachineDetailPage } from "./components/MachineDetailPage"; // ← TAMBAH INI

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/landing",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/machines/:id", // ← TAMBAH INI
    element: (
      <ProtectedRoute>
        <MachineDetailPage />
      </ProtectedRoute>
    ),
  },
]);

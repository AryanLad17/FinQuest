import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import Landing from "../pages/Landing";
import Auth from "../pages/Auth";
import KidsDashboard from "../pages/KidsDashboard";
import AdultDashboard from "../pages/AdultDashboard";
import Transactions from "../pages/Transactions";
import Goals from "../pages/Goals";
import Budget from "../pages/Budget";
import AppLayout from "../components/shared/AppLayout";

const AgeGuard = ({ children }) => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/auth" />;
  return children;
};

const DashboardRouter = () => {
  const { isKids } = useAuthStore();
  return isKids ? <KidsDashboard /> : <AdultDashboard />;
};

export const router = createBrowserRouter([
  { path: "/",    element: <Landing /> },
  { path: "/auth", element: <Auth /> },

  // Layout route — AppLayout renders Outlet + persistent Dock
  {
    element: <AppLayout />,
    children: [
      {
        path: "/dashboard",
        element: <AgeGuard><DashboardRouter /></AgeGuard>,
      },
      {
        path: "/transactions",
        element: <AgeGuard><Transactions /></AgeGuard>,
      },
      {
        path: "/goals",
        element: <AgeGuard><Goals /></AgeGuard>,
      },
      {
        path: "/budget",
        element: <AgeGuard><Budget /></AgeGuard>,
      },
    ],
  },

  { path: "*", element: <Navigate to="/" /> },
]);

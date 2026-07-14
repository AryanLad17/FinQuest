import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { Dock } from "../ui/dock-two";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  Wallet,
  BrainCircuit,
  UserCircle,
  LogOut,
} from "lucide-react";

/**
 * AppLayout — persistent shell for all authenticated routes.
 * Renders <Outlet> (the current page) + the floating bottom Dock for adult users.
 * Kids use KidsNav (top) instead of a bottom dock.
 */
export default function AppLayout() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { isKids, logout } = useAuthStore();

  const dockItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      description: "Your financial overview",
      active: location.pathname === "/dashboard",
      onClick: () => navigate("/dashboard"),
    },
    {
      icon: ArrowLeftRight,
      label: "Transactions",
      description: "Log & browse money moves",
      active: location.pathname === "/transactions",
      onClick: () => navigate("/transactions"),
    },
    {
      icon: Target,
      label: "Goals",
      description: "Track savings targets",
      active: location.pathname === "/goals",
      onClick: () => navigate("/goals"),
    },
    {
      icon: Wallet,
      label: "Budget",
      description: "Manage spending limits",
      active: location.pathname === "/budget",
      onClick: () => navigate("/budget"),
    },
    {
      icon: BrainCircuit,
      label: "AI Advisor",
      description: "Smart financial insights",
      onClick: () => navigate("/dashboard"),
    },
    {
      icon: UserCircle,
      label: "Profile",
      description: "Account settings",
      onClick: () => navigate("/dashboard"),
    },
    {
      icon: LogOut,
      label: "Logout",
      description: "End your session",
      onClick: () => { logout(); navigate("/"); },
    },
  ];

  return (
    <>
      {/* Current page */}
      <Outlet />

      {/* Floating bottom dock — adult only */}
      {!isKids && (
        <div className="fixed bottom-6 left-0 right-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <Dock items={dockItems} />
          </div>
        </div>
      )}
    </>
  );
}

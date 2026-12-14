
import {
  LayoutDashboard,
  ReceiptText,
  ChartNoAxesCombined,
  PiggyBank,
  CalendarDays,
  Plus,
  LogOut,
} from "lucide-react";

import { Link, NavLink, useNavigate } from "react-router-dom";
import Button from "./Button";
import type { SidebarProps } from "../types/SidebarTypes";
import Leaf from "../assets/leaf.png";

// Import authentication context to get the logged-in user's information
import { useAuth } from "../context/AuthContext";

// Import Firebase logout function
import { logout } from "../services/authServices";

// Common navigation links for all dashboard pages
const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, end: true },
  { name: "Transactions", path: "/dashboard/transactions", icon: ReceiptText },
  { name: "Budget planner", path: "/dashboard/budget", icon: ChartNoAxesCombined },
  { name: "Cashflow & savings", path: "/dashboard/cashflow", icon: PiggyBank },
  { name: "Recurring bills", path: "/dashboard/recurring-bills", icon: CalendarDays },
];

function Sidebar({ onAddTransaction }: SidebarProps) {
  // Get the current user's information from AuthContext
  const { user } = useAuth();

  // Used to navigate after logout
  const navigate = useNavigate();

 // Handle user logout
const handleLogout = async () => {
  // Redirect to the landing page first
  navigate("/", { replace: true });

  try {
    // Sign out the user from Firebase
    await logout();
  } catch (error) {
    console.error("Logout failed:", error);
  }
};

  return (
    <aside className="hidden w-64 flex-col border-r border-border bg-surface p-5 md:flex">
      {/* Logo */}
      <Link to="/dashboard" className="mb-8 flex items-center gap-2">
        <img src={Leaf} alt="LeafLedger" className="h-9 w-9" />
        <span className="font-display text-xl font-semibold text-primary">
          LeafLedger
        </span>
      </Link>

      {/* Add transaction button */}
      <div className="mb-6">
        <Button
          label="Add transaction"
          icon={<Plus size={17} />}
          onClick={onAddTransaction}
          className="flex w-full items-center justify-center gap-2"
        />
      </div>

      {/* Navigation links */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:bg-surface-low"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Logged-in user information */}
      <div className="border-t border-border pt-5">
        {/* Display the user's name */}
        <p className="text-sm font-medium text-text-primary">
          {user?.displayName || "User"}
        </p>

        {/* Display the user's email */}
        <p className="mb-3 truncate text-xs text-text-secondary">
          {user?.email}
        </p>

        {/* Logout button */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary"
        >
          <LogOut size={17} />
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

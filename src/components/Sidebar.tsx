import {
  LayoutDashboard,
  ReceiptText,
  ChartNoAxesCombined,
  PiggyBank,
  CalendarDays,
  Plus,
  LogOut,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "./Button";
import type { SidebarProps } from "../types/SidebarTypes";
import Leaf from "../assets/leaf.png";

// Common navigation links for all dashboard pages
const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, end: true },
  { name: "Transactions", path: "/dashboard/transactions", icon: ReceiptText },
  { name: "Budget planner", path: "/dashboard/budget", icon: ChartNoAxesCombined },
  { name: "Cashflow & savings", path: "/dashboard/cashflow", icon: PiggyBank },
  { name: "Recurring bills", path: "/dashboard/recurring-bills", icon: CalendarDays },
];

function Sidebar({ onAddTransaction }: SidebarProps) {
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

      {/* User information */}
      <div className="border-t border-border pt-5">
        <p className="mb-3 text-sm font-medium text-text-primary">
          New user
        </p>

        <Link
          to="/login"
          className="flex items-center gap-2 text-sm text-text-secondary"
        >
          <LogOut size={17} />
          Log out
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
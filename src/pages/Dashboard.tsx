
import { useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  Wallet,
  Receipt,
  PiggyBank,
  Plus,
  ChevronLeft,
  ChevronRight,
  Download,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import Leaf from "../assets/leaf.png";

// Sidebar navigation items
const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Transactions", icon: ArrowLeftRight },
  { label: "Budget planner", icon: Target },
  { label: "Cashflow & savings", icon: PiggyBank },
  { label: "Recurring bills", icon: Receipt },
];

function Dashboard() {
  // December 2026 is the starting month
  const [currentDate, setCurrentDate] = useState(new Date(2026, 11, 1));

  // Change to the previous month
  const goPrev = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  // Change to the next month
  const goNext = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  // Display the selected month and year
  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  // Summary card details
  const summaryCards = [
    {
      title: "Monthly income",
      amount: "$0.00",
      icon: Wallet,
    },
    {
      title: "Total expenses",
      amount: "$0.00",
      icon: Receipt,
    },
    {
      title: "Saving pots",
      amount: "$0.00",
      icon: PiggyBank,
    },
  ];

  return (
    <div className="min-h-screen bg-background md:flex">

      {/* Sidebar */}
      <aside className="flex w-full flex-col border-r border-border bg-surface md:min-h-screen md:w-64">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 px-5 py-5">
          <img src={Leaf} alt="LeafLedger logo" className="h-8 w-8" />
          <span className="font-display text-lg font-bold text-primary">
            LeafLedger
          </span>
        </Link>

        {/* Add transaction button */}
        <div className="px-4 pb-4">
          <Button
            label="Add transaction"
            variant="primary"
            icon={<Plus size={16} />}
            className="flex w-full items-center justify-center gap-2"
          />
        </div>

        {/* Navigation links */}
        <nav className="flex flex-1 flex-row gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible">
          {navItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm ${
                  index === 0
                    ? "border border-primary bg-primary/10 font-medium text-primary"
                    : "text-text-secondary hover:bg-surface-low"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* User information at the bottom */}
        <div className="hidden border-t border-border p-4 md:block">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-low text-xs">
              NU
            </div>

            <div>
              <p className="text-sm font-medium text-text-primary">
                New user
              </p>
              <p className="text-xs text-text-secondary">
                Personal budget
              </p>
            </div>
          </div>

          <Link
            to="/login"
            className="mt-4 flex items-center gap-2 text-sm text-text-secondary hover:text-primary"
          >
            <LogOut size={16} />
            Log out
          </Link>
        </div>
      </aside>

      {/* Main dashboard content */}
      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-7">

        {/* Dashboard heading */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="font-display text-2xl font-bold text-text-primary">
              Monthly budget
            </h1>

            <p className="text-sm text-text-secondary">
              Welcome! Set up your first budget or log a transaction to begin.
            </p>
          </div>

          {/* Month navigation and export */}
          <div className="flex flex-wrap items-center gap-2">

            <div className="flex items-center rounded-lg border border-border bg-surface">
              <button
                type="button"
                onClick={goPrev}
                className="p-2 text-text-secondary hover:text-primary"
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>

              <span className="min-w-20 text-center text-sm font-medium">
                {monthName}
              </span>

              <button
                type="button"
                onClick={goNext}
                className="p-2 text-text-secondary hover:text-primary"
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <Button
              label="Export CSV"
              variant="outline"
              icon={<Download size={15} />}
              className="flex items-center gap-2"
            />
          </div>
        </div>

        {/* Money left to spend card */}
        <div className="mb-3 rounded-xl border border-border bg-surface p-5">

          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Left to spend in {currentDate.toLocaleDateString("en-US", {
                month: "long",
              })}
            </p>

            <span className="rounded-full bg-surface-low px-3 py-1 text-xs text-text-secondary">
              No budget set
            </span>
          </div>

          <h2 className="mb-4 font-display text-3xl font-bold text-text-primary">
            $0.00
          </h2>

          {/* Budget progress bar */}
          <div className="h-2 w-full rounded-full bg-surface-low" />
          
          {/* Summary cards */}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {summaryCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="flex items-center justify-between rounded-lg bg-surface-low p-3"
                >
                  <div>
                    <p className="text-xs text-text-secondary">
                      {card.title}
                    </p>

                    <p className="mt-1 font-display font-semibold text-text-primary">
                      {card.amount}
                    </p>
                  </div>

                  <Icon size={17} className="text-secondary" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Empty dashboard message */}
        <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-border bg-surface px-5 py-10 text-center">

          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-low text-primary">
            <Receipt size={22} />
          </div>

          <h2 className="font-display text-lg font-semibold text-text-primary">
            Your {currentDate.toLocaleDateString("en-US", {
              month: "long",
            })} ledger is empty
          </h2>

          <p className="mt-2 max-w-md text-sm text-text-secondary">
            Start by logging your monthly income or first expense, or create
            your first budget category.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button
              label="Log first transaction"
              variant="primary"
              onClick={() => {}}
              className="text-xs"
            />

            <Button
              label="Create a budget"
              variant="outline"
              onClick={() => {}}
              className="text-xs"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

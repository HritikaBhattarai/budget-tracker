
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
import { Link, NavLink } from "react-router-dom";
import Button from "../components/Button";
import Leaf from "../assets/leaf.png";

// Sidebar navigation
const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { name: "Budget planner", path: "/budget", icon: Target },
  { name: "Cashflow & savings", path: "/cashflow", icon: PiggyBank },
  { name: "Recurring bills", path: "/recurring-bills", icon: Receipt },
];

// Transaction type
type Transaction = {
  title: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};

// Starting transaction list is empty
const transactions: Transaction[] = [];

function Dashboard() {
  // Selected month
  const [currentDate, setCurrentDate] = useState(new Date(2026, 11, 1));

  // Change to previous month
  const goPrev = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  // Change to next month
  const goNext = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  // Display selected month
  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  // Calculate income and expenses
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  // Budget will be connected to the Budget Planner later
  const monthlyBudget = 0;

  const moneyLeft = monthlyBudget - expenses;

  // Check whether transactions exist
  const hasData = transactions.length > 0;

  // Summary cards
  const summaryCards = [
    { title: "Monthly income", amount: income, icon: Wallet },
    { title: "Total expenses", amount: expenses, icon: Receipt },
    { title: "Saving pots", amount: 0, icon: PiggyBank },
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

        {/* Add transaction */}
        <div className="px-4 pb-4">
          <Button
            label="Add transaction"
            variant="primary"
            icon={<Plus size={16} />}
            className="flex w-full items-center justify-center gap-2"
          />
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm ${
                    isActive
                      ? "border border-primary bg-primary/10 font-medium text-primary"
                      : "text-text-secondary hover:bg-surface-low"
                  }`
                }
              >
                <Icon size={17} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* User information */}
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

      {/* Dashboard content */}
      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-7">

        {/* Heading and month selection */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="font-display text-2xl font-bold text-text-primary">
              Monthly budget
            </h1>

            <p className="text-sm text-text-secondary">
              Welcome! Set up your first budget or log a transaction to begin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">

            {/* Month navigation */}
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

        {/* Money left to spend */}
        <div className="mb-4 rounded-xl border border-border bg-surface p-5">

          <div className="flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Left to spend in {currentDate.toLocaleDateString("en-US", {
                month: "long",
              })}
            </p>

            <span className="rounded-full bg-surface-low px-3 py-1 text-xs text-text-secondary">
              {monthlyBudget > 0 ? "Budget set" : "No budget set"}
            </span>
          </div>

          <h2 className="mb-4 mt-2 font-display text-3xl font-bold text-text-primary">
            ${moneyLeft.toFixed(2)}
          </h2>

          {/* Budget progress */}
          <div className="h-2 w-full rounded-full bg-surface-low">
            <div
              className="h-2 rounded-full bg-primary"
              style={{
                width:
                  monthlyBudget > 0
                    ? `${Math.min((expenses / monthlyBudget) * 100, 100)}%`
                    : "0%",
              }}
            />
          </div>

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
                      ${card.amount.toFixed(2)}
                    </p>
                  </div>

                  <Icon size={17} className="text-secondary" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Empty state */}
        {!hasData && (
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
                className="text-xs"
              />

              <Button
                label="Create a budget"
                variant="outline"
                className="text-xs"
              />
            </div>
          </div>
        )}

        {/* Data state */}
        {hasData && (
          <div className="rounded-xl border border-border bg-surface p-5">

            <h2 className="mb-4 font-display text-lg font-semibold text-text-primary">
              Recent transactions
            </h2>

            <div className="space-y-4">
              {transactions.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-border pb-3"
                >
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {item.title}
                    </p>

                    <p className="text-xs text-text-secondary">
                      {item.category}
                    </p>
                  </div>

                  <p
                    className={`text-sm font-semibold ${
                      item.type === "income"
                        ? "text-success"
                        : "text-error"
                    }`}
                  >
                    {item.type === "income" ? "+" : "-"}$
                    {item.amount.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

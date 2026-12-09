
import { useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  PiggyBank,
  Receipt,
  Wallet,
  Plus,
  LogOut,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "../components/Button";
import Leaf from "../assets/leaf.png";

type Transaction = {
  title: string;
  category: string;
  amount: number;
  type: "Income" | "Expense";
  date: string;
};

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { name: "Budget planner", path: "/budget", icon: Target },
  { name: "Cashflow & savings", path: "/cashflow", icon: PiggyBank },
  { name: "Recurring bills", path: "/recurring-bills", icon: Receipt },
];

function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Expense");

  // Add a new transaction
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newTransaction: Transaction = {
      title,
      category,
      amount: Number(amount),
      type,
      date: new Date().toLocaleDateString(),
    };

    setTransactions([...transactions, newTransaction]);

    setTitle("");
    setCategory("");
    setAmount("");
    setShowForm(false);
  };

  const income = transactions
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + item.amount, 0);

  const filteredTransactions =
    filter === "All"
      ? transactions
      : transactions.filter((item) => item.type === filter);

  return (
    <div className="min-h-screen bg-background md:flex">

      {/* Sidebar */}
      <aside className="flex w-full flex-col border-r border-border bg-surface md:min-h-screen md:w-64">

        <Link to="/" className="flex items-center gap-2 px-5 py-5">
          <img src={Leaf} alt="LeafLedger logo" className="h-8 w-8" />
          <span className="font-display text-lg font-bold text-primary">
            LeafLedger
          </span>
        </Link>

        <div className="px-4 pb-4">
          <Button
            label="Add transaction"
            icon={<Plus size={16} />}
            className="flex w-full items-center justify-center gap-2"
            onClick={() => setShowForm(true)}
          />
        </div>

        <nav className="flex flex-1 gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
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

        <div className="hidden border-t border-border p-4 md:block">
          <p className="text-sm font-medium text-text-primary">New user</p>
          <p className="text-xs text-text-secondary">Personal budget</p>

          <Link
            to="/login"
            className="mt-4 flex items-center gap-2 text-sm text-text-secondary"
          >
            <LogOut size={16} />
            Log out
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-7">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-text-primary">
              Transactions
            </h1>
            <p className="text-sm text-text-secondary">
              Track and manage your income and expenses.
            </p>
          </div>

          <Button
            label="Add transaction"
            icon={<Plus size={16} />}
            className="flex items-center gap-2"
            onClick={() => setShowForm(true)}
          />
        </div>

        {/* Summary cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          {[
            { title: "Total income", amount: income, icon: Wallet },
            { title: "Total expenses", amount: expenses, icon: Receipt },
            { title: "Balance", amount: income - expenses, icon: PiggyBank },
          ].map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-secondary">{card.title}</p>
                  <Icon size={18} className="text-secondary" />
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-text-primary">
                  ${card.amount.toFixed(2)}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Add transaction form */}
        {showForm && (
          <div className="mb-6 rounded-xl border border-border bg-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Add transaction
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-1 block text-sm text-text-primary">
                  Transaction name
                </label>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Grocery shopping"
                  required
                  className="w-full rounded-lg border border-border px-3 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-text-primary">
                  Category
                </label>
                <input
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  placeholder="e.g. Food"
                  required
                  className="w-full rounded-lg border border-border px-3 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-text-primary">
                  Amount ($)
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="0.00"
                  required
                  className="w-full rounded-lg border border-border px-3 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-text-primary">
                  Type
                </label>
                <select
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value as "Income" | "Expense")
                  }
                  className="w-full rounded-lg border border-border bg-surface px-3 py-3 text-sm"
                >
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                </select>
              </div>

              <div className="flex gap-2 sm:col-span-2">
                <Button
                  label="Save transaction"
                  type="submit"
                />
                <Button
                  label="Cancel"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                />
              </div>
            </form>
          </div>
        )}

        {/* Transaction list */}
        <div className="rounded-xl border border-border bg-surface p-5">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-text-primary">
              All transactions
            </h2>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-sm"
            >
              <option value="All">All transactions</option>
              <option value="Income">Income</option>
              <option value="Expense">Expenses</option>
            </select>
          </div>

          {/* Empty state */}
          {filteredTransactions.length === 0 && (
            <div className="flex min-h-60 flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-low text-primary">
                <Receipt size={22} />
              </div>

              <h3 className="font-display text-lg font-semibold text-text-primary">
                No transactions yet
              </h3>

              <p className="mt-2 max-w-sm text-sm text-text-secondary">
                Your transactions will appear here once you add your first income or expense.
              </p>

              <Button
                label="Add your first transaction"
                icon={<Plus size={16} />}
                className="mt-5 flex items-center gap-2"
                onClick={() => setShowForm(true)}
              />
            </div>
          )}

          {/* Data state */}
          {filteredTransactions.length > 0 && (
            <div className="space-y-4">
              {filteredTransactions.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"
                >
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {item.title}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {item.category} · {item.date}
                    </p>
                  </div>

                  <p
                    className={`text-sm font-semibold ${
                      item.type === "Income" ? "text-success" : "text-error"
                    }`}
                  >
                    {item.type === "Income" ? "+" : "-"}$
                    {item.amount.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Transactions;


import { useEffect, useState } from "react";
import { Search, Trash2, ScrollText } from "lucide-react";

import Topbar from "../components/Topbar";
import { useAuth } from "../context/AuthContext";

import {
  listenToTransactions,
  deleteTransaction,
  type TransactionData,
} from "../services/TransactionServices";

// Add the Firestore document ID to our transaction type
type Transaction = TransactionData & {
  id: string;
};

// Format transaction amounts in Nepali Rupees
const formatAmount = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 2,
  }).format(amount);
};

const TransactionsPage = () => {
  // Get the currently logged-in user's information
  const { user } = useAuth();

  // Store all transactions received from Firestore
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Store search, filter, and sorting values
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");

  // Store loading and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Listen for transaction changes whenever the logged-in user changes
  useEffect(() => {
    // Check whether a user is logged in
    if (!user) {
      setTransactions([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Listen for real-time changes in the user's transactions
    const unsubscribe = listenToTransactions(user.uid, (data) => {
      setTransactions(data);
      setLoading(false);
      setError("");
    });

    // Stop listening when the component is removed
    return () => unsubscribe();
  }, [user]);

  // Calculate total income from all income transactions
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "Income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate total expenses from all expense transactions
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "Expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate the remaining cashflow
  const netCashflow = totalIncome - totalExpenses;

  // Search, filter, and sort the transactions before displaying them
  const filteredTransactions = transactions
    .filter((transaction) => {
      // Convert search text to lowercase for case-insensitive searching
      const searchText = search.toLowerCase();

      // Check whether the search text matches the title, merchant, or category
      const matchesSearch =
        transaction.description.toLowerCase().includes(searchText) ||
        (transaction.merchant || "").toLowerCase().includes(searchText) ||
        transaction.category.toLowerCase().includes(searchText);

      // Show all transactions or only the selected transaction type
      const matchesFilter =
        filter === "All" || transaction.type === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      // Sort transactions by date, either newest or oldest first
      if (sort === "newest") {
        return b.date.localeCompare(a.date);
      }

      return a.date.localeCompare(b.date);
    });

  // Delete a selected transaction from Firestore
  const handleDelete = async (transactionId: string) => {
    // Make sure a user is logged in
    if (!user) return;

    // Ask for confirmation before deleting the transaction
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    // Stop the deletion if the user cancels
    if (!confirmDelete) return;

    try {
      // Delete the selected transaction using its document ID
      await deleteTransaction(user.uid, transactionId);
    } catch (error) {
      console.error("Error deleting transaction:", error);
      setError("Unable to delete transaction. Please try again.");
    }
  };

  return (
    <div>
      {/* Display the shared dashboard topbar */}
      <Topbar
        title="Expense & income tracker"
        subtitle={`${transactions.length} entries recorded`}
      />

      <section className="p-6">

        {/* Display income, expense, and cashflow summary cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Total income received",
              amount: totalIncome,
            },
            {
              title: "Total expenses",
              amount: totalExpenses,
            },
            {
              title: "Net cashflow",
              amount: netCashflow,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-white p-5"
            >
              <p className="text-sm text-text-secondary">
                {item.title}
              </p>

              <h3 className="font-display text-2xl">
                {formatAmount(item.amount)}
              </h3>

              <p className="text-sm text-text-secondary">
                {transactions.length === 0
                  ? "No entries yet"
                  : "Based on your transactions"}
              </p>
            </div>
          ))}
        </div>

        {/* Transaction history section */}
        <div className="rounded-2xl border border-border bg-white p-6">

          {/* Display the section heading and transaction count */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold">
              Transaction history
            </h2>

            <p className="text-sm text-text-secondary">
              {filteredTransactions.length} transactions
            </p>
          </div>

          {/* Search, filter, and sorting controls */}
          <div className="mb-6 flex flex-col gap-3 md:flex-row">

            {/* Search transactions by title, merchant, or category */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search merchant, title, or category..."
                className="w-full rounded-lg border border-border py-3 pl-10 pr-3 outline-none focus:border-primary"
              />
            </div>

            {/* Filter transactions by their type */}
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-lg border border-border px-4 py-3"
            >
              <option value="All">All transactions</option>
              <option value="Expense">Expenses</option>
              <option value="Income">Income</option>
            </select>

            {/* Sort transactions by date */}
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-lg border border-border px-4 py-3"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>

          {/* Show a loading message while fetching transactions */}
          {loading && (
            <p className="py-8 text-center text-text-secondary">
              Loading transactions...
            </p>
          )}

          {/* Display an error if a database operation fails */}
          {error && (
            <p className="py-4 text-center text-red-600">
              {error}
            </p>
          )}

          {/* Show an empty message when no matching transactions exist */}
          {!loading && !error && filteredTransactions.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-10">
              <div className="rounded-full bg-surface-low p-3">
                <ScrollText color="#14532D" />
              </div>

              <h3 className="font-display text-2xl">
                {transactions.length === 0
                  ? "No transactions yet"
                  : "No matching transactions"}
              </h3>

              <p className="text-center text-sm text-text-secondary">
                {transactions.length === 0
                  ? "Add your first transaction to start tracking your income and expenses."
                  : "Try changing your search or filter."}
              </p>
            </div>
          )}

          {/* Display saved transactions in a table */}
          {!loading && filteredTransactions.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">

                {/* Table column headings */}
                <thead>
                  <tr className="border-b border-border text-sm text-text-secondary">
                    <th className="px-3 py-4 font-medium">Date</th>
                    <th className="px-3 py-4 font-medium">Merchant</th>
                    <th className="px-3 py-4 font-medium">Title</th>
                    <th className="px-3 py-4 font-medium">Category</th>
                    <th className="px-3 py-4 font-medium">Type</th>
                    <th className="px-3 py-4 text-right font-medium">
                      Amount
                    </th>
                    <th className="px-3 py-4 text-center font-medium">
                      Action
                    </th>
                  </tr>
                </thead>

                {/* Display each transaction as a table row */}
                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-border last:border-0 hover:bg-surface-low/50"
                    >
                      <td className="px-3 py-4 text-sm">
                        {transaction.date}
                      </td>

                      <td className="px-3 py-4 text-sm font-medium">
                        {transaction.merchant || "-"}
                      </td>

                      <td className="px-3 py-4 text-sm">
                        {transaction.description}
                      </td>

                      <td className="px-3 py-4 text-sm">
                        {transaction.category}
                      </td>

                      {/* Display income and expense with different labels */}
                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            transaction.type === "Income"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>

                      {/* Display positive or negative transaction amount */}
                      <td
                        className={`px-3 py-4 text-right text-sm font-semibold ${
                          transaction.type === "Income"
                            ? "text-success"
                            : "text-text-primary"
                        }`}
                      >
                        {transaction.type === "Income" ? "+" : "-"}
                        {formatAmount(transaction.amount)}
                      </td>

                      {/* Delete the selected transaction */}
                      <td className="px-3 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(transaction.id)}
                          title="Delete transaction"
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default TransactionsPage;


import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import Button from "./Button";

// Import authentication context
import { useAuth } from "../context/AuthContext";

// Import transaction service
import { addTransaction } from "../services/TransactionServices";

function TransactionForm({ onClose }: { onClose: () => void }) {
  // Get the logged-in user's information
  const { user } = useAuth();

  // Store the transaction form values
  const [type, setType] = useState<"Expense" | "Income">("Expense");
  const [description, setDescription] = useState("");
  const [merchant, setMerchant] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  // Store loading and error messages
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save transaction to Firestore
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Make sure a user is logged in
    if (!user) {
      setError("Please log in to save a transaction.");
      return;
    }

    // Check that the amount is valid
    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Save transaction using the logged-in user's UID
      await addTransaction(user.uid, {
        type,
        description,
        merchant,
        amount: Number(amount),
        category,
        date,
      });

      // Close the form after successful saving
      onClose();
    } catch (error) {
      console.error("Error saving transaction:", error);
      setError("Unable to save transaction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-5 shadow-xl">

        {/* Form heading */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">
            Add Transaction
          </h2>

          <button type="button" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Transaction type */}
          <div>
            <label className="text-sm">Transaction Type</label>
            <select
              value={type}
              onChange={(event) =>
                setType(event.target.value as "Expense" | "Income")
              }
              className="mt-1 w-full rounded-lg border border-border p-3"
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="text-sm">Category</label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-border p-3"
            >
              <option value="">Select category</option>
              <option>Housing & Utilities</option>
              <option>Groceries</option>
              <option>Dining & Coffee</option>
              <option>Transport & Fuel</option>
              <option>Shopping & Home</option>
              <option>Health & Wellness</option>
              <option>Subscriptions</option>
              <option>Travel & Weekend</option>
              <option>Salary</option>
              <option>Gifts</option>
              <option>Other</option>
            </select>
          </div>

          {/* Transaction title */}
          <div>
            <label className="text-sm">Title</label>
            <input
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="e.g. Monthly salary, Lunch"
              required
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          {/* Merchant */}
          <div>
            <label className="text-sm">Merchant</label>
            <input
              type="text"
              value={merchant}
              onChange={(event) => setMerchant(event.target.value)}
              placeholder="e.g. Daraz"
              required
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-sm">Amount (NPR)</label>
            <input
              type="number"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              required
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          {/* Date */}
          <div>
            <label className="text-sm">Date</label>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          {/* Display error message */}
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {/* Form buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              label="Cancel"
              variant="outline"
              type="button"
              onClick={onClose}
            />

            <Button
              label={loading ? "Saving..." : "Save Transaction"}
              type="submit"
              disabled={loading}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;

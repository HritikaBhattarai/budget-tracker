
import { X } from "lucide-react";
import Button from "./Button";

function TransactionForm({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
  <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl bg-white p-5 shadow-xl">

        {/* Form heading */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">
            Add transaction
          </h2>
          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* Transaction fields */}
        <form className="space-y-4">
          <div>
            <label className="text-sm">Transaction type</label>
            <select className="mt-1 w-full rounded-lg border border-border p-3">
              <option>Expense</option>
              <option>Income</option>
            </select>
          </div>

          <div>
            <label className="text-sm">Description</label>
            <input
              type="text"
              placeholder="Enter description"
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          <div>
            <label className="text-sm">Amount</label>
            <input
              type="number"
              placeholder="0.00"
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          <div>
            <label className="text-sm">Category</label>
            <select className="mt-1 w-full rounded-lg border border-border p-3">
              <option value="">Select category</option>
              <option>Food</option>
              <option>Shopping</option>
              <option>Housing</option>
              <option>Transport</option>
              <option>Salary</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="text-sm">Date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border border-border p-3"
            />
          </div>

          <div>
            <label className="text-sm">Notes</label>
            <textarea
              placeholder="Add notes (optional)"
              className="mt-1 w-full rounded-lg border border-border p-3"
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button label="Cancel" variant="outline" onClick={onClose} />
            <Button label="Save transaction" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;

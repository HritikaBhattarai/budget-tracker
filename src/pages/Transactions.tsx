
import { ScrollText } from "lucide-react";
import Topbar from "../components/Topbar";
import Button from "../components/Button";

const TransactionsPage = () => {
  return (
    <div>
      <Topbar
        title="Expense & income tracker"
        subtitle="0 entries recorded for December"
      />

      <section className="p-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          {["Total income received", "Total expenses", "Net cashflow"].map(
  (title) => (
    <div
      key={title}
      className="bg-white rounded-xl border border-border p-5"
    >
                <p className="text-sm text-text-secondary">{title}</p>
                <h3 className="text-2xl font-display">$0.00</h3>
                <p className="text-sm text-text-secondary">No entries yet</p>
              </div>
            )
          )}
        </div>

        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4">
          <div className="bg-surface-low p-3 rounded-full">
            <ScrollText color="#14532D" />
          </div>

          <h3 className="font-display text-2xl">No transactions yet</h3>
          <p className="text-sm text-center text-text-secondary/70">
            Add your first transaction to start tracking your income and expenses.
          </p>

          <Button label="Add first transaction" />
        </div>
      </section>
    </div>
  );
};

export default TransactionsPage;

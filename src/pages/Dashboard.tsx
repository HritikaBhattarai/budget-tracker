
import { Wallet } from "lucide-react";
import Topbar from "../components/Topbar";
import Button from "../components/Button";

const DashboardPage = () => {
  return (
    <div>
      <Topbar
        title="Monthly budget"
        subtitle="Welcome! Set up your first budget or log a transaction to begin."
      />

      <section className="p-6">
        {/* Money left to spend */}
        <div className="bg-white rounded-2xl border border-border p-6 mb-6">
          <p className="text-text-secondary text-sm">Left to spend in December</p>
          <h2 className="font-display text-3xl mt-2">$0.00</h2>
          <p className="text-sm text-text-secondary mt-1">No budget set</p>

          <div className="bg-surface-low rounded-full h-2 mt-4" />

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div>
              <p className="text-sm text-text-secondary">Monthly income</p>
              <h3 className="text-xl">$0.00</h3>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total expenses</p>
              <h3 className="text-xl">$0.00</h3>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Saving pots</p>
              <h3 className="text-xl">$0.00</h3>
            </div>
          </div>
        </div>

        {/* Empty ledger */}
        <div className="bg-white rounded-2xl border border-border p-10 flex flex-col items-center gap-4">
          <div className="bg-surface-low p-3 rounded-full">
            <Wallet color="#14532D" />
          </div>

          <h3 className="font-display text-2xl">
            Your December ledger is empty
          </h3>

          <p className="text-sm text-center text-text-secondary/70">
            Add your first income or expense to start managing your monthly budget.
          </p>

          <div className="flex gap-2">
            <Button label="Log first transaction" />
            <Button label="Create a budget" variant="outline" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;


import { PiggyBank } from "lucide-react";
import Topbar from "../components/Topbar";
import Button from "../components/Button";

const CashflowPage = () => {
  return (
    <div>
      <Topbar
        title="Savings & cashflow overview"
        subtitle="No saving pots or cashflow history yet"
      />

      <section className="p-6">
        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center justify-center gap-4">
          <div className="bg-surface-low p-3 rounded-full">
            <PiggyBank color="#14532D" />
          </div>

          <h3 className="font-display text-2xl">
            Create your first saving pot
          </h3>

          <p className="text-sm max-w-md text-center text-text-secondary/70">
            Set aside money for your goals and keep track of your savings over time.
          </p>

          <Button label="Create saving pot" />
        </div>
      </section>
    </div>
  );
};

export default CashflowPage;

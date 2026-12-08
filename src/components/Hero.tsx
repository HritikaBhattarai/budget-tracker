import { useNavigate } from "react-router-dom";
import Button from "./Button";
import {
  ArrowRight,
  CircleCheck,
} from "lucide-react";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="grid grid-cols-1 gap-6 px-8 py-10 md:grid-cols-12">

      {/* Introduction on the left side */}
      <div className="col-span-6 py-9">

        <h1 className="mb-4 max-w-lg font-display text-2xl font-bold leading-tight text-primary md:text-4xl">
          Calm clarity for every dollar you earn and spend.
        </h1>

        <p className="mb-6 max-w-lg text-base leading-relaxed text-text-secondary">
          Track daily expenses, log paychecks, and keep your monthly
          category budgets on pace, without cluttered spreadsheets or noisy
          alerts.
        </p>

        {/* Main action buttons */}
        <div className="flex flex-wrap gap-3">

          <Button
            label= "Open monthly budget"
            variant="primary"
            icon= {<ArrowRight size={18}/>}
            className= "flex items-center gap-2" 
            onClick={() => navigate("/dashboard")}
         />

          <Button
           label= "View expense tracker"
           variant="outline"
           onClick={() => navigate("/dashboard")}
          />

        </div>

        {/* Three quick highlights */}
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-4">

          <div>
            <h3 className="font-display text-xl font-bold text-primary">
              30 sec
            </h3>
            <p className="mt-1 text-xs text-text-secondary">
              To log an entry
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-primary">
              8 envelopes
            </h3>
            <p className="mt-1 text-xs text-text-secondary">
              Monthly categories
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-primary">
              100%
            </h3>
            <p className="mt-1 text-xs text-text-secondary">
              Clear cashflow view
            </p>
          </div>

        </div>
      </div>

      {/* Financial dashboard preview on the right */}
      <div className="col-span-6 rounded-2xl border border-border bg-surface p-4 md:p-6">

        {/* Dashboard heading */}
        <div className="mb-6 flex justify-between border-b border-border pb-4">

          <div className="flex flex-col">
            <span className="text-xs text-text-secondary">
              December 2026 preview
            </span>

            <span className="text-lg font-semibold text-text-primary">
              Left to spend
            </span>
          </div>

          <div className="flex h-fit items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-primary-container">
            <CircleCheck size={16} />

            <span className="text-xs font-medium">
              On track · 47%
            </span>
          </div>

        </div>

        {/* Remaining budget */}
        <div className="mb-6 flex flex-col gap-3">

          <span className="font-display text-3xl font-semibold text-text-primary md:text-4xl">
            $2,465.60
          </span>

          {/* Overall budget progress bar */}
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-low">
            <div className="h-full w-[47%] rounded-full bg-primary"></div>
          </div>

          <div className="flex justify-between text-xs text-text-secondary">
            <span>$2,184.40 spent</span>
            <span>$4,650.00 budgeted</span>
          </div>

        </div>

        {/* Income and savings summary */}
        <div className="mb-6 grid grid-cols-2 gap-4">

          <div className="flex flex-col rounded-xl bg-surface-low p-4">
            <span className="text-xs text-text-secondary">
              Monthly income
            </span>

            <span className="font-mono text-lg font-semibold text-secondary">
              $6,450.00
            </span>
          </div>

          <div className="flex flex-col rounded-xl bg-surface-low p-4">
            <span className="text-xs text-text-secondary">
              Planned savings
            </span>

            <span className="font-mono text-lg font-semibold text-primary">
              $1,800.00
            </span>
          </div>

        </div>

        {/* Grocery category progress */}
        <div className="border-t border-border pt-4">

          <div className="flex justify-between pb-2">
            <span className="text-sm font-medium text-text-primary">
              Groceries
            </span>

            <span className="font-mono text-sm text-text-secondary">
              $248.40 / $650.00
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-low">
            <div className="h-full w-[38%] rounded-full bg-primary"></div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;

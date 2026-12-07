
import expenselogo from "../assets/expense.png";
import budgetlogo from "../assets/budget.png";
import { TrendingUp } from "lucide-react";

function Features() {
  return (
    <section
      id="features"
      className="border-y border-[#D1DBD3] bg-[#F0F4F1] px-8 py-10"
    >

      {/* Heading and short introduction */}
      <div className="mb-8 max-w-2xl">

        <h2 className="text-2xl font-semibold text-[#202923]">
          Everything you need for your monthly routine
        </h2>

        <p className="mt-2 text-base leading-relaxed text-[#657168]">
          Jump straight into any workspace view to log spending, tune
          limits, or review savings progress.
        </p>

      </div>

      {/* Three feature cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        {/* Expense tracker */}
        <div
          id="transactions"
          className="flex flex-col gap-2.5 rounded-xl border border-[#D1DBD3] bg-white p-6"
        >

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F4F1]">
            <img
              src={expenselogo}
              alt="Expense tracker"
              className="h-7 w-7 object-contain"
            />
          </div>

          <h3 className="text-lg font-semibold text-[#202923]">
            Expense & income tracker
          </h3>

          <p className="text-sm leading-relaxed text-[#657168]">
            Record your daily expenses and income. Keep all your
            transactions organised in one place.
          </p>

          <a
            href="#transactions"
            className="flex items-center gap-2 border-t border-[#EDF0ED] pt-3 text-sm font-medium text-[#00552D]"
          >
            Open tracker <span>→</span>
          </a>

        </div>

        {/* Budget planner */}
        <div
          id="budget"
          className="flex flex-col gap-2.5 rounded-xl border border-[#D1DBD3] bg-white p-6"
        >

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F4F1]">
            <img
              src={budgetlogo}
              alt="Budget planner"
              className="h-7 w-7 object-contain"
            />
          </div>

          <h3 className="text-lg font-semibold text-[#202923]">
            Budget category planner
          </h3>

          <p className="text-sm leading-relaxed text-[#657168]">
            Allocate your monthly income across spending envelopes and
            adjust limits as your month evolves.
          </p>

          <a
            href="#budget"
            className="flex items-center gap-2 border-t border-[#EDF0ED] pt-3 text-sm font-medium text-[#00552D]"
          >
            Plan categories <span>→</span>
          </a>

        </div>

        {/* Savings and cashflow */}
        <div
          id="cashflow"
          className="flex flex-col gap-2.5 rounded-xl border border-[#D1DBD3] bg-white p-6"
        >

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F4F1]">
            <TrendingUp size={24} className="text-[#00552D]" />
          </div>

          <h3 className="text-lg font-semibold text-[#202923]">
            Savings & cashflow
          </h3>

          <p className="text-sm leading-relaxed text-[#657168]">
            Compare six months of income versus spending and watch your
            emergency and travel goals grow.
          </p>

          <a
            href="#cashflow"
            className="flex items-center gap-2 border-t border-[#EDF0ED] pt-3 text-sm font-medium text-[#00552D]"
          >
            View cashflow <span>→</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Features;

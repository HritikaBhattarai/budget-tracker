
import expenselogo from "../assets/expense.png";
import budgetlogo from "../assets/budget.png";

function Features() {
  return (
    <section id="features" className="bg-[#F0F4F1] px-5 py-8 sm:px-7">

      {/* Heading and short introduction */}
      <div className="max-w-[520px]">
        <h2 className="text-xl font-semibold tracking-tight text-[#202923]">
          Everything you need for your monthly routine
        </h2>

        <p className="mt-1 text-[10px] leading-[1.7] text-[#657168]">
          Jump straight into any workspace view to log spending, tune limits,
          or review savings progress.
        </p>
      </div>

      {/* Three feature cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

        {/* Expense tracker */}
        <div id="transactions" className="rounded-xl border border-[#D1DBD3] bg-white p-3.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0F4F1]">
            <img src={expenselogo} alt="Expense tracker" className="h-4 w-4 object-contain" />
          </div>

          <h3 className="mt-2 text-xs font-semibold text-[#202923]">
            Expense & income tracker
          </h3>

          <p className="mt-1.5 min-h-[42px] text-[9px] leading-[1.6] text-[#657168]">
            Log expenses or paychecks in seconds and search or filter your
            full monthly ledger by type.
          </p>

          <a href="#transactions" className="mt-2.5 block border-t border-[#EDF0ED] pt-2.5 text-[9px] font-medium text-[#00552D]">
            Open tracker →
          </a>
        </div>

        {/* Budget planner */}
        <div id="budget" className="rounded-xl border border-[#D1DBD3] bg-white p-3.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0F4F1]">
            <img src={budgetlogo} alt="Budget planner" className="h-4 w-4 object-contain" />
          </div>

          <h3 className="mt-2 text-xs font-semibold text-[#202923]">
            Budget category planner
          </h3>

          <p className="mt-1.5 min-h-[42px] text-[9px] leading-[1.6] text-[#657168]">
            Allocate your monthly income across spending envelopes and
            adjust limits as your month evolves.
          </p>

          <a href="#budget" className="mt-2.5 block border-t border-[#EDF0ED] pt-2.5 text-[9px] font-medium text-[#00552D]">
            Plan categories →
          </a>
        </div>

        {/* Savings and cashflow */}
        <div id="cashflow" className="rounded-xl border border-[#D1DBD3] bg-white p-3.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0F4F1]">
            <span className="text-sm font-semibold text-[#00552D]">$</span>
          </div>

          <h3 className="mt-2 text-xs font-semibold text-[#202923]">
            Savings & cashflow
          </h3>

          <p className="mt-1.5 min-h-[42px] text-[9px] leading-[1.6] text-[#657168]">
            Compare six months of income versus spending and watch your
            emergency and travel goals grow.
          </p>

          <a href="#cashflow" className="mt-2.5 block border-t border-[#EDF0ED] pt-2.5 text-[9px] font-medium text-[#00552D]">
            View cashflow →
          </a>
        </div>

      </div>
    </section>
  );
}

export default Features;

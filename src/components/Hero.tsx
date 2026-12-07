
import {
  ArrowRight,
  CircleCheck,
} from "lucide-react";

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-6 px-8 py-10 md:grid-cols-12">

      {/* Introduction on the left side */}
      <div className="col-span-6 py-9">

        <h1 className="mb-4 max-w-lg text-2xl font-bold leading-tight text-[#004522] md:text-4xl">
          Calm clarity for every dollar you earn and spend.
        </h1>

        <p className="mb-6 max-w-lg text-base leading-relaxed text-[#58645C]">
          Track daily expenses, log paychecks, and keep your monthly
          category budgets on pace, without cluttered spreadsheets or noisy
          alerts.
        </p>

        {/* Main action buttons */}
        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-lg bg-[#004522] px-4 py-2.5 text-white transition hover:bg-[#00613A]">
            <ArrowRight size={18} />
            Open monthly budget
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-[#D1DBD3] px-4 py-2.5 text-[#004522] transition hover:bg-[#F0F4F1]">
            View expense tracker
          </button>

        </div>

        {/* Three quick highlights */}
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#D6DED7] pt-4">

          <div>
            <h3 className="text-xl font-bold text-[#004522]">
              30 sec
            </h3>
            <p className="mt-1 text-xs text-[#657168]">
              To log an entry
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#004522]">
              8 envelopes
            </h3>
            <p className="mt-1 text-xs text-[#657168]">
              Monthly categories
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#004522]">
              100%
            </h3>
            <p className="mt-1 text-xs text-[#657168]">
              Clear cashflow view
            </p>
          </div>

        </div>
      </div>

      {/* Financial dashboard preview on the right */}
      <div className="col-span-6 rounded-2xl border border-[#D1DBD3] bg-white p-4 md:p-6">

        {/* Dashboard heading */}
        <div className="mb-6 flex justify-between border-b border-[#EDF0ED] pb-4">

          <div className="flex flex-col">
            <span className="text-xs text-[#657168]">
              December 2026 preview
            </span>

            <span className="text-lg font-semibold text-[#202923]">
              Left to spend
            </span>
          </div>

          <div className="flex h-fit items-center gap-2 rounded-full bg-[#DCFCE7] px-3 py-1 text-[#14532D]">
            <CircleCheck size={16} />

            <span className="text-xs font-medium">
              On track · 47%
            </span>
          </div>

        </div>

        {/* Remaining budget */}
        <div className="mb-6 flex flex-col gap-3">

          <span className="text-3xl font-semibold text-[#202923] md:text-4xl">
            $2,465.60
          </span>

          {/* Overall budget progress bar */}
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8EEEA]">
            <div className="h-full w-[47%] rounded-full bg-[#00552D]"></div>
          </div>

          <div className="flex justify-between text-xs text-[#58645C]">
            <span>$2,184.40 spent</span>
            <span>$4,650.00 budgeted</span>
          </div>

        </div>

        {/* Income and savings summary */}
        <div className="mb-6 grid grid-cols-2 gap-4">

          <div className="flex flex-col rounded-xl bg-[#F0F4F1] p-4">
            <span className="text-xs text-[#657168]">
              Monthly income
            </span>

            <span className="font-mono text-lg font-semibold text-[#008477]">
              $6,450.00
            </span>
          </div>

          <div className="flex flex-col rounded-xl bg-[#F0F4F1] p-4">
            <span className="text-xs text-[#657168]">
              Planned savings
            </span>

            <span className="font-mono text-lg font-semibold text-[#00552D]">
              $1,800.00
            </span>
          </div>

        </div>

        {/* Grocery category progress */}
        <div className="border-t border-[#EDF0ED] pt-4">

          <div className="flex justify-between pb-2">
            <span className="text-sm font-medium text-[#26352B]">
              Groceries
            </span>

            <span className="font-mono text-sm text-[#58645C]">
              $248.40 / $650.00
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8EEEA]">
            <div className="h-full w-[38%] rounded-full bg-[#00552D]"></div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;

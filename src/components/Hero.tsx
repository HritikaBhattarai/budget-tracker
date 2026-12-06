
function Hero() {
  return (
    <section className="grid gap-8 border-b border-[#D9E1DA] bg-[#F7FAF8] px-5 py-8 sm:px-7 md:grid-cols-2 md:items-center md:gap-6 md:py-8">

      {/* Introduction on the left side */}
      <div>
        <h1 className="max-w-[440px] text-[30px] font-semibold leading-[1.12] tracking-tight text-[#202923] sm:text-[36px]">
          Calm clarity for every dollar you earn and spend.
        </h1>

        <p className="mt-3 max-w-[440px] text-[11px] leading-[1.7] text-[#58645C]">
          Track daily expenses, log paychecks, and keep your monthly category
          budgets on pace—without cluttered spreadsheets or noisy alerts.
        </p>

        {/* Main actions */}
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#budget" className="rounded-md bg-[#004522] px-3 py-2 text-[10px] font-medium text-white hover:bg-[#00613A]">
            → Open monthly budget
          </a>

          <a href="#transactions" className="rounded-md border border-[#D1DAD2] bg-white px-3 py-2 text-[10px] font-medium text-[#26352B] hover:bg-[#F1F5F2]">
            View expense tracker
          </a>
        </div>

        {/* Three quick highlights */}
        <div className="mt-4 grid grid-cols-3 border-t border-[#D6DED7] pt-3">
          <div>
            <p className="font-mono text-sm font-bold text-[#26352B]">30 sec</p>
            <p className="text-[9px] text-[#657168]">To log an entry</p>
          </div>

          <div>
            <p className="font-mono text-sm font-bold text-[#26352B]">8 envelopes</p>
            <p className="text-[9px] text-[#657168]">Monthly categories</p>
          </div>

          <div>
            <p className="font-mono text-sm font-bold text-[#008477]">100%</p>
            <p className="text-[9px] text-[#657168]">Clear cashflow view</p>
          </div>
        </div>
      </div>

      {/* Financial dashboard preview on the right */}
      <div className="rounded-xl border border-[#D2DCD4] bg-white p-4 sm:p-5">

        <div className="flex items-start justify-between border-b border-[#EDF0ED] pb-3">
          <div>
            <p className="text-[9px] text-[#737E75]">December 2026 preview</p>
            <h2 className="text-xs font-semibold text-[#202923]">Left to spend</h2>
          </div>

          <span className="rounded-full bg-[#DDF7E7] px-2.5 py-1 text-[9px] text-[#17643A]">
            ◉ On track · 47%
          </span>
        </div>

        <div className="mt-3">
          <p className="text-[25px] font-semibold tracking-tight text-[#202923]">
            $2,465.60
          </p>

          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#E8EEEA]">
            <div className="h-full w-[47%] rounded-full bg-[#00552D]" />
          </div>

          <div className="mt-1.5 flex justify-between text-[9px] text-[#58645C]">
            <span>$2,184.40 spent</span>
            <span>$4,650.00 budgeted</span>
          </div>
        </div>

        {/* Income and savings summary */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg bg-[#F0F4F1] p-3">
            <p className="text-[9px] text-[#657168]">Monthly income</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#008477]">
              $6,450.00
            </p>
          </div>

          <div className="rounded-lg bg-[#F0F4F1] p-3">
            <p className="text-[9px] text-[#657168]">Planned savings</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#00552D]">
              $1,800.00
            </p>
          </div>
        </div>

        {/* Grocery category progress */}
        <div className="mt-4 border-t border-[#EDF0ED] pt-3">
          <div className="flex justify-between text-[9px]">
            <span className="font-medium text-[#26352B]">Groceries</span>
            <span className="font-mono text-[#58645C]">$248.40 / $650.00</span>
          </div>

          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E8EEEA]">
            <div className="h-full w-[38%] rounded-full bg-[#00552D]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

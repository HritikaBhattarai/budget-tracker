
function Footer() {
  return (
    <footer className="bg-[#F0F4F1] px-8 py-6 text-[#202923]">

      <div className="mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">

        {/* Application name and description */}
        <p className="text-sm text-[#657168]">
          LeafLedger · Personal Budget & Expense Workspace
        </p>

        {/* Quick links to landing page sections */}
        <div className="flex flex-wrap gap-4 text-xs text-[#657168]">

          <a href="/" className="transition hover:text-[#00552D]">
            Dashboard
          </a>

          <a href="#transactions" className="transition hover:text-[#00552D]">
            Transactions
          </a>

          <a href="#budget" className="transition hover:text-[#00552D]">
            Budget planner
          </a>

          <a href="#cashflow" className="transition hover:text-[#00552D]">
            Cashflow & savings
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

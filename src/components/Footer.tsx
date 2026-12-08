
function Footer() {
  return (
    <footer className="bg-surface-low px-8 py-6 text-text-primary">

      <div className="mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">

        {/* Application name and description */}
        <p className="text-sm text-text-secondary">
          LeafLedger · Personal Budget & Expense Workspace
        </p>

        {/* Quick links to landing page sections */}
        <div className="flex flex-wrap gap-4 text-xs text-text-secondary">

          <a href="/" className="transition hover:text-primary">
            Dashboard
          </a>

          <a href="#transactions" className="transition hover:text-primary">
            Transactions
          </a>

          <a href="#budget" className="transition hover:text-primary">
            Budget planner
          </a>

          <a href="#cashflow" className="transition hover:text-primary">
            Cashflow & savings
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

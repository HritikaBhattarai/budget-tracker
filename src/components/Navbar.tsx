import Background from "../assets/Background.png";
const Navbar = () => {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-3 md:px-6">
      {/* Logo */}
      <a href="/" className="flex shrink-0 items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <img src={Background} alt="Logo" className="h-7 w-7" />
        </div>

        <span className="text-lg font-semibold tracking-tight text-text-primary">
          LeafLedger
        </span>
      </a>

      {/* Navigation Links */}
      <div className="hidden items-center gap-7 lg:flex">
        <a>Features</a>

        <a
          href="#transactions"
          className="text-sm text-text-secondary transition-colors hover:text-primary"
        >
          Transactions
        </a>

        <a
          href="#budget"
          className="text-sm text-text-secondary transition-colors hover:text-primary"
        >
          Budget planner
        </a>

        <a
          href="#cashflow"
          className="text-sm text-text-secondary transition-colors hover:text-primary"
        >
          Cashflow & savings
        </a>
      </div>

      {/* Action Buttons */}
      <div className="flex shrink-0 items-center gap-2">
        <button className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-muted">
          Log in
        </button>

        <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover">
          Open dashboard
        </button>
      </div>
    </div>
  );
};

export default Navbar;

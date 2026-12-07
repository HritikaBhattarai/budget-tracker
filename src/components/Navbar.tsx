
import leafLogo from "../assets/leaf.png";

// Navigation bar displayed at the top of the landing page.
function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D1DBD3] bg-white px-4 py-3.5 md:px-8">

      {/* LeafLedger logo and application name */}
      <a href="/" className="flex shrink-0 items-center gap-2 p-1">

        <img
          src={leafLogo}
          alt="LeafLedger logo"
          className="h-7 w-7 rounded-md object-contain"
        />

        <span className="text-lg font-bold text-[#004522] md:text-xl">
          LeafLedger
        </span>

      </a>

      {/* Main navigation links */}
      <div className="hidden flex-wrap items-center gap-4 text-xs text-[#58645C] md:flex lg:gap-6 lg:text-sm">

        <a href="#features" className="transition hover:text-[#00552D]">
          Features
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

      {/* Login and dashboard buttons */}
      <div className="flex shrink-0 items-center gap-2">

        <button className="rounded-lg border border-[#D1DBD3] px-3 py-2 text-xs transition hover:bg-[#F0F4F1] md:px-4 md:text-sm">
          Log in
        </button>

        <button className="rounded-lg bg-[#004522] px-3 py-2 text-xs text-white transition hover:bg-[#00613A] md:px-4 md:text-sm">
          Open dashboard
        </button>

      </div>

    </nav>
  );
}

export default Navbar;

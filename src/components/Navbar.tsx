import leafLogo from "../assets/leaf.png";

// Navigation bar displayed at the top of the landing page.
function Navbar() {
  return (
    <nav className="flex min-h-[40px] items-center justify-between gap-3 border-b border-[#DCE4DE] bg-white px-5 py-2 sm:px-7">

      {/* LeafLedger logo and application name */}
      <a href="/" className="flex shrink-0 items-center gap-1.5">
        <img
          src={leafLogo}
          alt="LeafLedger logo"
          className="h-6 w-6 rounded-md object-contain"
        />

        <span className="text-[12px] font-semibold text-[#202923]">
          LeafLedger
        </span>
      </a>

      {/* Main navigation links */}
      <div className="hidden items-center gap-5 text-[9px] font-medium text-[#354139] md:flex">
        <a href="#features" className="transition hover:text-[#008477]">
          Features
        </a>

        <a href="#transactions" className="transition hover:text-[#008477]">
          Transactions
        </a>

        <a href="#budget" className="transition hover:text-[#008477]">
          Budget planner
        </a>

        <a href="#cashflow" className="transition hover:text-[#008477]">
          Cashflow & savings
        </a>
      </div>

      {/* Login and dashboard buttons */}
      <div className="flex shrink-0 items-center gap-1.5">
        <button className="rounded-md border border-[#D2DCD4] bg-white px-2.5 py-1.5 text-[9px] font-medium text-[#26352B] transition hover:bg-[#F3F7F4]">
          Log in
        </button>

        <button className="rounded-md bg-[#004522] px-2.5 py-1.5 text-[9px] font-medium text-white transition hover:bg-[#00613A]">
          Open dashboard
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import leafLogo from "../assets/leaf.png";

// Navigation bar displayed at the top of the landing page.
function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3.5 md:px-8">

      {/* LeafLedger logo and application name */}
      <Link to="/" className="flex shrink-0 items-center gap-2 p-1">

        <img
          src={leafLogo}
          alt="LeafLedger logo"
          className="h-7 w-7 rounded-md object-contain"
        />

        <span className="font-display text-lg font-bold text-primary md:text-xl">
          LeafLedger
        </span>

      </Link>

      {/* Main navigation links */}
      <div className="hidden flex-wrap items-center gap-4 text-xs text-text-secondary md:flex lg:gap-6 lg:text-sm">

        <a href="#features" className="transition hover:text-secondary">
          Features
        </a>

        <a href="#transactions" className="transition hover:text-secondary">
          Transactions
        </a>

        <a href="#budget" className="transition hover:text-secondary">
          Budget planner
        </a>

        <a href="#cashflow" className="transition hover:text-secondary">
          Cashflow & savings
        </a>

      </div>

      {/* Login and dashboard buttons */}
      <div className="flex shrink-0 items-center gap-2">

        <Button 
        label="Login"
        variant= "outline"
        onClick={() => navigate("/login")}
        />

        <Button 
        label="Open dashboard"
        variant= "primary"
        onClick={() => navigate("/dashboard")}
        />
      </div>

    </nav>
  );
}

export default Navbar;

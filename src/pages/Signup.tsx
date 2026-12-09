
import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Leaf from "../assets/leaf.png";

function Signup() {
  const navigate = useNavigate();

  // Show or hide the password
  const [showPassword, setShowPassword] = useState(false);

  // Handle signup form submission
  const handleSignup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background px-4 py-10">

      {/* LeafLedger logo */}
      <Link to="/" className="mb-6 flex items-center justify-center gap-2">
        <img src={Leaf} alt="LeafLedger logo" className="h-10 w-10" />

        <h1 className="font-display text-2xl font-semibold text-text-primary">
          LeafLedger
        </h1>
      </Link>

      {/* Signup card */}
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-7">

        {/* Login and signup tabs */}
        <div className="mb-6 flex rounded-xl bg-surface-low p-1">
          <Link
            to="/login"
            className="w-1/2 rounded-lg py-2 text-center text-sm text-text-secondary"
          >
            Log in
          </Link>

          <Link
            to="/signup"
            className="w-1/2 rounded-lg bg-white py-2 text-center text-sm font-medium text-text-primary shadow-sm"
          >
            Create account
          </Link>
        </div>

        {/* Heading */}
        <h2 className="mb-1 font-display text-2xl font-semibold text-text-primary">
          Create your account
        </h2>

        <p className="mb-6 text-sm text-text-secondary">
          Start tracking your spending and build a monthly budget.
        </p>

        {/* Signup form */}
        <form className="space-y-4" onSubmit={handleSignup}>

          {/* Full name */}
          <div>
            <label className="mb-1 block text-sm text-text-primary">
              Full name
            </label>

            <input
              type="text"
              placeholder="Alex Morgan"
              required
              autoComplete="name"
              className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          {/* Email address */}
          <div>
            <label className="mb-1 block text-sm text-text-primary">
              Email address
            </label>

            <input
              type="email"
              placeholder="alex@example.com"
              required
              autoComplete="email"
              className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm text-text-primary">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-border px-3 focus-within:border-primary">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                required
                autoComplete="new-password"
                className="w-full bg-transparent py-3 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-text-secondary"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Reusable button */}
          <Button
            label="Create account"
            variant="primary"
            type="submit"
            className="w-full py-3"
          />
        </form>

        {/* Login link */}
        <p className="mt-5 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

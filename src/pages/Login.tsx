
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Leaf from "../assets/leaf.png";

function Login() {
  const navigate = useNavigate();
  // To show or hide the password
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-background px-4 py-10">

      {/* LeafLedger logo */}
      <Link to="/" className="mb-6 flex items-center justify-center gap-2">
        <img src={Leaf} alt="LeafLedger Logo" className="h-10 w-10" />

        <h1 className="text-2xl font-semibold text-text-primary">
          LeafLedger
        </h1>
      </Link>

      {/* Login and signup card */}
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-white p-7">

        {/* Tabs */}
        <div className="mb-6 flex rounded-xl bg-surface-low p-1">
          <Link
            to="/login"
            className="w-1/2 rounded-lg bg-white py-2 text-center shadow-sm"
          >
            Log in
          </Link>

          <Link
            to="/signup"
            className="w-1/2 rounded-lg py-2 text-center"
          >
            Create account
          </Link>
        </div>

        {/* Heading and description */}
        <h2 className="mb-1 text-2xl font-semibold text-text-primary">
          Welcome back
        </h2>

        <p className="mb-6 text-sm text-text-secondary">
          Sign in to manage your monthly budget and saving pots.
        </p>

        {/* Login form */}
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            navigate("/dashboard");
          }}
        >

          {/* Email address */}
          <div>
            <label className="mb-1 block text-sm">
              Email address
            </label>

            <input
              type="email"
              placeholder="alex@example.com"
              className="w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-border px-3 focus-within:border-primary">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full py-3 outline-none"
              />

              {/* Show or hide password */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-text-secondary"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Login button */}
          <Button
            label="Log in"
            variant="primary"
            type="submit"
            className="w-full py-3"
          />

        </form>
      </div>
    </div>
  );
}

export default Login;

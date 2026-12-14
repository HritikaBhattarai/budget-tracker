
import { Link } from "react-router-dom";
import SignupForm from "../components/auth/SignupForm";
import Leaf from "../assets/leaf.png";

function Signup() {
  return (
    <div className="min-h-screen bg-background px-4 py-10">

      {/* LeafLedger logo */}
      <Link to="/" className="mb-6 flex items-center justify-center gap-2">
        <img src={Leaf} alt="LeafLedger Logo" className="h-10 w-10" />

        <h1 className="text-2xl font-semibold text-text-primary">
          LeafLedger
        </h1>
      </Link>

      {/* Signup card */}
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-white p-7">

        {/* Login and signup tabs */}
        <div className="mb-6 flex rounded-xl bg-surface-low p-1">
          <Link
            to="/login"
            className="w-1/2 rounded-lg py-2 text-center"
          >
            Log in
          </Link>

          <Link
            to="/signup"
            className="w-1/2 rounded-lg bg-white py-2 text-center shadow-sm"
          >
            Create account
          </Link>
        </div>

        {/* Heading and description */}
        <h2 className="mb-1 text-2xl font-semibold text-text-primary">
          Create your account
        </h2>

        <p className="mb-6 text-sm text-text-secondary">
          Sign up to start managing your monthly budget and savings.
        </p>

        {/* Firebase signup form */}
        <SignupForm />
      </div>
    </div>
  );
}

export default Signup;

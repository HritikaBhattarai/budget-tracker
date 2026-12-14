
// useState stores values entered by the user, and FormEvent provides the TypeScript form event type
import { useState, type FormEvent } from "react";

// Eye and EyeOff icons are used to show and hide the password
import { Eye, EyeOff } from "lucide-react";

// useNavigate is used to redirect the user after successful signup
import { useNavigate } from "react-router-dom";

// Import the signup function to create a new Firebase account
import { signup } from "../../services/authServices";

// Import the reusable Button component
import Button from "../Button";

// Signup form component
function SignupForm() {

  // Used to navigate the user to another page
  const navigate = useNavigate();

  // Store the name, email and password entered by the user
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Control password visibility and store signup error messages
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Handle form submission and create a new Firebase account
  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {

    // Prevent the page from reloading when the form is submitted
    event.preventDefault();

    // Clear any previous error message
    setError("");

    try {
      // Send the user's details to Firebase to create an account and Firestore profile
      await signup({ name, email, password });

      // Redirect the user to the dashboard after successful signup
      navigate("/dashboard");

    } catch (error: unknown) {

      // Display the error message if signup fails
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create account. Please try again."
      );
    }
  };

  return (

    // Run handleSignup when the user submits the form
    <form className="space-y-4" onSubmit={handleSignup}>

      {/* Full name field */}
      <div>

        {/* Label for the name input */}
        <label className="mb-1 block text-sm text-text-primary">
          Full name
        </label>

        <input
          type="text"

          // Display the current name value stored in state
          value={name}

          // Update the name state whenever the user types
          onChange={(e) => setName(e.target.value)}

          placeholder="Alex Morgan"
          required
          autoComplete="name"
          className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary"
        />
      </div>

      {/* Email address field */}
      <div>

        {/* Label for the email input */}
        <label className="mb-1 block text-sm text-text-primary">
          Email address
        </label>

        <input
          type="email"

          // Display the current email value stored in state
          value={email}

          // Update the email state whenever the user types
          onChange={(e) => setEmail(e.target.value)}

          placeholder="alex@example.com"
          required
          autoComplete="email"
          className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary"
        />
      </div>

      {/* Password field with show/hide option */}
      <div>

        {/* Label for the password input */}
        <label className="mb-1 block text-sm text-text-primary">
          Password
        </label>

        <div className="flex items-center rounded-xl border border-border px-3 focus-within:border-primary">

          <input

            // Change the input type depending on password visibility
            type={showPassword ? "text" : "password"}

            // Display the current password value stored in state
            value={password}

            // Update the password state whenever the user types
            onChange={(e) => setPassword(e.target.value)}

            placeholder="Create a password"
            required

            // Require a minimum of six characters
            minLength={6}

            autoComplete="new-password"
            className="w-full bg-transparent py-3 text-sm outline-none"
          />

          {/* Button to toggle password visibility */}
          <button
            type="button"

            // Switch between showing and hiding the password
            onClick={() => setShowPassword(!showPassword)}

            className="text-text-secondary"

            // Provide an accessible label for the password visibility button
            aria-label={showPassword ? "Hide password" : "Show password"}
          >

            {/* Display the appropriate icon based on password visibility */}
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Display an error message only when signup fails */}
      {error && <p className="text-sm text-error">{error}</p>}

      {/* Reusable button to submit the signup form */}
      <Button
        label="Create account"
        variant="primary"
        type="submit"
        className="w-full py-3"
      />

    </form>
  );
}

// Export the component so it can be used in the file that calls i.e signup.tsx
export default SignupForm;

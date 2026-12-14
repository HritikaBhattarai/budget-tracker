
// useState stores values entered by the user, and FormEvent provides the TypeScript form event type
import { useState, type FormEvent } from "react";

// Eye and EyeOff icons are used to show and hide the password
import { Eye, EyeOff } from "lucide-react";

// useNavigate is used to redirect the user after successful login
import { useNavigate } from "react-router-dom";

// Import the login function to authenticate the user through Firebase
import { login } from "../../services/authServices";

// Import the reusable Button component
import Button from "../Button";

// Login form component
function LoginForm() {

  // Used to navigate the user to another page
  const navigate = useNavigate();

  // Store the email and password entered by the user
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Control password visibility and store login error messages
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Handle form submission and check login details with Firebase
  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {

    // Prevent the page from reloading when the form is submitted
    event.preventDefault();

    // Clear any previous error message
    setError("");

    try {
      // Send the email and password to Firebase for authentication
      await login({ email, password });

      // Redirect the user to the dashboard after successful login
      navigate("/dashboard");

    } catch (error: unknown) {

      // Display the Firebase error message if login fails
      setError(
        error instanceof Error
          ? error.message
          : "Unable to log in. Please try again."
      );
    }
  };

  return (

    // Run handleLogin when the user submits the form
    <form className="space-y-4" onSubmit={handleLogin}>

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
          className="w-full rounded-xl border border-border px-3 py-3 text-sm outline-none focus:border-primary"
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

            placeholder="Enter your password"
            required
            autoComplete="current-password"
            className="w-full py-3 text-sm outline-none"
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

      {/* Display an error message only when login fails */}
      {error && <p className="text-sm text-error">{error}</p>}

      {/* Reusable button to submit the login form */}
      <Button
        label="Log in"
        variant="primary"
        type="submit"
        className="w-full py-3"
      />

    </form>
  );
}

// export the component so that it can be used in other files that calls the form
export default LoginForm;

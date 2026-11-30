// Renders the login page page.
import AuthLayout from "../components/auth/AuthLayout";
import TextField from "../components/form/TextField";
import PasswordField from "../components/form/PasswordField";
import Button from "../components/form/Button";
import mailIcon from "../assets/icons/mail.svg";
import { useLocation, useNavigate } from "react-router";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import FieldMessage from "../components/form/FieldMessage";
import { NETWORK_ERROR_MESSAGE } from "../constants/shared/api";
import "../styles/login/LoginPage.css";

// Visitor log in screen.
/**
 * Renders the customer login form and supporting authentication layout.
 * @returns {JSX.Element} The login page.
 */
function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault();
    setError("")
    setIsSubmitting(true)
    try {
      const result = await login({ email, password, rememberMe });
      if (!result.ok) {
        setError(result.data?.Message ?? "Invalid email or password.")
        return;
      }
      const destination = result.data?.redirect;
      const allowedDestinations = ["/customer-dashboard", "/employee-dashboard", "/owner-dashboard"];
      if (!allowedDestinations.includes(destination)) {
        setError("Your account role could not be verified. Please contact support.");
        return;
      }

      // Honor booking redirects for customers, but send staff to their role dashboard.
      const redirect = new URLSearchParams(location.search).get("redirect");
      const safeRedirect = redirect?.startsWith("/") && !redirect.startsWith("//");
      navigate(destination === "/customer-dashboard" && safeRedirect ? redirect : destination);
    }
    catch {
      setError(NETWORK_ERROR_MESSAGE)
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <AuthLayout>
      <form className="login-page-form" onSubmit={handleSubmit}>
        <h1 className="login-page-title">Welcome back</h1>
        <p className="login-page-subtitle">Log in to your account.</p>

        <div className="login-page-fields">
          <TextField
            id="login-email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            icon={mailIcon}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <PasswordField
            id="login-password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            labelAction={
              <a href="/forgot-password" className="login-page-link">
                Forgot password?
              </a>
            }
          />
        </div>

        <label className="login-page-remember">
          <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
          Remember me
        </label>
        {error && <div role="alert"><FieldMessage>{error}</FieldMessage></div>}

        <Button type="submit" className="login-page-submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>

        <div className="login-page-divider">
          <span>New here?</span>
        </div>

        <Button variant="outline" href="/create-account">
          Create an account
        </Button>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;

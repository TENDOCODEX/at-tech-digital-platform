
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed. Please try again.");
      }

      // Store authentication details for this browser session.
      sessionStorage.setItem("atTechToken", data.token);
      sessionStorage.setItem("atTechUser", JSON.stringify(data.user));

      const accountType = data.user.accountType;

      switch (accountType) {
        case "assistance_seeker":
          navigate("/assistance-dashboard");
          break;

        case "donor":
          navigate("/donor-dashboard");
          break;

        case "supplier":
          navigate("/supplier-dashboard");
          break;

        case "admin":
          navigate("/admin-dashboard");
          break;

        default:
          setError("Unknown account type. Please contact support.");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-decoration login-mint" />
      <div className="login-decoration login-peach" />
      <div className="login-decoration login-pink" />
      <div className="login-dots" />

      <section className="login-card">
        <div className="login-heading">
          <p className="login-eyebrow">WELCOME BACK</p>
          <h1>Login</h1>
          <p>Welcome back! Please sign in to continue.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="login-email">Email</label>
            <div className="login-input-wrapper">
              <span aria-hidden="true">✉</span>
              <input
                id="login-email"
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="login-password">Password</label>
            <div className="login-input-wrapper">
              <span aria-hidden="true">♙</span>
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <label className="show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
            <span>Show Password</span>
          </label>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
            {!loading && <span>→</span>}
          </button>
        </form>

        <div className="login-links">
          <Link to="/forgot-password" className="forgot-link">
            Forgot Password?
          </Link>

          <p>
            Don't have an account?{" "}
            <Link to="/register">Sign up</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

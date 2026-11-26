
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    nationalId: "",
    profilePicture: null as File | null,
    password: "",
    confirmPassword: "",
    accountType: "",
    agreeToTerms: false,
  });

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value, type } = event.target;

    if (type === "checkbox") {
      const checkbox = event.target as HTMLInputElement;

      setFormData((previous) => ({
        ...previous,
        [name]: checkbox.checked,
      }));
    } else if (type === "file") {
      const fileInput = event.target as HTMLInputElement;

      setFormData((previous) => ({
        ...previous,
        [name]: fileInput.files?.[0] || null,
      }));
    } else {
      setFormData((previous) => ({
        ...previous,
        [name]: value,
      }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    const password = formData.password;

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Za-z]/.test(password)) {
      setError("Password must contain at least one letter.");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must contain at least one number.");
      return;
    }

    if (!/[^A-Za-z0-9\s]/.test(password)) {
      setError("Password must contain at least one symbol, e.g. @, # or !.");
      return;
    }

    if (!formData.accountType) {
      setError("Please select an account type.");
      return;
    }

    if (!formData.agreeToTerms) {
      setError("Please agree to the Terms and Conditions.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim(),
            password: formData.password,
            accountType: formData.accountType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setSuccess("Your account has been created successfully! You can now log in.");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        nationalId: "",
        profilePicture: null,
        password: "",
        confirmPassword: "",
        accountType: "",
        agreeToTerms: false,
      });

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="register-page">
      {/* Background decorations */}
      <div className="register-decoration register-mint" />
      <div className="register-decoration register-peach" />
      <div className="register-decoration register-pink" />
      <div className="register-dots" />

      {/* Registration card */}
      <section className="register-card">
        <div className="register-heading">
          <h1>
            Join <span>Us</span>
          </h1>

          <p>
            Create an account to access assistive technology,
            request assistance or support others.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Names */}
          <div className="register-name-row">
            <div className="register-field">
              <label htmlFor="firstName">First Name</label>
              <div className="register-input-wrapper">
                <span aria-hidden="true">♙</span>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="lastName">Last Name</label>
              <div className="register-input-wrapper">
                <span aria-hidden="true">♙</span>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="register-field">
            <label htmlFor="register-email">Email Address</label>
            <div className="register-input-wrapper">
              <span aria-hidden="true">✉</span>
              <input
                id="register-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="register-field">
            <label htmlFor="register-password">Password</label>
            <div className="register-input-wrapper">
              <span aria-hidden="true">♙</span>
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <p className="register-password-hint">
            (Password must contain: At least 8 characters,At least one letter (A–Z),At least one number (0–9),At least one symbol (@, #, !, $).........)
          </p>

          {/* Confirm password */}
          <div className="register-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="register-input-wrapper">
              <span aria-hidden="true">♙</span>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Account type */}
          <div className="register-field">
            <label htmlFor="accountType">I want to join as</label>
            <div className="register-input-wrapper">
              <span aria-hidden="true">♧</span>
              <select
                id="accountType"
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select account type
                </option>
                <option value="assistance_seeker">
                  Assistance Seeker
                </option>
                <option value="donor">Donor</option>
                <option value="supplier">Supplier</option>
              </select>
            </div>
          </div>

          {/* Terms */}
          <label className="register-terms">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              required
            />

            <span>
              I agree to the{" "}
              <Link to="/terms">Terms and Conditions</Link>
              {" "}and{" "}
              <Link to="/privacy">Privacy Policy</Link>
            </span>
          </label>

          {/* Messages */}
          {error && (
            <p className="register-message" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="register-success-message" role="status">
              <strong>✓ Successfully registered!</strong>
              <br />
              You have successfully created your AT Tech account.
              <br />
              <Link to="/login">Log in here</Link>
            </p>
          )}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            {!loading && <span> →</span>}
          </button>
        </form>

        <div className="register-footer">
          <p>
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

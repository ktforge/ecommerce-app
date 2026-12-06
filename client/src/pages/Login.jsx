import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { apiFetch, API_URL } from "../api.js";
import { useAuth } from "../context/auth.js";
import "./AuthForm.css";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  // github sends people back with ?error=github if they cancel or it fails
  const [searchParams] = useSearchParams();
  const [error, setError] = useState(
    searchParams.get("error") === "github"
      ? "GitHub login didn't go through. Try again."
      : "",
  );
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const location = useLocation();

  // protected pages and Add to cart send people here with the page they wanted
  const from = location.state?.from || "/";
  // only set when a protected page or Add to cart sent them here
  const sentHere = Boolean(location.state?.from);

  // same trick as register: input name matches the key in form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const loggedIn = await apiFetch("/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      // header shows the name right away, no refresh needed
      setUser(loggedIn);
      // replace so the back button doesn't land on the login form again
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <form className="auth__card" onSubmit={handleSubmit}>
        <h1>Log in</h1>

        {error && <p className="auth__error">{error}</p>}
        {!error && sentHere && (
          <p className="auth__info">Please log in to continue.</p>
        )}

        <label>
          Username
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            aria-invalid={Boolean(error)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            aria-invalid={Boolean(error)}
            required
          />
        </label>

        <button
          type="submit"
          className="button auth__submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log in"}
        </button>

        <div className="auth__divider">or</div>

        {/* a real page change, not fetch, since github sends the browser back with redirects */}
        <a href={`${API_URL}/auth/github`} className="button auth__github">
          Continue with GitHub
        </a>

        <p className="auth__switch">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;

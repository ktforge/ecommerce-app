import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../api.js";
import { useAuth } from "../context/auth.js";
import "./AuthForm.css";

function Register() {
  // one object for all three fields instead of three useStates
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  // each input's name matches a key in form, so one handler covers all of them
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    // stops the browser from reloading the page on submit
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const newUser = await apiFetch("/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      // header shows the name right away, no refresh needed
      setUser(newUser);
      // the server already logged them in, so send them shopping
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <form className="auth__card" onSubmit={handleSubmit}>
        <h1>Create an account</h1>

        {error && <p className="auth__error">{error}</p>}

        <label>
          Username
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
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
            autoComplete="new-password"
            minLength={8}
            required
          />
          <span className="auth__hint">At least 8 characters</span>
        </label>

        {/* disabled while waiting so a double click can't send it twice */}
        <button
          type="submit"
          className="button auth__submit"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

        <p className="auth__switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;

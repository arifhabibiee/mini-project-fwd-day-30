import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { loginDestination } from "../utils/auth.js";

function Login() {
  const { session, login } = useAuth();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (session) {
    return (
      <Navigate
        to={loginDestination(session.role, location.state?.from)}
        replace
      />
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (busy) return;

    setError("");

    if (!username.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }

    setBusy(true);

    try {
      await login(username.trim(), password);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="mb-2.5 text-4xl leading-tight font-bold max-[680px]:text-3xl">
        Welcome back
      </h1>

      <p className="text-muted">Log in to your Nexxa account.</p>

      {location.state?.registered && (
        <p
          role="status"
          className="mt-4 rounded border border-accent bg-accent/20 p-3 text-sm text-brand"
        >
          Registration request received. New accounts are not saved permanently.
          Sign in with an existing account.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <label
          htmlFor="username"
          className="mt-4.5 mb-1.5 block text-sm font-bold"
        >
          Username
        </label>

        <input
          id="username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Enter username"
          disabled={busy}
          required
          className="min-h-11.5 w-full rounded border border-line bg-white px-3 py-2.5 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
        />

        <label
          htmlFor="password"
          className="mt-4.5 mb-1.5 block text-sm font-bold"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            disabled={busy}
            required
            className="min-h-11.5 w-full rounded border border-line bg-white py-2.5 pr-18 pl-3 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />

          <button
            type="button"
            aria-pressed={showPassword}
            onClick={() => setShowPassword((previous) => !previous)}
            className="absolute inset-y-0 right-0 cursor-pointer px-3 text-sm font-semibold text-brand"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-6 mb-3 min-h-11 w-full cursor-pointer rounded bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="mb-2.5 text-sm text-muted">
        New to Nexxa?{" "}
        <Link to="/register" className="font-bold text-brand hover:underline">
          Create an account
        </Link>
        .
      </p>

      <Link
        to="/"
        className="inline-block text-sm font-bold text-brand hover:underline"
      >
        Back to catalog
      </Link>
    </AuthLayout>
  );
}

export default Login;

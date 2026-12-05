import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { registerUser } from "../services/api.js";
import { validateRegistration, loginDestination } from "../utils/auth.js";

const initialFields = {
  firstname: "",
  lastname: "",
  username: "",
  email: "",
  password: "",
  confirm: "",
};

function Register() {
  const { session } = useAuth();
  const navigate = useNavigate();

  const [fields, setFields] = useState(initialFields);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (session) {
    return <Navigate to={loginDestination(session.role)} replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFields((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (busy) return;

    const message = validateRegistration(fields);

    setError(message);

    if (message) return;

    setBusy(true);

    try {
      await registerUser({
        email: fields.email.trim(),
        username: fields.username.trim(),
        password: fields.password,
        name: {
          firstname: fields.firstname.trim(),
          lastname: fields.lastname.trim(),
        },
      });

      setFields(initialFields);

      navigate("/login", {
        replace: true,
        state: { registered: true },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function renderField(name, label, type, autoComplete) {
    return (
      <div className="min-w-0">
        <label htmlFor={name} className="mt-4.5 mb-1.5 block text-sm font-bold">
          {label}
        </label>

        <input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          value={fields[name]}
          onChange={handleChange}
          disabled={busy}
          required
          className="min-h-11.5 w-full rounded border border-line bg-white px-3 py-2.5 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
        />
      </div>
    );
  }

  return (
    <AuthLayout register>
      <h1 className="mb-2.5 text-4xl leading-tight font-bold max-[680px]:text-3xl">
        Create account
      </h1>

      <p className="text-muted">Join Nexxa to explore the catalog.</p>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        Use fictional details and a password you do not use elsewhere.
        Registration is not saved permanently.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-2 gap-3 max-[380px]:grid-cols-1 max-[380px]:gap-0">
          {renderField("firstname", "First name", "text", "given-name")}

          {renderField("lastname", "Last name", "text", "family-name")}
        </div>

        {renderField("username", "Username", "text", "username")}

        {renderField("email", "Email address", "email", "email")}

        {renderField(
          "password",
          "Password (8+ characters)",
          "password",
          "new-password",
        )}

        {renderField("confirm", "Confirm password", "password", "new-password")}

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
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mb-2.5 text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-brand hover:underline">
          Log in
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

export default Register;

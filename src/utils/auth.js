// Assign roles to sample accounts
export function accountRole(username) {
  return username === "mor_2314" ? "seller" : "buyer";
}

// Read the token expiration time
export function tokenExpiry(token) {
  if (typeof token !== "string" || !token.trim()) {
    return NaN;
  }

  const parts = token.split(".");

  if (parts.length !== 3 || parts.some((part) => !part)) {
    return NaN;
  }

  try {
    const encodedPayload = parts[1].replace(/-/g, "+").replace(/_/g, "/");

    const payload = JSON.parse(atob(encodedPayload));

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NaN;
    }

    if (payload.exp === undefined) {
      return Infinity;
    }

    return Number.isFinite(payload.exp) ? payload.exp * 1000 : NaN;
  } catch {
    return NaN;
  }
}

// Check token validity and expiration on the client
export function usableToken(token) {
  return tokenExpiry(token) > Date.now();
}

// Check the current session
export function sessionAllowed(session, role) {
  return (
    usableToken(session?.token) &&
    typeof session.username === "string" &&
    session.username.trim().length > 0 &&
    session.role === accountRole(session.username) &&
    (!role || session.role === role)
  );
}

// Validate registration fields
export function validateRegistration(fields) {
  if (!fields.firstname.trim() || !fields.lastname.trim()) {
    return "Enter your first and last name.";
  }

  if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(fields.username.trim())) {
    return "Username must be 3–30 letters, numbers, dots, dashes or underscores.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    return "Enter a valid email address.";
  }

  if (fields.password.length < 8) {
    return "Use at least 8 characters for the password.";
  }

  if (fields.password !== fields.confirm) {
    return "Passwords do not match.";
  }

  return "";
}

// Resolve the destination after login
export function loginDestination(role, from) {
  if (role !== "seller") {
    return "/";
  }

  const allowedRoute =
    typeof from === "string" &&
    /^\/(users(?:\/\d+)?|manage-products)$/.test(from);

  return allowedRoute ? from : "/manage-products";
}

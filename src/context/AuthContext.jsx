import { createContext, useContext, useEffect, useState } from "react";

import { loginUser } from "../services/api.js";
import { accountRole, sessionAllowed, usableToken } from "../utils/auth.js";

const AuthContext = createContext(null);
const SESSION_KEY = "nexxa-session";

// Restore the current session
function readSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY));

    return sessionAllowed(session) ? session : null;
  } catch {
    return null;
  }
}

// Remove stored session data
function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage may be unavailable.
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  // Check session expiration
  useEffect(() => {
    if (!session) {
      clearSession();
      return;
    }

    function checkExpiry() {
      if (!sessionAllowed(session)) {
        clearSession();
        setSession(null);
      }
    }

    const timer = setInterval(checkExpiry, 1000);

    window.addEventListener("focus", checkExpiry);

    checkExpiry();

    return () => {
      clearInterval(timer);

      window.removeEventListener("focus", checkExpiry);
    };
  }, [session]);

  async function login(username, password) {
    const token = await loginUser({
      username,
      password,
    });

    if (!usableToken(token)) {
      throw new Error("The API returned an invalid or expired token.");
    }

    const nextSession = {
      token,
      username,
      role: accountRole(username),
    };

    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } catch {
      // Keep the session in memory if storage is unavailable.
    }

    setSession(nextSession);
  }

  function logout() {
    clearSession();
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{
        session: sessionAllowed(session) ? session : null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}

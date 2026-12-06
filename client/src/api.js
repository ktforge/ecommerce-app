// dev talks to express on port 3000, the live site uses the same address as the page
export const API_URL = import.meta.env.VITE_API_URL || "/api";

// wraps fetch so every call sends the session cookie and handles json
export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  // some responses might not have a json body, so don't crash on those
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // a 401 anywhere but the login form means the session ran out
    if (res.status === 401 && path !== "/login") {
      window.dispatchEvent(new Event("unauthorized"));
    }
    // the api sends { error: "..." }, so show that message
    throw new Error(data?.error || "Something went wrong");
  }
  return data;
}

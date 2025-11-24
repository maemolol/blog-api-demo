const API = "http://localhost:3000";

export async function fetchJSON(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

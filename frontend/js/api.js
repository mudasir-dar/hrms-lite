const API = "http://127.0.0.1:8000";

async function request(url, method, data) {
  const res = await fetch(API + url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : null
  });

  if (!res.ok) {
    const err = await res.json();
    throw err.detail;
  }
  return res.json();
}

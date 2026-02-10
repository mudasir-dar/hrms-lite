const API = "https://hrms-lite-q9n6.onrender.com";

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

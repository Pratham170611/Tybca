export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export async function apiGet(path) {
  const r = await fetch(`${API_BASE}/api${path}`);
  if (!r.ok) throw new Error('Request failed');
  return r.json();
}

export async function apiPost(path, body) {
  const r = await fetch(`${API_BASE}/api${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error('Request failed');
  return r.json();
}



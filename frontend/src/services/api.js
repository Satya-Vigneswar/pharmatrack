// src/services/api.js
// const API_BASE = 'http://127.0.0.1:8000';
// const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

export const refreshAccessToken = async () => {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) return null;

  const res = await fetch(`${API_BASE}/RegisterAdmin/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (res.ok) {
    const data = await res.json();
    localStorage.setItem("access", data.access);
    return data.access;
  } else {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    return null;
  }
};

export const fetchWithAuth = async (url, options = {}) => {
  let token = localStorage.getItem("access");

  options.headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
  };

  let res = await fetch(url, options);

  if (res.status === 401) {
    // Token expired, try to refresh
    token = await refreshAccessToken();
    if (!token) return null; // refresh failed

    // Retry original request
    options.headers.Authorization = `Bearer ${token}`;
    res = await fetch(url, options);
  }

  return res;
};

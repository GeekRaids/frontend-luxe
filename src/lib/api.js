const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'||"https://fullstack-luxe-backend.onrender.com";

export async function fetchCelebrities(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/celebrities?${query}`);
  if (!res.ok) throw new Error('Failed to fetch celebrities');
  return res.json();
}

export async function fetchCelebrityById(id) {
  const res = await fetch(`${API_URL}/celebrities/${id}`);
  if (!res.ok) throw new Error('Failed to fetch celebrity');
  return res.json();
}

export async function login(credentials) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Login failed');
  }
  return res.json();
}

export async function signup(userData) {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Signup failed');
  }
  return res.json();
}

export async function bookBand(bookingData) {
  const res = await fetch(`${API_URL}/bookings/band`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Band booking failed');
  }
  return res.json();
}

export async function bookMember(bookingData) {
  const res = await fetch(`${API_URL}/bookings/member`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Member booking failed');
  }
  return res.json();
}

export async function fetchUserBookings(userId) {
  const res = await fetch(`${API_URL}/bookings/user?userId=${userId}`);
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
}

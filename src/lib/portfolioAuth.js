// src/lib/portfolioAuth.js
// Shared helper: reads JWT from Authorization header and verifies it
// by calling the existing backend /auth/verify-token endpoint.

import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

/**
 * Reads the Bearer token from the incoming Next.js request headers,
 * verifies it with the backend, and returns the user payload or null.
 */
export async function getAuthUserFromRequest(request) {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;

  const token = authHeader.slice(7);
  try {
    const { data } = await axios.get(`${API_BASE}/auth/verify-token`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!data.valid) return null;

    return {
      id:    data.user.id,
      email: data.user.email,
      role:  data.user.role,
    };
  } catch {
    return null;
  }
}

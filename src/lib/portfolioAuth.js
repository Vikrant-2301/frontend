// src/lib/portfolioAuth.js
// Shared helper: reads JWT from Authorization header and verifies it
// by calling the existing backend /auth/verify-token endpoint,
// plus RBAC and escaping/timing-safe helpers.

import { NextResponse } from 'next/server';
import axios from 'axios';
import crypto from 'crypto';

const isDevelopment = process.env.NODE_ENV === 'development';
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  (isDevelopment
    ? 'http://localhost:8000/api/v1'
    : 'https://backend-09d7.onrender.com/api/v1');

/**
 * Reads the Bearer token from the incoming Next.js request headers,
 * verifies it with the backend, and returns the user payload or null.
 */
export async function getAuthUserFromRequest(request) {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;

  const token = authHeader.slice(7).trim();
  if (!token || token === 'undefined' || token === 'null') return null;

  try {
    const { data } = await axios.get(`${API_BASE}/auth/verify-token`, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 8000,
    });

    if (!data?.valid || !data?.user) return null;

    return {
      id:    data.user.id,
      email: data.user.email,
      role:  data.user.role,
    };
  } catch {
    return null;
  }
}

/**
 * Requires a valid authenticated user. Returns { user } or { error: NextResponse }.
 */
export async function requireAuth(request) {
  const user = await getAuthUserFromRequest(request);
  if (!user) {
    return {
      user: null,
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }
  return { user, error: null };
}

/**
 * Requires an authenticated user with role === 'admin'. Returns { user } or { error: NextResponse }.
 */
export async function requireAdmin(request) {
  const { user, error } = await requireAuth(request);
  if (error) return { user: null, error };
  if (String(user.role || '').toLowerCase() !== 'admin') {
    return {
      user: null,
      error: NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 }),
    };
  }
  return { user, error: null };
}

/**
 * Escapes HTML special characters for safe interpolation in HTML emails.
 */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Escapes XML special characters for safe interpolation in SVG templates.
 */
export function escapeXml(str) {
  return escapeHtml(str);
}

/**
 * Constant-time string comparison for secrets and HMAC signatures.
 */
export function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

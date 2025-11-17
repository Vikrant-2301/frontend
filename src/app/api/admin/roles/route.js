import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { userId, newRole, adminPassword } = await req.json();

    // 1. Validate input
    if (!userId || !newRole || !adminPassword) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 2. Check admin action password
    if (adminPassword !== process.env.ADMIN_ACTION_PASSWORD) {
      return NextResponse.json({ error: "Invalid admin password" }, { status: 401 });
    }

    // 3. Prepare the request to your backend
    const auth = req.headers.get("authorization") || ""; // Pass the admin's auth token
    const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
    const headers = { "Content-Type": "application/json", Authorization: auth };
    
    // 4. This is the new, correct endpoint URL
    const backendUrl = `${base}/auth/users/${userId}/role`;
    
    // 5. The backend controller expects a body like: { "role": "newRole" }
    const backendBody = JSON.stringify({ role: newRole });

    // 6. Make the single, correct API call
    const res = await fetch(backendUrl, {
      method: "PUT",
      headers: headers,
      body: backendBody,
    });

    // 7. Handle the response
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ error: "Failed to update role on backend." }));
      return NextResponse.json({ error: errorData.error || "Backend error" }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({ ok: true, data }, { status: 200 });

  } catch (e) {
    console.error("Error in /api/admin/roles:", e);
    return NextResponse.json({ error: e.message || "Server error" }, { status: 500 });
  }
}
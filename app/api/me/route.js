import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req) {
  try {
    // ✅ get cookie from request
    const token = req.cookies.get("auth")?.value;

    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // ✅ verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ return clean user payload
    return NextResponse.json({
      id: decoded.id,
      username: decoded.Username,
      role: decoded.role,
      diocese: decoded.diocese,
    });
  } catch (err) {
    console.error("Error in /api/me:", err);
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
  }
}

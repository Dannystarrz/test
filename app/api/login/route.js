import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    const { Username, password } = await req.json();
    const pool = await getDb();

    // Query user from SQL Server
    const result = await pool
      .request()
      .input("Username", Username)
      .query("SELECT * FROM Users WHERE Username = @Username");

    const user = result.recordset[0];

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Check hashed password
    const isValid = await bcrypt.compare(password, user.PHash);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    if (!process.env.JWT_SECRET) {
      console.error("❌ JWT_SECRET is missing!");
      return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
    }
    // Create JWT
    const token = jwt.sign(
      { 
        id: user.id, 
        Username: user.Username,  
        role: user.Role, 
        diocese: user.Diocese 
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );


    // ✅ Build response and set cookie properly
    const res = NextResponse.json({
      message: "Login successful",
      Username: user.Username,
      role: user.Role,
      diocese: user.Diocese,
    });

    res.cookies.set("auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res;

  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}


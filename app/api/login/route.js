import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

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

    // Create JWT
    const token = jwt.sign(
      { id: user.id, Username: user.Username },
      "faa1ba596307b472f78d16cb2c8a0e11d79b369bcccf5c67fa1702f4fff24c2423b5d96fb4b2dc52946e66df6a0b31c58cf151610bec1fe55c458b6e063383fa",
      { expiresIn: "1h" }
    );

//     console.log("Token:", token);
// console.log("JWT_SECRET in middleware:", process.env.JWT_SECRET);
console.log("JWT_SECRET in API:", process.env.JWT_SECRET);



 
     const cookieStore = await cookies();
    cookieStore.set("auth", token, {
      httpOnly: true,
      // secure: process.env.NODE_ENV === "production",
      secure: process.env.NODE_ENV === "production" ? true : false,
      sameSite: "lax",
      path: "/", 
    });

    return NextResponse.json({ message: "Login successful", Username: user.Username });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

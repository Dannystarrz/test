import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    const { Username, Email, PhoneNumber, password, Role } = await req.json();

 
    if (!Username || !password || !Email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    const db = await getDb();
    await db
      .request()
      .input("Username", Username)
      .input("PHash", hashedPassword) 
      .input("PhoneNumber", PhoneNumber || null)
      .input("Email", Email)
      .input("Role", Role || "User")
      .query(`
        INSERT INTO Users (Username, Email, PhoneNumber, PHash, Role)
        VALUES (@Username, @Email, @PhoneNumber, @PHash, @Role)
      `);

    return NextResponse.json({ message: "User registered" }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}



import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDb();
    const result = await pool.request().query("SELECT * FROM Users");
    return NextResponse.json(result.recordset);
  } catch (err) {
    console.error("GET Users error:", err);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { Username, Email, Role, ProfilePicture, PhoneNumber, PHash } = await req.json();
    const pool = await getDb();

    await pool
      .request()
      .input("Username", Username)
      .input("Email", Email)
      .input("Role", Role)
      .input("ProfilePicture", ProfilePicture)
      .input("PhoneNumber", PhoneNumber)
      .input("PHash", PHash)
      .query(
        "INSERT INTO Users (Username, Email, Role, ProfilePicture, PhoneNumber, PHash) VALUES (@Username, @Email, @Role, @ProfilePicture, @PhoneNumber, @PHash)"
      );

    return NextResponse.json({ message: "User created" }, { status: 201 });
  } catch (err) {
    console.error("POST User error:", err);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { Id, Username, Email, Role, ProfilePicture, PhoneNumber, PHash } = await req.json();
    const pool = await getDb();

    const result = await pool
      .request()
      .input("Id", Id)
      .input("Username", Username)
      .input("Email", Email)
      .input("Role", Role)
      .input("ProfilePicture", ProfilePicture)
      .input("PhoneNumber", PhoneNumber)
      .input("PHash", PHash)
      .query(
        "UPDATE Users SET Username=@Username, Email=@Email, Role=@Role, ProfilePicture=@ProfilePicture, PhoneNumber=@PhoneNumber, PHash=@PHash WHERE Id=@Id"
      );

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "User updated" });
  } catch (err) {
    console.error("PUT User error:", err);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { Id } = await req.json();
    const pool = await getDb();

    const result = await pool.request().input("Id", Id).query("DELETE FROM Users WHERE Id=@Id");

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "User deleted" });
  } catch (err) {
    console.error("DELETE User error:", err);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}

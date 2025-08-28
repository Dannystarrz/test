import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDb();
    const result = await pool.request().query("SELECT * FROM Roles");
    return NextResponse.json(result.recordset);
  } catch (err) {
    console.error("GET Roles error:", err);
    return NextResponse.json({ error: "Failed to fetch roles" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { Role, RoleCode } = await req.json();
    const pool = await getDb();

    await pool
      .request()
      .input("Role", Role)
      .input("RoleCode", RoleCode)
      .query(
        "INSERT INTO Roles (Role, RoleCode) VALUES (@Role, @RoleCode)"
      );

    return NextResponse.json({ message: "Role created" }, { status: 201 });
  } catch (err) {
    console.error("POST Role error:", err);
    return NextResponse.json({ error: "Failed to create role" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { Id, Role, RoleCode } = await req.json();
    const pool = await getDb();

    const result = await pool
      .request()
      .input("Id", Id)
      .input("Role", Role)
      .input("RoleCode", RoleCode)
      .query(
        "UPDATE Roles SET Role=@Role, RoleCode=@RoleCode WHERE Id=@Id"
      );

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Role not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Role updated" });
  } catch (err) {
    console.error("PUT Role error:", err);
    return NextResponse.json({ error: "Failed to update role" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { Id } = await req.json();
    const pool = await getDb();

    const result = await pool.request().input("Id", Id).query("DELETE FROM Roles WHERE Id=@Id");

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Role not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Role deleted" });
  } catch (err) {
    console.error("DELETE Role error:", err);
    return NextResponse.json({ error: "Failed to delete role" }, { status: 500 });
  }
}

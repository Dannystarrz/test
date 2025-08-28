import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDb();
    const result = await pool.request().query("SELECT * FROM Chaplains");
    return NextResponse.json(result.recordset);
  } catch (err) {
    console.error("GET Chaplains error:", err);
    return NextResponse.json({ error: "Failed to fetch chaplains" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { Chaplain, PhoneNumber, Email } = await req.json();
    const pool = await getDb();

    await pool
      .request()
      .input("Chaplain", Chaplain)
      .input("PhoneNumber", PhoneNumber)
      .input("Email", Email)
      .query(
        "INSERT INTO Chaplains (Chaplain, PhoneNumber, Email) VALUES (@Chaplain, @PhoneNumber, @Email)"
      );

    return NextResponse.json({ message: "Chaplain created" }, { status: 201 });
  } catch (err) {
    console.error("POST Chaplain error:", err);
    return NextResponse.json({ error: "Failed to create chaplain" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { Id, Chaplain, PhoneNumber, Email } = await req.json();
    const pool = await getDb();

    const result = await pool
      .request()
      .input("Id", Id)
      .input("Chaplain", Chaplain)
      .input("PhoneNumber", PhoneNumber)
      .input("Email", Email)
      .query(
        "UPDATE Chaplains SET Chaplain=@Chaplain, PhoneNumber=@PhoneNumber, Email=@Email WHERE Id=@Id"
      );

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Chaplain not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Chaplain updated" });
  } catch (err) {
    console.error("PUT Chaplain error:", err);
    return NextResponse.json({ error: "Failed to update chaplain" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { Id } = await req.json();
    const pool = await getDb();

    const result = await pool.request().input("Id", Id).query("DELETE FROM Chaplains WHERE Id=@Id");

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Chaplain not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Chaplain deleted" });
  } catch (err) {
    console.error("DELETE Chaplain error:", err);
    return NextResponse.json({ error: "Failed to delete chaplain" }, { status: 500 });
  }
}

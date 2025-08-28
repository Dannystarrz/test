import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDb();
    const result = await pool.request().query("SELECT * FROM Coordinators");
    return NextResponse.json(result.recordset);
  } catch (err) {
    console.error("GET Coordinators error:", err);
    return NextResponse.json({ error: "Failed to fetch coordinators" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { Coordinator, PhoneNumber, Email } = await req.json();
    const pool = await getDb();

    await pool
      .request()
      .input("Coordinator", Coordinator)
      .input("PhoneNumber", PhoneNumber)
      .input("Email", Email)
      .query(
        "INSERT INTO Coordinators (Coordinator, PhoneNumber, Email) VALUES (@Coordinator, @PhoneNumber, @Email)"
      );

    return NextResponse.json({ message: "Coordinator created" }, { status: 201 });
  } catch (err) {
    console.error("POST Coordinator error:", err);
    return NextResponse.json({ error: "Failed to create coordinator" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { Id, Coordinator, PhoneNumber, Email } = await req.json();
    const pool = await getDb();

    const result = await pool
      .request()
      .input("Id", Id)
      .input("Coordinator", Coordinator)
      .input("PhoneNumber", PhoneNumber)
      .input("Email", Email)
      .query(
        "UPDATE Coordinators SET Coordinator=@Coordinator, PhoneNumber=@PhoneNumber, Email=@Email WHERE Id=@Id"
      );

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Coordinator not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Coordinator updated" });
  } catch (err) {
    console.error("PUT Coordinator error:", err);
    return NextResponse.json({ error: "Failed to update coordinator" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { Id } = await req.json();
    const pool = await getDb();

    const result = await pool.request().input("Id", Id).query("DELETE FROM Coordinators WHERE Id=@Id");

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Coordinator not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Coordinator deleted" });
  } catch (err) {
    console.error("DELETE Coordinator error:", err);
    return NextResponse.json({ error: "Failed to delete coordinator" }, { status: 500 });
  }
}

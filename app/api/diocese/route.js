import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDb();
    const result = await pool.request().query("SELECT * FROM Diocese");
    return NextResponse.json(result.recordset);
  } catch (err) {
    console.error("GET Diocese error:", err);
    return NextResponse.json({ error: "Failed to fetch diocese" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { Diocese, DioceseCode, State } = await req.json();
    const pool = await getDb();

    await pool
      .request()
      .input("Diocese", Diocese)
      .input("DioceseCode", DioceseCode)
      .input("State", State)
      .query(
        "INSERT INTO Diocese (Diocese, DioceseCode, State) VALUES (@Diocese, @DioceseCode, @State)"
      );

    return NextResponse.json({ message: "Diocese created" }, { status: 201 });
  } catch (err) {
    console.error("POST Diocese error:", err);
    return NextResponse.json({ error: "Failed to create diocese" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { Id, Diocese, DioceseCode, State } = await req.json();
    const pool = await getDb();

    const result = await pool
      .request()
      .input("Id", Id)
      .input("Diocese", Diocese)
      .input("DioceseCode", DioceseCode)
      .input("State", State)
      .query(
        "UPDATE Diocese SET Diocese=@Diocese, DioceseCode=@DioceseCode, State=@State WHERE Id=@Id"
      );

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Diocese not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Diocese updated" });
  } catch (err) {
    console.error("PUT Diocese error:", err);
    return NextResponse.json({ error: "Failed to update diocese" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { Id } = await req.json();
    const pool = await getDb();

    const result = await pool.request().input("Id", Id).query("DELETE FROM Diocese WHERE Id=@Id");

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Diocese not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Diocese deleted" });
  } catch (err) {
    console.error("DELETE Diocese error:", err);
    return NextResponse.json({ error: "Failed to delete diocese" }, { status: 500 });
  }
}

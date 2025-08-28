import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDb();
    const result = await pool.request().query("SELECT * FROM Province");
    return NextResponse.json(result.recordset);
  } catch (err) {
    console.error("GET Province error:", err);
    return NextResponse.json({ error: "Failed to fetch province" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { ProvinceCode, Branch } = await req.json();
    const pool = await getDb();

    await pool
      .request()
      .input("ProvinceCode", ProvinceCode)
      .input("Branch", Branch)
      .query(
        "INSERT INTO Province (ProvinceCode, Branch) VALUES (@ProvinceCode, @Branch)"
      );

    return NextResponse.json({ message: "Province created" }, { status: 201 });
  } catch (err) {
    console.error("POST Province error:", err);
    return NextResponse.json({ error: "Failed to create Province" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { Id, ProvinceCode, Branch } = await req.json();
    const pool = await getDb();

    const result = await pool
      .request()
      .input("Id", Id)
      .input("ProvinceCode", ProvinceCode)
      .input("Branch", Branch)
      .query(
        "UPDATE Province SET ProvinceCode=@ProvinceCode, Branch=@Branch WHERE Id=@Id"
      );

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Province not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Province updated" });
  } catch (err) {
    console.error("PUT Province error:", err);
    return NextResponse.json({ error: "Failed to update province" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { Id } = await req.json();
    const pool = await getDb();

    const result = await pool.request().input("Id", Id).query("DELETE FROM Province WHERE Id=@Id");

    if (result.rowsAffected[0] === 0) {
      return NextResponse.json({ error: "Province not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Province deleted" });
  } catch (err) {
    console.error("DELETE Province error:", err);
    return NextResponse.json({ error: "Failed to delete province" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";


export async function GET(req, { params }) {
  try {
    const { id } = params;
    const connection = await getDb();
    const [rows] = await connection.query("SELECT * FROM Participants WHERE id = ?", [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching participant:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}


export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();

    const { name, title, surname, age, address, province, diocese, parish, designation } = body;

    const connection = await getDb();
    await connection.query(
      `UPDATE Participants 
       SET Name=?, Title=?, Surname=?, Age=?, Address=?, Province=?, Diocese=?, Parish=?, Designation=? 
       WHERE id=?`,
      [name, title, surname, age, address, province, diocese, parish, designation, id]
    );

    return NextResponse.json({ success: true, message: "Participant updated successfully" });
  } catch (error) {
    console.error("Error updating participant:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}


export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    const connection = await getDb();
    await connection.query("DELETE FROM Participants WHERE id = ?", [id]);

    return NextResponse.json({ success: true, message: "Participant deleted successfully" });
  } catch (error) {
    console.error("Error deleting participant:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

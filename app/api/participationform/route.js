
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import fs from "fs/promises";
import path from "path";

export const config = { api: { bodyParser: false } };


export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("passportPhoto");
    const title = formData.get("title");
    const name = formData.get("name");
    const surname = formData.get("surname");
    const age = formData.get("age");
    const address = formData.get("address");
    const province = formData.get("province");
    const diocese = formData.get("diocese");
    const parish = formData.get("parish");
    const designation = formData.get("designation");
    console.log("Received file:", file);

    if (!file) {
      throw new Error("PassportPhoto is required but missing");
    }

    // ✅ Convert file to Buffer (try arrayBuffer first, fallback to stream)
    let bytes;
    if (typeof file.arrayBuffer === "function") {
      bytes = Buffer.from(await file.arrayBuffer());
    } else {
      // fallback: read stream into Buffer
      const chunks = [];
      const reader = file.stream().getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
      }
      bytes = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const fileName = `${Date.now()}-${file.name}`;
    const filePath = `/uploads/${fileName}`;
    await fs.writeFile(path.join(uploadDir, fileName), bytes);

    // insert into DB (unchanged)
    const db = await getDb();
    await db.request()
    .input("Title", title)
    .input("Name", name)
    .input("Surname", surname)
    .input("Age", age)
    .input("Address", address)
    .input("Province", province)
    .input("Diocese", diocese)
    .input("Parish", parish)
    .input("Designation", designation)
    .input("PassportPhoto", filePath)
      .query(`
        INSERT INTO Participants 
        (Title, Name, Surname, Age, Address, Province, Diocese, Parish, Designation, PassportPhoto) 
        VALUES (@Title, @Name, @Surname, @Age, @Address, @Province, @Diocese, @Parish, @Designation, @PassportPhoto)
      `);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error in POST /participationform:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}





// export async function GET() {
//   try {
//     const connection = await getDb();

//     const result = await connection.request().query("SELECT * FROM Participants");
//     const rows = result.recordset;

//     // Map each participant to include the Cloudinary URL for passport photo
//     const participants = rows.map((participant) => ({
//       id: participant.id,
//       name: participant.Name,
//       title: participant.Title,
//       surname: participant.Surname,
//       age: participant.Age,
//       address: participant.Address,
//       province: participant.Province,
//       diocese: participant.Diocese,
//       parish: participant.Parish,
//       designation: participant.Designation,
//       passportPhoto: participant.PassportPhoto, // already contains Cloudinary URL
//     }));

//     return NextResponse.json({ success: true, data: participants });
//   } catch (error) {
//     console.error("Error fetching participants:", error);
//     return NextResponse.json(
//       { success: false, error: error.message },
//       { status: 500 }
//     );
//   }
// }


export async function GET(req) {
  console.log("Headers x-user:", req.headers.get("x-user"));

  try {
    // ✅ Get user from headers
    const userHeader = req.headers.get("x-user");
    if (!userHeader) {
      return NextResponse.json({ error: "Missing user info" }, { status: 400 });
    }

    const user = JSON.parse(userHeader);

    const pool = await getDb();
    const result = await pool
      .request()
      .query("SELECT * FROM Participants"); // adjust table name

    let participants = result.recordset;

    // ✅ Filter by role/diocese on backend too
    if (user.role !== "Admin") {
      participants = participants.filter(
        (p) => p.Diocese === user.diocese);
    }

    return NextResponse.json(participants);
  } catch (err) {
    console.error("Error in GET /participationform:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


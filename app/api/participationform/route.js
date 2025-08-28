
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const config = { api: { bodyParser: false } };

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

export async function POST(req) {
  try {
    const body = await req.json();  

    const db = await getDb();
    await db.request()
      .input("Title", body.title)
      .input("Name", body.name)
      .input("Surname", body.surname)
      .input("Age", body.age)
      .input("Address", body.address)
      .input("Province", body.province)
      .input("Diocese", body.diocese)
      .input("Parish", body.parish)
      .input("Designation", body.designation)
      .input("PassportPhoto", body.passportPhoto)
      .query("INSERT INTO Participants (Title, Name, Surname, Age, Address, Province, Diocese, Parish, Designation, PassportPhoto) VALUES (@Title, @Name, @Surname, @Age, @Address, @Province, @Diocese, @Parish, @Designation, @PassportPhoto)");

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}




export async function GET() {
  try {
    const connection = await getDb();

    const result = await connection.request().query("SELECT * FROM Participants");
    const rows = result.recordset;

    // Map each participant to include the Cloudinary URL for passport photo
    const participants = rows.map((participant) => ({
      id: participant.id,
      name: participant.Name,
      title: participant.Title,
      surname: participant.Surname,
      age: participant.Age,
      address: participant.Address,
      province: participant.Province,
      diocese: participant.Diocese,
      parish: participant.Parish,
      designation: participant.Designation,
      passportPhoto: participant.PassportPhoto, // already contains Cloudinary URL
    }));

    return NextResponse.json({ success: true, data: participants });
  } catch (error) {
    console.error("Error fetching participants:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
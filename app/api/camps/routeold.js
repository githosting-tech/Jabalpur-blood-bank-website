
import { NextResponse } from "next/server";
import pool from "@/lib/db";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

const statuses = ["Upcoming", "Ongoing", "Completed", "Cancelled"];

async function uploadImage(file) {
  if (!file || typeof file === "string" || file.size === 0) {
    return null;
  }

  const extensions = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  };

  if (!extensions[file.type]) {
    throw new Error("Only JPG, PNG and WEBP images are allowed.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must be below 5 MB.");
  }

  const directory = path.join(
    process.cwd(), "public", "uploads", "camps"
  );

  await fs.mkdir(directory, { recursive: true });

  const filename = `${randomUUID()}${extensions[file.type]}`;

  await fs.writeFile(
    path.join(directory, filename),
    Buffer.from(await file.arrayBuffer())
  );

  return `/uploads/camps/${filename}`;
}

// GET: Camp list
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await pool.execute(
        "SELECT * FROM donation_camps WHERE id = ?",
        [id]
      );

      if (!rows.length) {
        return NextResponse.json(
          { success: false, message: "Camp not found." },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: rows[0] });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM donation_camps ORDER BY camp_date DESC"
    );

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("CAMPS GET ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch camps." },
      { status: 500 }
    );
  }
}

// POST: Add camp
export async function POST(request) {
  try {
    const formData = await request.formData();

    const campName = formData.get("campName")?.toString().trim();
    const organizer = formData.get("organizer")?.toString().trim();
    const campDate = formData.get("campDate")?.toString();
    const startTime = formData.get("startTime")?.toString();
    const endTime = formData.get("endTime")?.toString();
    const venue = formData.get("venue")?.toString().trim();
    const city = formData.get("city")?.toString().trim();
    const contactPerson = formData.get("contactPerson")?.toString().trim();
    const contactNumber = formData.get("contactNumber")?.toString().trim();
    const expectedDonors = Number(formData.get("expectedDonors"));
    const description = formData.get("description")?.toString().trim() || null;
    const status = formData.get("status")?.toString() || "Upcoming";

    if (
      !campName || !organizer || !campDate || !startTime ||
      !endTime || !venue || !city || !contactPerson ||
      !contactNumber || !formData.get("expectedDonors")
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill all required fields." },
        { status: 400 }
      );
    }

    if (
      !/^[6-9]\d{9}$/.test(contactNumber) ||
      !Number.isInteger(expectedDonors) ||
      expectedDonors < 1 ||
      !statuses.includes(status)
    ) {
      return NextResponse.json(
        { success: false, message: "Please check camp details." },
        { status: 400 }
      );
    }

    if (endTime <= startTime) {
      return NextResponse.json(
        { success: false, message: "End time must be after start time." },
        { status: 400 }
      );
    }

    const image = formData.get("image_file");
    const imagePath = await uploadImage(image);

    const [result] = await pool.execute(
      `INSERT INTO donation_camps (
        camp_name, organizer, camp_date, start_time, end_time,
        venue, city, contact_person, contact_number,
        expected_donors, description, image, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        campName, organizer, campDate, startTime, endTime,
        venue, city, contactPerson, contactNumber,
        expectedDonors, description, imagePath, status,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        message: "Donation camp created successfully.",
        data: { id: result.insertId },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CAMPS POST ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message || "Camp creation failed." },
      { status: 500 }
    );
  }
}

// PUT: Update camp
// export async function PUT(request) {
//   try {
//     const formData = await request.formData();
//     const id = formData.get("id");

//     if (!id) {
//       return NextResponse.json(
//         { success: false, message: "Camp ID is required." },
//         { status: 400 }
//       );
//     }

//     const [existing] = await pool.execute(
//       "SELECT id, image FROM donation_camps WHERE id = ?",
//       [id]
//     );

//     if (!existing.length) {
//       return NextResponse.json(
//         { success: false, message: "Camp not found." },
//         { status: 404 }
//       );
//     }

//     const campName = formData.get("campName")?.toString().trim();
//     const organizer = formData.get("organizer")?.toString().trim();
//     const campDate = formData.get("campDate")?.toString();
//     const startTime = formData.get("startTime")?.toString();
//     const endTime = formData.get("endTime")?.toString();
//     const venue = formData.get("venue")?.toString().trim();
//     const city = formData.get("city")?.toString().trim();
//     const contactPerson = formData.get("contactPerson")?.toString().trim();
//     const contactNumber = formData.get("contactNumber")?.toString().trim();
//     const expectedDonors = Number(formData.get("expectedDonors"));
//     const description = formData.get("description")?.toString().trim() || null;
//     const status = formData.get("status")?.toString() || "Upcoming";

//     if (
//       !campName || !organizer || !campDate || !startTime ||
//       !endTime || !venue || !city || !contactPerson ||
//       !contactNumber || !formData.get("expectedDonors")
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Please fill all required fields." },
//         { status: 400 }
//       );
//     }

//     if (
//       !/^[6-9]\d{9}$/.test(contactNumber) ||
//       !Number.isInteger(expectedDonors) ||
//       expectedDonors < 1 ||
//       !statuses.includes(status) ||
//       endTime <= startTime
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Please check camp details." },
//         { status: 400 }
//       );
//     }

//     const image = formData.get("image_file");
//     const newImage = await uploadImage(image);
//     const imagePath = newImage || existing[0].image;

//     await pool.execute(
//       `UPDATE donation_camps SET
//         camp_name = ?, organizer = ?, camp_date = ?,
//         start_time = ?, end_time = ?, venue = ?, city = ?,
//         contact_person = ?, contact_number = ?,
//         expected_donors = ?, description = ?, image = ?, status = ?
//        WHERE id = ?`,
//       [
//         campName, organizer, campDate, startTime, endTime,
//         venue, city, contactPerson, contactNumber,
//         expectedDonors, description, imagePath, status, id,
//       ]
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Donation camp updated successfully.",
//     });
//   } catch (error) {
//     console.error("CAMPS PUT ERROR:", error);

//     return NextResponse.json(
//       { success: false, message: error.message || "Camp update failed." },
//       { status: 500 }
//     );
//   }
// }

// DELETE: Delete camp
// export async function DELETE(request) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const id = searchParams.get("id");

//     if (!id) {
//       return NextResponse.json(
//         { success: false, message: "Camp ID is required." },
//         { status: 400 }
//       );
//     }

//     const [result] = await pool.execute(
//       "DELETE FROM donation_camps WHERE id = ?",
//       [id]
//     );

//     if (!result.affectedRows) {
//       return NextResponse.json(
//         { success: false, message: "Camp not found." },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Donation camp deleted successfully.",
//     });
//   } catch (error) {
//     console.error("CAMPS DELETE ERROR:", error);

//     return NextResponse.json(
//       { success: false, message: "Camp delete failed." },
//       { status: 500 }
//     );
//   }
// }

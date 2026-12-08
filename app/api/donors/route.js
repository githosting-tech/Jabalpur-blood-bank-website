
import { uploadImage } from "@/app/lib/uploadImage";
import { createDonor, getAllDonors } from "@/app/models/donorModel";
import { NextResponse } from "next/server";
import { verifyToken } from "@/app/lib/verifyToken";


// Validate donor data
function validateDonor(data) {
  const requiredFields = [
    "fullName",
    "gender",
    "dob",
    "bloodGroup",
    "phone",
    "city",
    "address",
    "weight",
  ];

  for (const field of requiredFields) {
    if (
      data[field] === undefined ||
      data[field] === null ||
      String(data[field]).trim() === ""
    ) {
      return `${field} is required`;
    }
  }

  if (!/^[0-9]{10}$/.test(String(data.phone))) {
    return "Please enter a valid 10 digit phone number";
  }

  if (
    data.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
  ) {
    return "Please enter a valid email address";
  }

  if (!Number.isFinite(data.weight) || data.weight <= 0) {
    return "Please enter a valid weight";
  }

  return null;
}

// GET: Fetch all donors
// export async function GET() {
//   try {
//     const donors = await getAllDonors();

//     return NextResponse.json({
//       success: true,
//       data: donors,
//     });
//   } catch (error) {
//     console.error("GET DONORS ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Failed to fetch donors",
//       },
//       { status: 500 }
//     );
//   }
// }


export async function GET() {
  try {
     const user = await verifyToken();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    if (user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Access denied." },
        { status: 403 }
      );
    }
    const donors = await getAllDonors();

    return NextResponse.json({
      success: true,
      data: donors,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid or expired token" },
      { status: 401 }
    );
  }
}

// POST: Register new donor
export async function POST(request) {
  let uploadedImage = null;

  try {
    const formData = await request.formData();

    const donor = {
      fullName: formData.get("fullName")?.toString().trim(),
      gender: formData.get("gender")?.toString(),
      dob: formData.get("dob")?.toString(),
      bloodGroup: formData.get("bloodGroup")?.toString(),
      phone: formData.get("phone")?.toString().trim(),
      email: formData.get("email")?.toString().trim() || null,
      city: formData.get("city")?.toString().trim(),
      address: formData.get("address")?.toString().trim(),
      weight: Number(formData.get("weight")),
      lastDonation: formData.get("lastDonation")?.toString() || null,
      healthCondition:
        formData.get("healthCondition")?.toString() || null,
    };

    const validationError = validateDonor(donor);

    if (validationError) {
      return NextResponse.json(
        {
          success: false,
          message: validationError,
        },
        { status: 400 }
      );
    }

    // Upload donor image using common service
    const imageFile = formData.get("image_file");

    uploadedImage = await uploadImage(imageFile, "donors");

    donor.donorImage = uploadedImage;

    // Save donor in database
    const result = await createDonor(donor);

    return NextResponse.json(
      {
        success: true,
        message: "Donor registered successfully",
        donorId: result.insertId,
        image: uploadedImage,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE DONOR ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        {
          success: false,
          message: "Phone number already registered",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to register donor",
      },
      { status: 500 }
    );
  }
}

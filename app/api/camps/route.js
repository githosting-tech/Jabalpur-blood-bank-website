import { verifyToken } from "@/app/lib/verifyToken";

import { NextResponse } from "next/server";
import { uploadImage } from "@/app/lib/uploadImage";
import { createCamp, getAllCamps } from "@/app/models/campModel";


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
    
   const donationCamps = await getAllCamps();

    return NextResponse.json({
      success: true,
      data: donationCamps,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid or expired token" },
      { status: 401 }
    );
  }
}

export async function POST(request) {
  let uploadedImage = null;

  try {
    // JWT Authentication
    const user = await verifyToken();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access",
        },
        { status: 401 }
      );
    }

    const formData = await request.formData();

    // Camp form data - camelCase keys
    const camp = {
      emp_id: Number(user.emp_id ?? user.id) || 0,

      camp_name: formData.get("campName")?.toString().trim(),
      organizer: formData.get("organizer")?.toString().trim(),
      camp_date: formData.get("campDate")?.toString(),
      start_time: formData.get("startTime")?.toString(),
      end_time: formData.get("endTime")?.toString(),
      venue: formData.get("venue")?.toString().trim(),
      city: formData.get("city")?.toString().trim(),
      contact_person: formData.get("contactPerson")?.toString().trim(),
      contact_number: formData.get("contactNumber")?.toString().trim(),
      expected_donors: Number(formData.get("expectedDonors")) || 0,
      description: formData.get("description")?.toString().trim() || null,
      status: formData.get("status")?.toString() || "Pending",
    };

    // Validate required fields
    if (
      !camp.emp_id ||
      !camp.camp_name ||
      !camp.organizer ||
      !camp.camp_date ||
      !camp.start_time ||
      !camp.end_time ||
      !camp.venue ||
      !camp.city ||
      !camp.contact_person ||
      !camp.contact_number
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields",
        },
        { status: 400 }
      );
    }

    if (camp.start_time >= camp.end_time) {
      return NextResponse.json(
        {
          success: false,
          message: "End time must be after start time",
        },
        { status: 400 }
      );
    }

    // Upload image
    const imageFile = formData.get("image_file");

    if (imageFile && imageFile.size > 0) {
      if (!imageFile.type.startsWith("image/")) {
        return NextResponse.json(
          {
            success: false,
            message: "Only image files are allowed",
          },
          { status: 400 }
        );
      }

      if (imageFile.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          {
            success: false,
            message: "Image size must be below 5MB",
          },
          { status: 400 }
        );
      }

      uploadedImage = await uploadImage(imageFile, "camps");
    }

    camp.image = uploadedImage;
    

    // Save camp
    const result = await createCamp(camp);

    return NextResponse.json(
      {
        success: true,
        message: "Donation camp created successfully",
        campId: result.insertId,
        image: uploadedImage,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("CREATE CAMP ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create donation camp",
      },
      { status: 500 }
    );
  }
}

// put api 





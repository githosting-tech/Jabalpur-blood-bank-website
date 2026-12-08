
import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

import {
  createDonor,
  getAllDonors,
  getDonorById,
  updateDonor,
  deleteDonor,
} from "@/models/donorModel";

const uploadDir = path.join(process.cwd(), "public/uploads/donors");

async function uploadDonorImage(file) {
  if (!file || typeof file === "string" || file.size === 0) {
    return null;
  }

  if (!file.type?.startsWith("image/")) {
    throw new Error("Please upload a valid image");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must be less than 5MB");
  }

  await fs.mkdir(uploadDir, { recursive: true });

  const extension = path.extname(file.name) || ".jpg";
  const fileName = `donor-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}${extension}`;

  const filePath = path.join(uploadDir, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());

  await fs.writeFile(filePath, buffer);

  return `/uploads/donors/${fileName}`;
}

async function removeUploadedImage(imageUrl) {
  if (!imageUrl?.startsWith("/uploads/donors/")) return;

  const filePath = path.join(
    uploadDir,
    path.basename(imageUrl)
  );

  try {
    await fs.unlink(filePath);
  } catch {
    // File may already be deleted.
  }
}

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

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Please enter a valid email address";
  }

  if (Number(data.weight) <= 0) {
    return "Please enter a valid weight";
  }

  return null;
}

// GET: All donors OR single donor
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const donor = await getDonorById(id);

      if (!donor) {
        return NextResponse.json(
          { success: false, message: "Donor not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        data: donor,
      });
    }

    const donors = await getAllDonors();

    return NextResponse.json({
      success: true,
      data: donors,
    });
  } catch (error) {
    console.error("GET DONORS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch donors" },
      { status: 500 }
    );
  }
}

// POST: Create donor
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

    const error = validateDonor(donor);

    if (error) {
      return NextResponse.json(
        { success: false, message: error },
        { status: 400 }
      );
    }

    const imageFile =
      formData.get("image_file") || formData.get("donor_image");

    uploadedImage = await uploadDonorImage(imageFile);

    donor.donorImage = uploadedImage;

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
    if (uploadedImage) {
      await removeUploadedImage(uploadedImage);
    }

    console.error("CREATE DONOR ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { success: false, message: "Phone number already registered" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: error.message || "Failed to register donor" },
      { status: 500 }
    );
  }
}

// PUT: Update donor
export async function PUT(request) {
  let uploadedImage = null;

  try {
    const formData = await request.formData();
    const id = formData.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Donor ID is required" },
        { status: 400 }
      );
    }

    const existingDonor = await getDonorById(id);

    if (!existingDonor) {
      return NextResponse.json(
        { success: false, message: "Donor not found" },
        { status: 404 }
      );
    }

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
      status: formData.get("status")?.toString() || existingDonor.status,
    };

    const error = validateDonor(donor);

    if (error) {
      return NextResponse.json(
        { success: false, message: error },
        { status: 400 }
      );
    }

    const imageFile =
      formData.get("image_file") || formData.get("donor_image");

    uploadedImage = await uploadDonorImage(imageFile);

    donor.donorImage = uploadedImage || existingDonor.donor_image;

    await updateDonor(id, donor);

    if (uploadedImage && existingDonor.donor_image) {
      await removeUploadedImage(existingDonor.donor_image);
    }

    return NextResponse.json({
      success: true,
      message: "Donor updated successfully",
    });
  } catch (error) {
    if (uploadedImage) {
      await removeUploadedImage(uploadedImage);
    }

    console.error("UPDATE DONOR ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { success: false, message: "Phone number already registered" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: error.message || "Failed to update donor" },
      { status: 500 }
    );
  }
}

// DELETE: Delete donor
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Donor ID is required" },
        { status: 400 }
      );
    }

    const donor = await getDonorById(id);

    if (!donor) {
      return NextResponse.json(
        { success: false, message: "Donor not found" },
        { status: 404 }
      );
    }

    await deleteDonor(id);

    if (donor.donor_image) {
      await removeUploadedImage(donor.donor_image);
    }

    return NextResponse.json({
      success: true,
      message: "Donor deleted successfully",
    });
  } catch (error) {
    console.error("DELETE DONOR ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete donor" },
      { status: 500 }
    );
  }
}


import { NextResponse } from "next/server";

import { verifyToken } from "@/app/lib/verifyToken";
import { createGalleryImage, getAllGalleryImages } from "@/app/models/galleryModal";
import { uploadImage } from "@/app/lib/uploadImage";

export async function GET() {
  try {
    // Verify JWT Token
    const user = await verifyToken();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Please login.",
        },
        { status: 401 }
      );
    }

    // Admin Authorization
    if (user.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied. Admin only.",
        },
        { status: 403 }
      );
    }

    // Fetch Gallery Images
    const galleryImages = await getAllGalleryImages();

    return NextResponse.json(
      {
        success: true,
        message: "Gallery images fetched successfully.",
        data: galleryImages,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("GET GALLERY ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 }
    );
  }
}


// POST - Create Gallery Image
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

    const gallery = {
      emp_id: Number(user.emp_id ?? user.id) || 0,
      title: formData.get("title")?.toString().trim(),
      category: formData.get("category")?.toString().trim(),
      alt_text: formData.get("alt_text")?.toString().trim() || null,
      description:
        formData.get("description")?.toString().trim() || null,
      status: formData.get("status")?.toString() || "Published",
    };

    // Validate Required Fields
    if (
      !gallery.emp_id ||
      !gallery.title ||
      !gallery.category
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields",
        },
        { status: 400 }
      );
    }

    // Image Upload
    const imageFile = formData.get("image_file");

    if (!imageFile || imageFile.size === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Gallery image is required",
        },
        { status: 400 }
      );
    }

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

    uploadedImage = await uploadImage(imageFile, "gallery");

    gallery.image_url = uploadedImage;

    // Save Gallery
    const result = await createGalleryImage(gallery);

    return NextResponse.json(
      {
        success: true,
        message: "Gallery image added successfully",
        galleryId: result.insertId,
        image_url: uploadedImage,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("CREATE GALLERY ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create gallery image",
      },
      { status: 500 }
    );
  }
}

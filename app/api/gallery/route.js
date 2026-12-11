
import { NextResponse } from "next/server";

import { verifyToken } from "@/app/lib/verifyToken";
import { getAllGalleryImages } from "@/app/models/galleryModal";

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

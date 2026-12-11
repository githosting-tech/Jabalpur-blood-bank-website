import { verifyToken } from "@/app/lib/verifyToken";
import { createBlogpost, getAllPost } from "@/app/models/blogpsotModal";
import { NextResponse } from "next/server";
import { uploadImage } from "@/app/lib/uploadImage";
import { validateBlog } from "@/app/utils/blogValidation";
import { getAllCamps } from "@/app/models/campModel";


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




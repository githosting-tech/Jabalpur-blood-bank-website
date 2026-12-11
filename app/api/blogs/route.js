import { verifyToken } from "@/app/lib/verifyToken";
import { createBlogpost, getAllPost } from "@/app/models/blogpsotModal";
import { NextResponse } from "next/server";
import { uploadImage } from "@/app/lib/uploadImage";
import { validateBlog } from "@/app/utils/blogValidation";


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
    
    const blogpost = await getAllPost();

    return NextResponse.json({
      success: true,
      data: blogpost,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid or expired token" },
      { status: 401 }
    );
  }
}



// CREATE BLOG
export async function POST(request) {
  let uploadedImage = null;

  try {
    const formData = await request.formData();

    // Blog form data
    const blog = {
      emp_id: Number(formData.get("emp_id")) || 0,
      title: formData.get("title")?.toString().trim(),
      slug: formData.get("slug")?.toString().trim(),
      category: formData.get("category")?.toString().trim(),
      author: formData.get("author")?.toString().trim() || "Admin",
      excerpt: formData.get("excerpt")?.toString().trim() || null,
      content: formData.get("content")?.toString().trim(),
      status: formData.get("status")?.toString() || "Draft",
      meta_title: formData.get("meta_title")?.toString().trim() || null,
      meta_description:
        formData.get("meta_description")?.toString().trim() || null,
      meta_keywords:
        formData.get("meta_keywords")?.toString().trim() || null,
    };

    // Validate blog
    const validationError = validateBlog(blog);

    if (validationError) {
      return NextResponse.json(
        {
          success: false,
          message: validationError,
        },
        { status: 400 }
      );
    }

    // Upload blog image
    const imageFile = formData.get("image_file");

    if (imageFile && imageFile.size > 0) {
      uploadedImage = await uploadImage(imageFile, "blogs");
    }

    blog.image = uploadedImage;

    // Save blog in database
    const result = await createBlogpost(blog);

    return NextResponse.json(
      {
        success: true,
        message: "Blog created successfully",
        blogId: result.insertId,
        image: uploadedImage,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE BLOG ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        {
          success: false,
          message: "Blog slug already exists",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create blog",
      },
      { status: 500 }
    );
  }
}
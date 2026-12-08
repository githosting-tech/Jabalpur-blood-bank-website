
// import { NextResponse } from "next/server";
// import { loginUser } from "../../../services/authService";


// export const runtime = "nodejs";

// export async function POST(request) {
//   try {
//     const body = await request.json();

//     const identifier = body.identifier?.trim();
//     const password = body.password;

//     if (!identifier || !password) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Email/mobile and password are required",
//         },
//         { status: 400 }
//       );
//     }

//     if (typeof password !== "string" || password.length > 128) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid password",
//         },
//         { status: 400 }
//       );
//     }

//     const result = await loginUser(identifier, password);

//     const response = NextResponse.json({
//       success: true,
//       message: "Login successful",
//       user: result.user,
//     });

//     response.cookies.set("bloodbank_token", result.token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       path: "/",
//       maxAge: 60 * 60 * 24,
//     });

//     return response;

//   } catch (error) {
//     const message = error.message;

//     if (
//       message === "Invalid email/mobile or password" ||
//       message === "Your account is inactive"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message,
//         },
//         { status: 401 }
//       );
//     }

//     console.error("Login API Error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Something went wrong. Please try again.",
//       },
//       { status: 500 }
//     );
//   }
// }



import { loginUser } from "@/app/services/authService";
import { NextResponse } from "next/server";


// export const runtime = "nodejs"; REMOVE THIS

export async function POST(request) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request data",
        },
        { status: 400 }
      );
    }

    const email =
      typeof body.email === "string"
        ? body.email.trim()
        : "";

    const password = body.password;

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email/mobile and password are required",
        },
        { status: 400 }
      );
    }

    if (
      typeof password !== "string" ||
      password.length > 128
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid password",
        },
        { status: 400 }
      );
    }

    const result = await loginUser(email, password);

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: result.user,
    });

    response.cookies.set("bloodbank_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;

  } catch (error) {
    if (
      error.message === "Invalid email/mobile or password" ||
      error.message === "Your account is inactive"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 401 }
      );
    }

    console.error("Login API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
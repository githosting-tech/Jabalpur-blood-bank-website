
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function verifyToken() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("bloodbank_token")?.value;

    if (!token) {
      return null;
    }

    if (!process.env.JWT_SECRET) {
      return null;
    }

    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
}

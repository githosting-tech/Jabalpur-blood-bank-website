import jwt from "jsonwebtoken";

export function verifyToken(request) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return null;
    }

    const token = authHeader.split(" ")[1];

    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
}
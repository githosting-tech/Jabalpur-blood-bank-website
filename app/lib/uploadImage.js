
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const MAX_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export const uploadImage = async (file, folder = "general") => {
  if (!file || typeof file === "string" || file.size === 0) {
    return null;
  }

  if (!ALLOWED_TYPES[file.type]) {
    throw new Error("Only JPG, PNG and WEBP images are allowed");
  }

  if (file.size > MAX_SIZE) {
    throw new Error("Image size must be less than 5MB");
  }

  const uploadDir = path.join(
    process.cwd(),
    "public",
    "uploads",
    folder
  );

  await fs.mkdir(uploadDir, { recursive: true });

  const fileName = `${crypto.randomUUID()}${ALLOWED_TYPES[file.type]}`;

  const filePath = path.join(uploadDir, fileName);

  const buffer = Buffer.from(await file.arrayBuffer());

  await fs.writeFile(filePath, buffer);

  return `/uploads/${folder}/${fileName}`;
};

export const deleteImage = async (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith("/uploads/")) {
    return;
  }

  const relativePath = imageUrl.replace(/^\/uploads\//, "");

  const uploadRoot = path.resolve(process.cwd(), "public/uploads");
  const filePath = path.resolve(uploadRoot, relativePath);

  if (!filePath.startsWith(uploadRoot + path.sep)) {
    throw new Error("Invalid image path");
  }

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
};

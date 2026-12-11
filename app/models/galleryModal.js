import db from "../lib/db";




export const getAllGalleryImages = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM gallery ORDER BY id DESC"
  );

  return rows;
};
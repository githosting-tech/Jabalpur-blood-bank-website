import db from "../lib/db";

// Get All Gallery Images
export const getAllGalleryImages = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM gallery ORDER BY id DESC"
  );

  return rows;
};

// Create Gallery Image
export const createGalleryImage = async (gallery) => {
  const query = `
    INSERT INTO gallery (
      emp_id,
      title,
      category,
      alt_text,
      description,
      image_url,
      status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    gallery.emp_id,
    gallery.title,
    gallery.category,
    gallery.alt_text ?? null,
    gallery.description ?? null,
    gallery.image_url,
    gallery.status ?? "Published",
  ];

  const [result] = await db.execute(query, values);

  return result;
};

// Get Gallery Image By ID
export const getGalleryImageById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM gallery WHERE id = ?",
    [id]
  );

  return rows[0] || null;
};

// Update Gallery Image
export const updateGalleryImage = async (id, gallery) => {
  const query = `
    UPDATE gallery SET
      title = ?,
      category = ?,
      alt_text = ?,
      description = ?,
      image_url = ?,
      status = ?
    WHERE id = ?
  `;

  const values = [
    gallery.title,
    gallery.category,
    gallery.alt_text ?? null,
    gallery.description ?? null,
    gallery.image_url,
    gallery.status,
    id,
  ];

  const [result] = await db.execute(query, values);

  return result;
};

// Delete Gallery Image
export const deleteGalleryImage = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM gallery WHERE id = ?",
    [id]
  );

  return result;
};



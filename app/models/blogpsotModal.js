import db from "../lib/db";

export const getAllPost = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM blogs ORDER BY created_at DESC"
  );

  return rows;
};




// ==========================================
// CREATE BLOG
// ==========================================

export const createBlogpost = async (blog) => {
  const [result] = await db.execute(
    `INSERT INTO blogs (
      emp_id,
      title,
      slug,
      category,
      author,
      image,
      excerpt,
      content,
      status,
      meta_title,
      meta_description,
      meta_keywords,
      published_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      blog.emp_id || 0,
      blog.title,
      blog.slug,
      blog.category,
      blog.author || "Admin",
      blog.image || null,
      blog.excerpt || null,
      blog.content,
      blog.status || "Draft",
      blog.meta_title || null,
      blog.meta_description || null,
      blog.meta_keywords || null,
      blog.status === "Published" ? new Date() : null,
    ]
  );

  return result;
};
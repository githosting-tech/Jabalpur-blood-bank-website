export const validateBlog = (blog) => {
  if (!blog.title) {
    return "Blog title is required";
  }

  if (!blog.slug) {
    return "Blog slug is required";
  }

  if (!blog.category) {
    return "Blog category is required";
  }

  if (!blog.content) {
    return "Blog content is required";
  }

  if (!["Draft", "Published"].includes(blog.status)) {
    return "Invalid blog status";
  }

  return null;
};

"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Tag,
  User,
  ImagePlus,
  Trash2,
  Upload,
  Save,
  X,
  Info,
  ShieldCheck,
  Search,
  Eye,
  ClipboardList,
  CheckCircle2,
  Newspaper,
  Globe,
  Activity,
  Type,
} from "lucide-react";

const initialForm = {
  title: "",
  slug: "",
  category: "",
  author: "Admin",
  excerpt: "",
  content: "",
  status: "Draft",
  meta_title: "",
  meta_description: "",
  meta_keywords: "",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

function SectionTitle({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
        <Icon size={19} />
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-800">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <motion.section
      variants={itemVariants}
      className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function FieldLabel({ children, required }) {
  return (
    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
      {children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
  );
}

function Input({
  label,
  icon: Icon,
  required,
  error,
  className = "",
  ...props
}) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 z-20 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          {...props}
          className={`h-11 w-full cursor-text rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
            Icon ? "pl-10" : ""
          } ${
            error ? "border-red-400" : "border-slate-200"
          }`}
        />
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  label,
  icon: Icon,
  required,
  error,
  children,
  ...props
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 z-20 -translate-y-1/2 text-slate-400"
          />
        )}

        <select
          {...props}
          className={`h-11 w-full appearance-none rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
            Icon ? "pl-10" : ""
          } ${
            error ? "border-red-400" : "border-slate-200"
          }`}
        >
          {children}
        </select>
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Textarea({
  label,
  icon: Icon,
  required,
  error,
  ...props
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-3 z-20 text-slate-400"
          />
        )}

        <textarea
          {...props}
          className={`min-h-[100px] w-full resize-none rounded-xl border bg-white px-3 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
            Icon ? "pl-10" : ""
          } ${
            error ? "border-red-400" : "border-slate-200"
          }`}
        />
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function BlogForm({
  onSubmit,
  onCancel,
  initialData = null,
}) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const isEdit = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialForm,
        ...initialData,
      });

      setPreview(
        initialData.image_url || initialData.image || ""
      );
    } else {
      setFormData(initialForm);
      setPreview("");
    }

    setImageFile(null);
    setRemoveImage(false);
    setErrors({});
  }, [initialData?.id]);

  // Generate slug
  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" && !isEdit
        ? { slug: generateSlug(value) }
        : {}),
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Image upload
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setRemoveImage(false);
  };

  const handleRemoveImage = () => {
    setPreview("");
    setImageFile(null);
    setRemoveImage(true);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Blog title is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Blog slug is required";
    }

    if (!formData.category) {
      newErrors.category = "Please select category";
    }

    if (!formData.author.trim()) {
      newErrors.author = "Author name is required";
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = "Short description is required";
    }

    if (!formData.content.trim()) {
      newErrors.content = "Blog content is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      payload.append(key, value ?? "");
    });

    if (imageFile) {
      payload.append("image_file", imageFile);
    }

    payload.append("remove_image", String(removeImage));

    try {
      setSaving(true);
      await onSubmit?.(payload, formData);
    } catch (error) {
      console.error("Blog submission error:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_300px]"
      >

        {/* LEFT COLUMN */}
        <div className="space-y-4">

          {/* BASIC INFORMATION */}
          <Card>
            <SectionTitle
              icon={Newspaper}
              title="Blog Information"
              description="Enter basic blog details"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <Input
                  label="Blog Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter blog title"
                  icon={FileText}
                  required
                  error={errors.title}
                />
              </div>

              <div className="sm:col-span-2">
                <Input
                  label="Blog Slug"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="importance-of-blood-donation"
                  icon={Globe}
                  required
                  error={errors.slug}
                />
                <p className="mt-1 text-[11px] text-slate-400">
                  URL: /blog/{formData.slug || "blog-slug"}
                </p>
              </div>

              <Select
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                icon={Tag}
                required
                error={errors.category}
              >
                <option value="">Select Category</option>
                <option value="Awareness">Awareness</option>
                <option value="Health">Health</option>
                <option value="Education">Education</option>
                <option value="Events">Events</option>
                <option value="News">News</option>
              </Select>

              <Input
                label="Author Name"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="Enter author name"
                icon={User}
                required
                error={errors.author}
              />

            </div>
          </Card>

          {/* BLOG CONTENT */}
          <Card>
            <SectionTitle
              icon={FileText}
              title="Blog Content"
              description="Write blog description and complete content"
            />

            <div className="space-y-4">

              <Textarea
                label="Short Description"
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                placeholder="Write a short description about this blog..."
                icon={FileText}
                rows={3}
                required
                error={errors.excerpt}
              />

              <Textarea
                label="Full Blog Content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write complete blog content here..."
                icon={Newspaper}
                rows={8}
                required
                error={errors.content}
              />

              <div className="flex justify-end">
                <span className="text-[11px] text-slate-400">
                  {formData.content.length} characters
                </span>
              </div>

            </div>
          </Card>

          {/* SEO INFORMATION */}
          <Card>
            <SectionTitle
              icon={Search}
              title="SEO Information"
              description="Optimize your blog for search engines"
            />

            <div className="space-y-4">

              <Input
                label="Meta Title"
                name="meta_title"
                value={formData.meta_title}
                onChange={handleChange}
                placeholder="Enter SEO meta title"
                icon={Type}
              />

              <Textarea
                label="Meta Description"
                name="meta_description"
                value={formData.meta_description}
                onChange={handleChange}
                placeholder="Write SEO meta description..."
                icon={Search}
                rows={3}
              />

              <Input
                label="Meta Keywords"
                name="meta_keywords"
                value={formData.meta_keywords}
                onChange={handleChange}
                placeholder="blood donation, blood bank, donor"
                icon={Tag}
              />

            </div>
          </Card>

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">

          {/* BLOG IMAGE */}
          <Card>
            <SectionTitle
              icon={ImagePlus}
              title="Blog Cover Image"
              description="Upload blog featured image"
            />

            <div className="flex flex-col items-center">

              <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-red-200 bg-gradient-to-br from-red-50 to-rose-100">

                {preview ? (
                  <img
                    src={preview}
                    alt="Blog preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-red-400">
                    <ImagePlus size={34} strokeWidth={1.5} />
                    <span className="mt-2 text-xs font-semibold">
                      No Blog Image
                    </span>
                  </div>
                )}

                {preview && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red-600 shadow-md transition hover:bg-red-50"
                    title="Remove image"
                  >
                    <Trash2 size={15} />
                  </button>
                )}

              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-xs font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100"
              >
                <Upload size={15} />
                {preview ? "Change Image" : "Upload Image"}
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
                JPG, PNG or WEBP
                <br />
                Maximum file size: 5 MB
              </p>

            </div>
          </Card>

          {/* BLOG SUMMARY */}
          <Card>
            <SectionTitle
              icon={ClipboardList}
              title="Blog Summary"
              description="Quick blog information overview"
            />

            <div className="space-y-3">

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Blog Title
                </span>
                <span className="max-w-[150px] truncate text-right text-xs font-semibold text-slate-800">
                  {formData.title || "Not entered"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Category
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {formData.category || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Author
                </span>
                <span className="max-w-[150px] truncate text-xs font-semibold text-slate-800">
                  {formData.author || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Content Length
                </span>
                <span className="text-xs font-bold text-red-600">
                  {formData.content.length} Characters
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Image
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {preview ? "Uploaded" : "Not selected"}
                </span>
              </div>

            </div>
          </Card>

          {/* STATUS */}
          <Card>
            <SectionTitle
              icon={ShieldCheck}
              title="Publish Status"
              description="Manage blog visibility"
            />

            <Select
              label="Blog Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              icon={Activity}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </Select>

            <div className="mt-4 rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-rose-500 p-5 text-white">

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/80">
                  BLOG STATUS
                </span>
                <Eye size={22} className="text-white/80" />
              </div>

              <div className="mt-3 text-2xl font-extrabold">
                {formData.status}
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-white/85">
                <CheckCircle2 size={15} />
                {formData.status === "Published"
                  ? "Blog will be visible on website"
                  : "Blog will remain unpublished"}
              </div>

            </div>
          </Card>

          {/* INFO */}
          <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
            <div className="flex items-center gap-2">
              <Info size={18} className="text-amber-600" />
              <span className="text-xs font-bold text-amber-700">
                Important Information
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-amber-800">
              Check blog title, image, content and SEO details
              before publishing. Make sure the information is
              accurate and relevant.
            </p>
          </div>

        </div>

      </motion.div>

      {/* ACTION BAR */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5">

        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {isEdit ? "Update Blog?" : "Ready to Create Blog?"}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Review all blog details before saving.
          </p>
        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <X size={15} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-5 text-xs font-bold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={15} />

            {saving
              ? "Saving..."
              : isEdit
                ? "Update Blog"
                : "Save Blog"}
          </button>

        </div>
      </div>

    </form>
  );
}

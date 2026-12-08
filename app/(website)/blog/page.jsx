
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import HeroSection from "../../components/website/common/HeroSection";
import { blogs, blogCategories } from "../../data/blogs";

import {
  FaSearch,
  FaCalendarAlt,
  FaClock,
  FaArrowRight,
  FaBookOpen,
  FaTint,
  FaHeartbeat,
} from "react-icons/fa";

const Blogpage = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featuredBlog = blogs.find((blog) => blog.featured);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchCategory =
        category === "All" || blog.category === category;

      const matchSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [category, search]);

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* Hero */}
      <HeroSection
        breadcrumb="Blog"
        title="Latest News &"
        highlight="Health Insights"
        description="Stay informed with blood donation tips, healthcare awareness, donor stories and the latest updates from Jabalpur Blood Bank."
        image="/images/blog-baner-image.png"
      />

      {/* Blog Introduction */}
      <section className="px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
              Our Knowledge Hub
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Explore Our Latest <span className="text-red-600">Blogs</span>
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500">
              Knowledge, awareness and inspiration to build a healthier community.
            </p>
          </div>

          {/* Featured Blog */}
          {featuredBlog && category === "All" && !search && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10 grid overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 via-white to-rose-50 shadow-sm md:grid-cols-2"
            >
              <div className="relative min-h-[230px] overflow-hidden">
                <Image
                  src={featuredBlog.image}
                  alt={featuredBlog.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold text-white">
                  FEATURED ARTICLE
                </span>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-9">
                <span className="mb-3 text-xs font-bold text-red-600">
                  {featuredBlog.category}
                </span>

                <h3 className="text-xl font-extrabold leading-snug text-gray-900 sm:text-2xl">
                  {featuredBlog.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {featuredBlog.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-red-500" />
                    {featuredBlog.date}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <FaClock className="text-red-500" />
                    {featuredBlog.readTime}
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredBlog.slug}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-red-200 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  Read Full Article
                  <FaArrowRight />
                </Link>
              </div>
            </motion.div>
          )}

          {/* Search */}
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div>
              <h3 className="text-lg font-extrabold text-gray-900">
                Latest Articles
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Explore health tips and blood donation stories.
              </p>
            </div>

            <div className="relative w-full md:max-w-xs">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-red-500" />

              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-red-100 bg-red-50/50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red-400 focus:bg-white focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
            {blogCategories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === item
                    ? "bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-md shadow-red-200"
                    : "border border-red-100 bg-white text-gray-600 hover:border-red-400 hover:text-red-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Blog Cards */}
          <motion.div
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredBlogs
              .filter((blog) => blog.id !== featuredBlog?.id ||
                category !== "All" || search)
              .map((blog, index) => (
                <motion.article
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                  }}
                  key={blog.id}
                  className="group overflow-hidden rounded-xl border border-red-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-red-100/70"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    <span className="absolute left-3 top-3 rounded-md bg-gradient-to-r from-red-700 to-rose-600 px-3 py-1 text-[10px] font-bold text-white shadow">
                      {blog.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative p-5">

                    <FaTint className="pointer-events-none absolute right-4 top-4 text-4xl text-red-50" />

                    <div className="mb-3 flex items-center gap-3 text-[10px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="text-red-500" />
                        {blog.date}
                      </span>

                      <span className="flex items-center gap-1">
                        <FaClock className="text-red-500" />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-gray-900 transition group-hover:text-red-600">
                      {blog.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-6 text-gray-500">
                      {blog.excerpt}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-red-50 pt-4">
                      <span className="text-[10px] font-semibold text-gray-500">
                        {blog.author}
                      </span>

                      <Link
                        href={`/blog/${blog.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-red-600 transition hover:gap-3"
                      >
                        Read More <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
          </motion.div>

          {/* Empty State */}
          {filteredBlogs.filter((blog) =>
            blog.id !== featuredBlog?.id ||
            category !== "All" || search
          ).length === 0 && (
            <div className="py-16 text-center">
              <FaBookOpen className="mx-auto text-4xl text-red-200" />
              <h3 className="mt-4 text-lg font-bold text-gray-800">
                No Articles Found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try searching with another keyword or category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-xs font-bold text-white"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-6 py-8 text-center text-white sm:px-10">
          <FaHeartbeat className="mx-auto mb-3 text-3xl opacity-80" />

          <h2 className="text-xl font-extrabold sm:text-2xl">
            Every Drop Can Save a Life
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-xs leading-6 text-red-50">
            Become a voluntary blood donor and help someone get a second chance at life.
          </p>

          <Link
            href="/donor-registration"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-red-600 transition hover:-translate-y-1 hover:shadow-lg"
          >
            Become a Donor <FaArrowRight />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Blogpage;

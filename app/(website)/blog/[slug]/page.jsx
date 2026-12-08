
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs } from "../../../data/blogs";

import {
  FaCalendarAlt,
  FaClock,
  FaArrowLeft,
  FaTint,
} from "react-icons/fa";

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return { title: "Blog Not Found | Jabalpur Blood Bank" };
  }

  return {
    title: `${blog.title} | Jabalpur Blood Bank`,
    description: blog.excerpt,
  };
}

export default async function BlogDetails({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = blogs
    .filter(
      (item) =>
        item.category === blog.category && item.slug !== blog.slug
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white">

      {/* Header */}
      <section className="bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-5xl">

          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-red-100 transition hover:text-white"
          >
            <FaArrowLeft /> Back to Blogs
          </Link>

          <span className="block text-xs font-bold uppercase tracking-widest text-red-100">
            {blog.category}
          </span>

          <h1 className="mt-3 max-w-4xl text-2xl font-extrabold leading-tight sm:text-4xl">
            {blog.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-5 text-xs text-red-50">
            <span className="flex items-center gap-2">
              <FaCalendarAlt /> {blog.date}
            </span>

            <span className="flex items-center gap-2">
              <FaClock /> {blog.readTime}
            </span>

            <span>{blog.author}</span>
          </div>
        </div>
      </section>

      {/* Article */}
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-5xl">

          <div className="relative mb-9 h-[240px] overflow-hidden rounded-2xl sm:h-[430px]">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_270px]">

            {/* Main Content */}
            <article>
              <p className="mb-8 border-l-4 border-red-500 bg-red-50 p-5 text-sm leading-7 text-gray-700">
                {blog.excerpt}
              </p>

              {blog.content.map((section, index) => (
                <section key={index} className="mb-8">
                  <h2 className="mb-3 text-xl font-extrabold text-gray-900">
                    {section.heading}
                  </h2>

                  <p className="text-sm leading-8 text-gray-600">
                    {section.paragraph}
                  </p>
                </section>
              ))}

              <div className="mt-10 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 p-6 text-white">
                <FaTint className="mb-3 text-2xl" />

                <h3 className="text-xl font-extrabold">
                  Be Someone's Lifesaver
                </h3>

                <p className="mt-2 text-xs leading-6 text-red-50">
                  Register yourself as a voluntary blood donor and help save lives.
                </p>

                <Link
                  href="/donor-registration"
                  className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-red-600 transition hover:-translate-y-1"
                >
                  Register as Donor
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside>
              <div className="sticky top-24 rounded-xl border border-red-100 bg-red-50/50 p-5">
                <h3 className="text-base font-extrabold text-gray-900">
                  Related Articles
                </h3>

                <div className="mt-4 space-y-4">
                  {relatedBlogs.map((item) => (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="group block border-b border-red-100 pb-4 last:border-0"
                    >
                      <span className="text-[10px] font-bold text-red-600">
                        {item.category}
                      </span>

                      <h4 className="mt-1 text-sm font-bold leading-5 text-gray-800 transition group-hover:text-red-600">
                        {item.title}
                      </h4>
                    </Link>
                  ))}

                  {relatedBlogs.length === 0 && (
                    <p className="text-xs text-gray-500">
                      More articles coming soon.
                    </p>
                  )}
                </div>

                <Link
                  href="/blog"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-red-600"
                >
                  View All Blogs <FaArrowLeft className="rotate-180" />
                </Link>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>
  );
}

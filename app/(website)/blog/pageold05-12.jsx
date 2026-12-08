
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Search,
  Heart,
  Droplet,
  UserRound,
  ChevronRight,
} from "lucide-react";

const blogPosts = [
  {
    id: 1,
    category: "Blood Donation",
    title: "Why Donating Blood Is One of the Greatest Gifts You Can Give",
    description:
      "Your one donation can save up to three lives. Learn how blood donation helps patients and makes a meaningful difference.",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900",
    date: "December 02, 2026",
    readTime: "5 min read",
    author: "Health Team",
    featured: true,
  },
  {
    id: 2,
    category: "Health Tips",
    title: "What to Eat Before and After Blood Donation",
    description:
      "Discover simple nutrition tips to keep yourself healthy and energized before and after donating blood.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900",
    date: "November 25, 2026",
    readTime: "4 min read",
    author: "Medical Team",
  },
  {
    id: 3,
    category: "Awareness",
    title: "Understanding the Different Blood Groups",
    description:
      "Learn about A, B, AB and O blood groups, including positive and negative Rh factors.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900",
    date: "November 18, 2026",
    readTime: "6 min read",
    author: "Health Team",
  },
  {
    id: 4,
    category: "Donor Stories",
    title: "A Small Act of Kindness That Saved a Life",
    description:
      "Read an inspiring story about how a voluntary blood donor helped a patient during an emergency.",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=900",
    date: "November 12, 2026",
    readTime: "5 min read",
    author: "Editorial Team",
  },
  {
    id: 5,
    category: "Blood Donation",
    title: "Who Can Donate Blood? Eligibility Explained",
    description:
      "Understand the basic eligibility requirements and important things to know before donating blood.",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=900",
    date: "November 05, 2026",
    readTime: "7 min read",
    author: "Medical Team",
  },
  {
    id: 6,
    category: "Awareness",
    title: "Why Regular Blood Donation Camps Matter",
    description:
      "Community donation camps help maintain blood availability and encourage more people to become donors.",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900",
    date: "October 28, 2026",
    readTime: "4 min read",
    author: "Editorial Team",
  },
];

const categories = [
  "All",
  "Blood Donation",
  "Health Tips",
  "Awareness",
  "Donor Stories",
];

const Blogpage = () => {
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;

    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find((post) => post.featured);

  return (
    <main className="bg-white min-h-screen">
      {/* Hero Section */}
  <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-700">
    <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-rose-400/20 blur-3xl" />
    <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-red-400/20 blur-3xl" />

    <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/10 text-white text-xs font-semibold mb-5">
          <Heart size={14} className="fill-white" />
          STORIES THAT INSPIRE LIFE
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
          Knowledge That
          <span className="text-red-200"> Saves Lives.</span>
        </h1>

        <p className="mt-5 text-sm sm:text-base text-red-100 leading-7 max-w-xl">
          Explore blood donation awareness, health tips, inspiring donor
          stories and the latest updates from our blood bank.
        </p>

        <div className="flex items-center gap-2 text-white/80 text-xs mt-7">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRight size={14} />
          <span className="text-white font-semibold">Blog</span>
        </div>
      </motion.div>
    </div>
  </section>

      {/* Featured Blog */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1 h-6 rounded-full bg-red-600" />
            <h2 className="text-xl font-bold text-gray-900">
              Featured Article
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 overflow-hidden rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="relative min-h-64 md:min-h-80 overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-5 left-5 bg-red-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full">
                FEATURED
              </span>
            </div>

            <div className="p-6 md:p-9 flex flex-col justify-center">
              <span className="text-red-600 text-xs font-bold uppercase tracking-wider">
                {featuredPost.category}
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug mt-3">
                {featuredPost.title}
              </h3>

              <p className="text-gray-500 text-sm leading-7 mt-4">
                {featuredPost.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-5">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={14} />
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} />
                  {featuredPost.readTime}
                </span>
              </div>

              <Link
                href={`/blog/${featuredPost.id}`}
                className="inline-flex items-center gap-2 mt-7 text-sm font-bold text-red-600 hover:gap-3 transition-all"
              >
                Read Full Article <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>
        </section>
      )}

      {/* Blog Listing */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8">
          <div>
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">
              OUR LATEST UPDATES
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-2">
              Latest Articles & Stories
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Stay informed. Get inspired. Help save lives.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-7">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeCategory === category
                  ? "bg-red-600 text-white shadow-md shadow-red-200"
                  : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        {filteredPosts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-red-100/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 text-red-600 px-3 py-1.5 rounded-full text-[10px] font-bold">
                    {post.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 leading-snug mt-4 group-hover:text-red-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6 mt-3 line-clamp-3">
                    {post.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-gray-100 mt-5 pt-4">
                    <span className="flex items-center gap-2 text-xs text-gray-500">
                      <UserRound size={14} className="text-red-500" />
                      {post.author}
                    </span>

                    <Link
                      href={`/blog/${post.id}`}
                      className="flex items-center gap-1 text-xs font-bold text-red-600 hover:gap-2 transition-all"
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl bg-gray-50">
            <Droplet size={35} className="mx-auto text-red-300" />
            <h3 className="text-lg font-bold text-gray-800 mt-3">
              No Articles Found
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Try another search or category.
            </p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-700 to-rose-600 px-6 py-9 md:px-10 md:py-11">
          <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full border-[35px] border-white/10" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-extrabold text-white">
                Be a Hero. Donate Blood.
              </h2>
              <p className="text-sm text-red-100 mt-2">
                Your single donation can bring hope to someone in need.
              </p>
            </div>
            <Link
              href="/donor-registration"
              className="inline-flex items-center justify-center gap-2 bg-white text-red-600 px-6 py-3 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors"
            >
              Become a Donor <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blogpage;

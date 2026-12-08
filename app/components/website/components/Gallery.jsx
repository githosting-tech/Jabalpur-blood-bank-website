
// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import { Images } from "lucide-react";

// const photos = [
//   "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900&q=85",
//   "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85",
//   "https://images.unsplash.com/photo-1584515933487-779824d29309?w=900&q=85",
//   "https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?w=900&q=85",
// ];

// export default function Gallery() {
//   return (
//     <section className="bg-slate-50 py-14 sm:py-16">
//       <div className="mx-auto max-w-7xl px-4">
//         <div className="mb-8 text-center">
//           <span className="text-xs font-bold uppercase tracking-widest text-red-600">Our Memories</span>
//           <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Blood Donation Gallery</h2>
//           <p className="mt-2 text-sm text-slate-500">Moments of kindness, care and humanity.</p>
//         </div>

//         <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
//           {photos.map((src, i) => (
//             <motion.div
//               key={src}
//               initial={{ opacity: 0, scale: 0.95 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.08 }}
//               className="group relative h-48 overflow-hidden rounded-xl sm:h-60"
//             >
//               <img src={src} alt={`Blood donation gallery ${i + 1}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
//               <div className="absolute inset-0 flex items-center justify-center bg-red-900/0 transition group-hover:bg-red-900/30">
//                 <Images className="text-white opacity-0 transition group-hover:opacity-100" size={28} />
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Images, Heart, MoveRight } from "lucide-react";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900&q=85",
    title: "Every Drop Matters",
    subtitle: "A small act, a big difference",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85",
    title: "Care & Compassion",
    subtitle: "Together for humanity",
  },
  {
    src: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=900&q=85",
    title: "Be a Life Saver",
    subtitle: "Give blood, give hope",
  },
  {
    src: "https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?w=900&q=85",
    title: "Moments of Kindness",
    subtitle: "Making a difference together",
  },
  {
    src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=900&q=85",
    title: "Together We Care",
    subtitle: "Spreading hope and happiness",
  },
];

export default function Gallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-red-100 py-12 sm:py-16">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-rose-300/20 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-red-300/20 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">

        {/* Center Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative mb-8 text-center sm:mb-10"
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-md">
            <Heart size={12} className="fill-rose-500 text-rose-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-600">
              Our Memories
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Blood Donation{" "}
            <span className="bg-gradient-to-r from-rose-600 to-red-500 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>

          <p className="mt-2 text-xs text-slate-500 sm:text-sm">
            Moments of kindness, care and humanity.
          </p>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-rose-400 to-red-600" />

          {/* View All - Right Side */}
          <Link
            href="/gallery"
            className="group absolute right-0 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-xs font-bold text-rose-600 shadow-sm backdrop-blur-md transition-all hover:border-rose-500 hover:bg-rose-600 hover:text-white sm:inline-flex"
          >
            View All
            <MoveRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          {/* Mobile View All */}
          <Link
            href="/gallery"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-4 py-2 text-[11px] font-bold text-white shadow-md sm:hidden"
          >
            View All <MoveRight size={13} />
          </Link>
        </motion.div>

        {/* Gallery Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={
                reduceMotion ? false : { opacity: 0, y: 25, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={
                reduceMotion
                  ? {}
                  : { y: -6, rotateY: i % 2 === 0 ? 3 : -3, scale: 1.02 }
              }
              style={{ transformStyle: "preserve-3d" }}
              className="group relative"
            >
              {/* 3D Shadow */}
              <div className="absolute inset-0 translate-y-1.5 rounded-2xl bg-rose-400/30 blur-[1px]" />

              {/* Premium Card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-1 shadow-[0_8px_22px_rgba(190,24,93,0.12)] transition-all duration-500 group-hover:shadow-[0_16px_30px_rgba(190,24,93,0.23)]">

                <div className="relative h-36 overflow-hidden rounded-xl sm:h-40 lg:h-44">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/85 via-red-950/5 to-transparent" />

                  {/* Image Icon */}
                  <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md">
                    <Images size={13} />
                  </div>

                  {/* Image Text */}
                  <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
                    <h3 className="text-[10px] font-bold text-white sm:text-xs">
                      {photo.title}
                    </h3>
                    <p className="mt-0.5 text-[9px] text-rose-100">
                      {photo.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] font-medium tracking-wide text-rose-500 sm:text-xs">
          <Heart size={11} className="mr-1 inline fill-rose-500" />
          Together, We Make Every Drop Count
        </p>

      </div>
    </section>
  );
}

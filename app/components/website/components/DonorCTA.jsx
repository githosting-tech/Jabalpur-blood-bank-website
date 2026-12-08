
// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import Link from "next/link";
// import { Heart, ArrowRight, Droplet } from "lucide-react";

// export default function DonorCTA() {
//   return (
//     <section className="px-4 py-12 sm:py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 25 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-6 py-10 text-white sm:px-12 sm:py-14"
//       >
//         <Droplet className="absolute -right-5 -top-10 h-48 w-48 rotate-12 text-white/10" />
//         <Heart className="absolute bottom-0 right-52 h-24 w-24 text-white/10" />

//         <div className="relative z-10 max-w-2xl">
//           <span className="text-xs font-bold uppercase tracking-[2px] text-red-100">
//             Become a Life Saver
//           </span>
//           <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-4xl">
//             Your One Donation Can Save Three Lives.
//           </h2>
//           <p className="mt-3 max-w-xl text-sm leading-6 text-red-50">
//             Be someone's reason to smile. Register as a blood donor and help
//             people when they need it most.
//           </p>

//           <div className="mt-6 flex flex-wrap gap-3">
//             <Link href="/register-donor" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50">
//               Register as Donor <ArrowRight size={16} />
//             </Link>
//             <Link href="/contact" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
//               Contact Us
//             </Link>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }


// "use client";

// import { motion, useReducedMotion } from "framer-motion";
// import Link from "next/link";
// import { FaTint, FaHeart, FaArrowRight } from "react-icons/fa";

// export default function DonorCTA() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative overflow-hidden px-4 pb-12 pt-5 sm:px-6 lg:px-8">

//       <motion.div
//         initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="relative mx-auto max-w-7xl"
//       >

//         <div className="relative overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-r from-white via-red-50 to-rose-50 px-5 py-8 shadow-lg shadow-red-100/50 sm:px-9 sm:py-9">

//           {/* Background Glow */}
//           <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-red-300/25 blur-3xl" />

//           <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-rose-300/25 blur-3xl" />

//           {/* Side Wave - Left */}
//           <svg
//             className="pointer-events-none absolute -left-1 top-0 h-full w-20 text-red-200/50 sm:w-28"
//             viewBox="0 0 100 300"
//             preserveAspectRatio="none"
//             fill="none"
//           >
//             <path
//               d="M0 0 C90 50 10 100 65 150 C110 210 20 250 0 300"
//               stroke="currentColor"
//               strokeWidth="2"
//               fill="none"
//             />
//             <path
//               d="M0 0 C65 55 0 105 45 150 C85 205 10 250 0 300"
//               stroke="currentColor"
//               strokeWidth="1"
//               fill="none"
//             />
//           </svg>

//           {/* Side Wave - Right */}
//           <svg
//             className="pointer-events-none absolute -right-1 top-0 h-full w-24 rotate-180 text-rose-300/50 sm:w-32"
//             viewBox="0 0 100 300"
//             preserveAspectRatio="none"
//             fill="none"
//           >
//             <path
//               d="M0 0 C90 50 10 100 65 150 C110 210 20 250 0 300"
//               stroke="currentColor"
//               strokeWidth="2"
//               fill="none"
//             />
//             <path
//               d="M0 0 C65 55 0 105 45 150 C85 205 10 250 0 300"
//               stroke="currentColor"
//               strokeWidth="1"
//               fill="none"
//             />
//           </svg>

//           {/* Watermark */}
//           <FaTint className="pointer-events-none absolute -right-2 bottom-0 rotate-12 text-7xl text-red-600/[0.06] sm:text-8xl" />

//           {/* Content */}
//           <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

//             {/* Text Content */}
//             <div className="max-w-xl">

//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-sm">

//                 <motion.span
//                   animate={reduceMotion ? {} : { scale: [1, 1.4, 1] }}
//                   transition={{ duration: 1.8, repeat: Infinity }}
//                   className="h-1.5 w-1.5 rounded-full bg-red-600"
//                 />

//                 <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-red-700">
//                   Be A Part Of Our Story
//                 </span>

//               </div>

//               <h2 className="text-xl font-black leading-tight text-gray-900 sm:text-3xl">
//                 Every Drop Matters.
//                 <span className="ml-1 text-red-700">
//                   Be A Lifesaver.
//                 </span>
//               </h2>

//               <p className="mt-2 max-w-lg text-xs leading-6 text-gray-600 sm:text-sm">
//                 Your small act of kindness can give someone another chance
//                 at life. Join our blood donor community today.
//               </p>

//             </div>

//             {/* Button */}
//             <div className="relative shrink-0">

//               <Link
//                 href="/donor-registration"
//                 className="group inline-flex items-center gap-2.5 rounded-xl border border-red-800/20 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#dc2626] px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-red-300/50 transition-all duration-300 hover:-translate-y-1 hover:from-[#991b1b] hover:via-[#b91c1c] hover:to-[#ef4444] hover:shadow-xl hover:shadow-red-400/40 active:scale-95"
//               >
//                 <FaHeart className="text-sm transition-transform duration-300 group-hover:scale-125" />

//                 Become A Donor

//                 <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
//               </Link>

//               <p className="mt-2 text-center text-[9px] font-semibold tracking-wide text-gray-500">
//                 Donate Blood <span className="mx-1 text-red-500">•</span>
//                 Save Lives
//               </p>

//             </div>

//           </div>

//         </div>

//       </motion.div>

//     </section>
//   );
// }



// "use client";

// import { motion, useReducedMotion } from "framer-motion";
// import Link from "next/link";
// import { FaTint, FaHeart, FaArrowRight } from "react-icons/fa";

// export default function DonorCTA() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="px-4 py-8 sm:px-6 lg:px-8">
//       <motion.div
//         initial={reduceMotion ? false : { opacity: 0, y: 35 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="relative mx-auto max-w-7xl"
//       >
//         <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-5 py-8 shadow-xl shadow-red-200/50 sm:px-10 sm:py-9">

//           {/* Animated Background Glow */}
//           <motion.div
//             animate={reduceMotion ? {} : {
//               x: [0, 35, 0],
//               y: [0, 20, 0],
//               scale: [1, 1.2, 1],
//             }}
//             transition={{
//               duration: 7,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
//           />

//           <motion.div
//             animate={reduceMotion ? {} : {
//               x: [0, -30, 0],
//               y: [0, -15, 0],
//               scale: [1, 1.3, 1],
//             }}
//             transition={{
//               duration: 8,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-rose-300/20 blur-3xl"
//           />

//           {/* Left Wave */}
//           <motion.svg
//             animate={reduceMotion ? {} : { x: [0, 8, 0] }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="pointer-events-none absolute left-0 top-0 h-full w-24 text-white/20 sm:w-36"
//             viewBox="0 0 100 300"
//             preserveAspectRatio="none"
//             fill="none"
//           >
//             <path
//               d="M0 0 C100 60 10 100 65 150 C110 210 15 250 0 300"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               d="M0 0 C65 50 0 110 45 150 C85 210 10 250 0 300"
//               stroke="currentColor"
//               strokeWidth="1.5"
//             />
//           </motion.svg>

//           {/* Right Wave */}
//           <motion.svg
//             animate={reduceMotion ? {} : { x: [0, -8, 0] }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="pointer-events-none absolute right-0 top-0 h-full w-28 rotate-180 text-white/20 sm:w-40"
//             viewBox="0 0 100 300"
//             preserveAspectRatio="none"
//             fill="none"
//           >
//             <path
//               d="M0 0 C100 60 10 100 65 150 C110 210 15 250 0 300"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               d="M0 0 C65 50 0 110 45 150 C85 210 10 250 0 300"
//               stroke="currentColor"
//               strokeWidth="1.5"
//             />
//           </motion.svg>

//           {/* Watermark Icon */}
//           <motion.div
//             animate={reduceMotion ? {} : {
//               rotate: [0, 12, 0],
//               scale: [1, 1.08, 1],
//             }}
//             transition={{
//               duration: 6,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="pointer-events-none absolute -right-3 bottom-0"
//           >
//             <FaTint className="text-8xl text-white/[0.10] sm:text-9xl" />
//           </motion.div>

//           {/* Main Content */}
//           <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

//             {/* Heading */}
//             <div className="max-w-xl">

//               <motion.div
//                 initial={reduceMotion ? false : { opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.7, delay: 0.2 }}
//                 className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 backdrop-blur-md"
//               >
//                 <motion.span
//                   animate={reduceMotion ? {} : { scale: [1, 1.5, 1] }}
//                   transition={{
//                     duration: 1.5,
//                     repeat: Infinity,
//                   }}
//                   className="h-1.5 w-1.5 rounded-full bg-white"
//                 />

//                 <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-white">
//                   Be A Part Of Our Story
//                 </span>
//               </motion.div>

//               <h2 className="text-xl font-black leading-tight text-white sm:text-3xl">
//                 Every Drop Matters.
//                 <span className="ml-1 text-red-100">
//                   Be A Lifesaver.
//                 </span>
//               </h2>

//               <p className="mt-2 max-w-lg text-xs leading-6 text-white/85 sm:text-sm">
//                 Your small act of kindness can give someone another chance
//                 at life. Join our blood donor community today.
//               </p>

//             </div>

//             {/* CTA Button */}
//             <motion.div
//               initial={reduceMotion ? false : { opacity: 0, x: 25 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.35 }}
//               className="relative shrink-0"
//             >
//               <Link
//                 href="/donor-registration"
//                 className="group/btn inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-xs font-extrabold text-red-700 shadow-lg shadow-red-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-red-50 hover:shadow-xl active:scale-95"
//               >
//                 <FaHeart className="text-sm transition-transform duration-300 group-hover/btn:scale-125" />

//                 Become A Donor

//                 <FaArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
//               </Link>

//               <p className="mt-2 text-center text-[9px] font-semibold tracking-wide text-white/80">
//                 Donate Blood <span className="mx-1">•</span> Save Lives
//               </p>
//             </motion.div>

//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }




"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FaTint, FaHeart, FaArrowRight } from "react-icons/fa";

export default function DonorCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="px-4 pb-9 pt-3 sm:px-6 lg:px-8">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl"
      >
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-4 py-5 shadow-lg shadow-red-200/40 sm:px-7 sm:py-6">

          {/* Animated Glow */}
          <motion.div
            animate={reduceMotion ? {} : { x: [0, 20, 0], y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-white/15 blur-3xl"
          />

          {/* Left Wave */}
          <motion.svg
            animate={reduceMotion ? {} : { x: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="pointer-events-none absolute left-0 top-0 h-full w-16 text-white/20 sm:w-24"
            viewBox="0 0 100 300"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 0 C100 60 10 100 65 150 C110 210 15 250 0 300"
              stroke="currentColor"
              strokeWidth="2"
            />
          </motion.svg>

          {/* Right Wave */}
          <motion.svg
            animate={reduceMotion ? {} : { x: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="pointer-events-none absolute right-0 top-0 h-full w-16 rotate-180 text-white/20 sm:w-24"
            viewBox="0 0 100 300"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 0 C100 60 10 100 65 150 C110 210 15 250 0 300"
              stroke="currentColor"
              strokeWidth="2"
            />
          </motion.svg>

          {/* Watermark */}
          <motion.div
            animate={reduceMotion ? {} : { rotate: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="pointer-events-none absolute -right-1 bottom-0"
          >
            <FaTint className="text-6xl text-white/[0.10] sm:text-7xl" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">

            <div className="max-w-xl">

              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-2.5 py-1 backdrop-blur-sm">
                <motion.span
                  animate={reduceMotion ? {} : { scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="h-1.5 w-1.5 rounded-full bg-white"
                />
                <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-white">
                  Be A Part Of Our Story
                </span>
              </div>

              <h2 className="text-lg font-black leading-tight text-white sm:text-2xl">
                Every Drop Matters.
                <span className="ml-1 text-red-100">
                  Be A Lifesaver.
                </span>
              </h2>

              <p className="mt-1.5 max-w-lg text-[11px] leading-5 text-white/85 sm:text-xs">
                Your small act of kindness can give someone another chance
                at life. Join our blood donor community today.
              </p>
            </div>

            {/* Compact Button */}
            <div className="relative shrink-0">
              <Link
                href="/donor-registration"
                className="group/btn inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[11px] font-extrabold text-red-700 shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-50 hover:shadow-lg active:scale-95"
              >
                <FaHeart className="text-xs transition-transform group-hover/btn:scale-125" />
                Become A Donor
                <FaArrowRight className="text-[10px] transition-transform group-hover/btn:translate-x-1" />
              </Link>

              <p className="mt-1.5 text-center text-[8px] font-semibold text-white/80">
                Donate Blood • Save Lives
              </p>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}

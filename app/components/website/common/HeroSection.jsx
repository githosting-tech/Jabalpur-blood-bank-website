
// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   FaHeart,
//   FaHome,
//   FaChevronRight,
//   FaTint,
//   FaHeartbeat,
// } from "react-icons/fa";

// const HeroSection = ({
//   title,
//   highlight,
//   description,
//   breadcrumb = "Home",
//   icon: Icon = FaHeart,
// }) => {
//   const reduceMotion = useReducedMotion();

//   const floating = reduceMotion
//     ? {}
//     : {
//         animate: {
//           y: [0, -18, 0],
//           opacity: [0.4, 0.8, 0.4],
//         },
//         transition: {
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         },
//       };

//   return (
//     <section className="relative isolate overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-700">

//       {/* Animated Gradient Background */}
//       <motion.div
//         className="absolute inset-0 -z-10 bg-gradient-to-r from-red-950/20 via-rose-500/20 to-red-950/20"
//         animate={
//           reduceMotion
//             ? {}
//             : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
//         }
//         transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
//         style={{ backgroundSize: "200% 200%" }}
//       />

//       {/* Background Glow */}
//       <div className="absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
//       <div className="absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />
//       <div className="absolute right-1/3 top-1/2 -z-10 h-52 w-52 rounded-full bg-pink-400/10 blur-3xl" />

//       {/* Floating Blood Drops */}
//       {!reduceMotion && (
//         <>
//           <motion.div
//             className="absolute right-[12%] top-[18%] text-red-200/20"
//             {...floating}
//           >
//             <FaTint size={65} />
//           </motion.div>

//           <motion.div
//             className="absolute right-[28%] bottom-[15%] text-rose-200/20"
//             animate={{ y: [0, 20, 0], rotate: [0, 15, 0] }}
//             transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <FaTint size={35} />
//           </motion.div>

//           <motion.div
//             className="absolute right-[45%] top-[15%] text-white/10"
//             animate={{ y: [0, -15, 0], scale: [1, 1.2, 1] }}
//             transition={{ duration: 6, repeat: Infinity }}
//           >
//             <FaTint size={24} />
//           </motion.div>
//         </>
//       )}

//       {/* Main Content */}
//       <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">

//         {/* Breadcrumb */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: -12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="mb-7 flex items-center gap-2 text-xs font-medium text-red-100"
//         >
//           <Link
//             href="/"
//             className="flex items-center gap-2 transition hover:text-white"
//           >
//             <FaHome size={13} />
//             Home
//           </Link>

//           <FaChevronRight size={10} />

//           <span className="text-white">{breadcrumb}</span>
//         </motion.div>

//         <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">

//           {/* Left Content */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="max-w-2xl"
//           >
//             {/* Badge */}
//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
//               <motion.span
//                 animate={reduceMotion ? {} : { scale: [1, 1.3, 1] }}
//                 transition={{ duration: 1.5, repeat: Infinity }}
//               >
//                 <Icon size={14} />
//               </motion.span>
//               {breadcrumb.toUpperCase()}
//             </div>

//             {/* Heading */}
//             <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
//               {title}
//               <span className="mt-1 block bg-gradient-to-r from-red-200 via-rose-100 to-white bg-clip-text text-transparent">
//                 {highlight}
//               </span>
//             </h1>

//             {/* Description */}
//             <p className="mt-5 max-w-xl text-sm leading-7 text-red-100 md:text-base">
//               {description}
//             </p>
//           </motion.div>

//           {/* Right Animated Heartbeat */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative hidden h-48 w-48 shrink-0 items-center justify-center md:flex"
//           >
//             {!reduceMotion && (
//               <>
//                 <motion.div
//                   className="absolute inset-0 rounded-full border border-white/20"
//                   animate={{ scale: [1, 1.25], opacity: [0.5, 0] }}
//                   transition={{ duration: 2.5, repeat: Infinity }}
//                 />

//                 <motion.div
//                   className="absolute inset-5 rounded-full border border-rose-200/30"
//                   animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
//                   transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
//                 />
//               </>
//             )}

//             <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-2xl shadow-red-950/30 backdrop-blur-lg">
//               <motion.div
//                 animate={reduceMotion ? {} : { scale: [1, 1.12, 1] }}
//                 transition={{ duration: 1.3, repeat: Infinity }}
//               >
//                 <FaHeartbeat size={62} />
//               </motion.div>
//             </div>
//           </motion.div>

//         </div>
//       </div>

//       {/* Bottom Gradient Line */}
//       {/* <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-red-200/70 to-transparent" /> */}

//     </section>
//   );
// };

// export default HeroSection;




// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";

// import {
//   FaHeart,
//   FaHome,
//   FaChevronRight,
//   FaTint,
// } from "react-icons/fa";

// const HeroSection = ({
//   title,
//   highlight,
//   description,
//   breadcrumb = "Home",
//   icon: Icon = FaHeart,
// }) => {
//   const reduceMotion = useReducedMotion();

//   // Floating Blood Drops
//   const bloodDrops = [
//     { left: "8%", top: "18%", size: 24, duration: 5, delay: 0 },
//     { left: "22%", top: "65%", size: 17, duration: 7, delay: 1 },
//     { left: "42%", top: "25%", size: 30, duration: 6, delay: 2 },
//     { left: "60%", top: "70%", size: 20, duration: 8, delay: 0.5 },
//     { left: "76%", top: "20%", size: 26, duration: 6, delay: 1.5 },
//     { left: "91%", top: "60%", size: 18, duration: 7, delay: 2.5 },
//   ];

//   const containerVariants = {
//     hidden: {},
//     visible: {
//       transition: { staggerChildren: 0.12 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.7,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   return (
//     <section className="relative isolate overflow-hidden bg-gradient-to-r from-red-600  via-red-600 to-rose-600 text-white">

//       {/* Animated Gradient Background */}
//       <motion.div
//         className="absolute inset-0 -z-10 bg-gradient-to-r from-red-950/20 via-rose-500/20 to-red-950/20"
//         animate={
//           reduceMotion
//             ? {}
//             : {
//                 backgroundPosition: [
//                   "0% 50%",
//                   "100% 50%",
//                   "0% 50%",
//                 ],
//               }
//         }
//         transition={{
//           duration: 12,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         style={{ backgroundSize: "200% 200%" }}
//       />

//       {/* Background Glow */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   x: [0, 35, 0],
//                   y: [0, -20, 0],
//                   scale: [1, 1.15, 1],
//                 }
//           }
//           transition={{
//             duration: 13,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-rose-400/20 blur-[100px]"
//         />

//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   x: [0, -30, 0],
//                   y: [0, 25, 0],
//                 }
//           }
//           transition={{
//             duration: 15,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-red-400/20 blur-[100px]"
//         />

//         <div className="absolute right-1/3 top-1/2 h-52 w-52 rounded-full bg-pink-400/10 blur-3xl" />

//       </div>

//       {/* Animated Blood Drops */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

//         {bloodDrops.map((drop, index) => (
//           <motion.div
//             key={index}
//             className="absolute text-red-200/20"
//             style={{
//               left: drop.left,
//               top: drop.top,
//             }}
//             animate={
//               reduceMotion
//                 ? {}
//                 : {
//                     y: [0, -25, 10, 0],
//                     x: [0, 8, -5, 0],
//                     opacity: [0.15, 0.5, 0.25, 0.15],
//                     scale: [1, 1.2, 0.9, 1],
//                     rotate: [0, 12, -8, 0],
//                   }
//             }
//             transition={{
//               duration: drop.duration,
//               delay: drop.delay,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <FaTint size={drop.size} />
//           </motion.div>
//         ))}

//       </div>

//       {/* Main Content */}
//       <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">

//         {/* Breadcrumb */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: -12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="mb-7 flex items-center gap-2 text-xs font-medium text-red-100"
//         >
//           <Link
//             href="/"
//             className="flex items-center gap-2 transition-colors duration-300 hover:text-white"
//           >
//             <FaHome size={13} />
//             Home
//           </Link>

//           <FaChevronRight size={10} className="text-red-200/70" />

//           <span className="text-white">
//             {breadcrumb}
//           </span>
//         </motion.div>

//         {/* Content Layout */}
//         <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">

//           {/* Left Content */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={containerVariants}
//             className="relative z-10 max-w-2xl"
//           >

//             {/* Badge */}
//             <motion.div variants={itemVariants}>
//               <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">

//                 <motion.span
//                   animate={
//                     reduceMotion
//                       ? {}
//                       : { scale: [1, 1.3, 1] }
//                   }
//                   transition={{
//                     duration: 1.5,
//                     repeat: Infinity,
//                   }}
//                 >
//                   <Icon size={14} />
//                 </motion.span>

//                 {breadcrumb.toUpperCase()}
//               </div>
//             </motion.div>

//             {/* Heading */}
//             <motion.h1
//               variants={itemVariants}
//               className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
//             >
//               {title}

//               <span className="mt-1 block bg-gradient-to-r from-red-200 via-rose-100 to-white bg-clip-text text-transparent">
//                 {highlight}
//               </span>
//             </motion.h1>

//             {/* Description */}
//             <motion.p
//               variants={itemVariants}
//               className="mt-5 max-w-xl text-sm leading-7 text-red-100 md:text-base"
//             >
//               {description}
//             </motion.p>

//             {/* Bottom Accent */}
//             <motion.div
//               variants={itemVariants}
//               className="mt-6 flex items-center gap-2"
//             >
//               {/* <span className="h-1 w-10 rounded-full bg-gradient-to-r from-red-200 to-rose-300" />
//               <span className="h-1 w-3 rounded-full bg-white/40" />
//               <span className="h-1 w-1 rounded-full bg-white/20" /> */}
//             </motion.div>

//           </motion.div>

//         </div>
//       </div>

//       {/* Footer Style Bottom Wave */}
//       <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-[65px] w-full overflow-hidden sm:h-[85px]">

//         <svg
//           className="absolute bottom-0 h-full w-full"
//           viewBox="0 0 1440 120"
//           preserveAspectRatio="none"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >

//           <path
//             d="M0 40 C100 80 160 5 260 28 C350 48 400 0 490 20 C590 45 640 72 740 40 C840 8 910 12 1000 38 C1100 68 1160 0 1250 22 C1340 45 1390 10 1440 28 L1440 120 L0 120 Z"
//             fill="#ffffff"
//             opacity="0.55"
//           />

//           <path
//             d="M0 58 C100 90 170 25 270 42 C370 60 410 12 500 32 C600 52 660 80 760 50 C860 20 920 22 1010 48 C1110 78 1170 15 1260 36 C1350 58 1400 24 1440 42 L1440 120 L0 120 Z"
//             fill="#fff"
//             opacity="0.65"
//           />

//           <path
//             d="M0 75 C110 100 180 48 280 58 C380 70 430 28 520 45 C620 65 680 88 780 65 C880 40 950 40 1040 62 C1140 88 1200 38 1290 52 C1370 65 1410 42 1440 54 L1440 120 L0 120 Z"
//             fill="#fff"
//           />

//         </svg>

//       </div>

//     </section>
//   );
// };

// export default HeroSection;



"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaHeart,
  FaHome,
  FaChevronRight,
  FaTint,
} from "react-icons/fa";

const HeroSection = ({
  title,
  highlight,
  description,
  breadcrumb = "Home",
  icon: Icon = FaHeart,
  image,
}) => {
  const reduceMotion = useReducedMotion();

  // Floating Blood Drops
  const bloodDrops = [
    { left: "8%", top: "18%", size: 24, duration: 5, delay: 0 },
    { left: "22%", top: "65%", size: 17, duration: 7, delay: 1 },
    { left: "42%", top: "25%", size: 30, duration: 6, delay: 2 },
    { left: "60%", top: "70%", size: 20, duration: 8, delay: 0.5 },
    { left: "76%", top: "20%", size: 26, duration: 6, delay: 1.5 },
    { left: "91%", top: "60%", size: 18, duration: 7, delay: 2.5 },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-white">

      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-red-950/20 via-rose-500/20 to-red-950/20"
        animate={
          reduceMotion
            ? {}
            : {
                backgroundPosition: [
                  "0% 50%",
                  "100% 50%",
                  "0% 50%",
                ],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 35, 0],
                  y: [0, -20, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-rose-400/20 blur-[100px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -30, 0],
                  y: [0, 25, 0],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-red-400/20 blur-[100px]"
        />

        <div className="absolute right-1/3 top-1/2 h-52 w-52 rounded-full bg-pink-400/10 blur-3xl" />

      </div>

      {/* Animated Blood Drops */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {bloodDrops.map((drop, index) => (
          <motion.div
            key={index}
            className="absolute text-red-200/20"
            style={{
              left: drop.left,
              top: drop.top,
            }}
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -25, 10, 0],
                    x: [0, 8, -5, 0],
                    opacity: [0.15, 0.5, 0.25, 0.15],
                    scale: [1, 1.2, 0.9, 1],
                    rotate: [0, 12, -8, 0],
                  }
            }
            transition={{
              duration: drop.duration,
              delay: drop.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaTint size={drop.size} />
          </motion.div>
        ))}

      </div>

      {/* RIGHT SIDE IMAGE - DESKTOP */}
      {image && (
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 1.04 }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="absolute inset-y-0 right-0 hidden w-[64%] overflow-hidden md:block"
        >

          <img
            src={image}
            alt={breadcrumb}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Image Blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-600/35 to-transparent" />

        </motion.div>
      )}

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">

        {/* Breadcrumb */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 mb-7 flex items-center gap-2 text-xs font-medium text-red-100"
        >
          <Link
            href="/"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-white"
          >
            <FaHome size={13} />
            Home
          </Link>

          <FaChevronRight size={10} className="text-red-200/70" />

          <span className="text-white">
            {breadcrumb}
          </span>
        </motion.div>

        {/* Content Layout */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-10 md:min-h-[300px] md:flex-row md:items-center">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="relative z-20 max-w-[46%] min-w-[340px]"
          >

            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">

                <motion.span
                  animate={
                    reduceMotion
                      ? {}
                      : { scale: [1, 1.3, 1] }
                  }
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                >
                  <Icon size={14} />
                </motion.span>

                {breadcrumb.toUpperCase()}
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              {title}

              <span className="mt-1 block bg-gradient-to-r from-red-200 via-rose-100 to-white bg-clip-text text-transparent">
                {highlight}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-sm leading-7 text-red-100 md:text-base"
            >
              {description}
            </motion.p>

            {/* Bottom Accent */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center gap-2"
            >
              {/* Existing accent */}
            </motion.div>

          </motion.div>

        </div>
      </div>

      {/* MOBILE IMAGE */}
      {image && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-5 mb-20 h-[220px] overflow-hidden rounded-xl shadow-xl md:hidden"
        >
          <img
            src={image}
            alt={breadcrumb}
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 to-transparent" />
        </motion.div>
      )}

      {/* Footer Style Bottom Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-[65px] w-full overflow-hidden sm:h-[85px]">

        <svg
          className="absolute bottom-0 h-full w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >

          <path
            d="M0 40 C100 80 160 5 260 28 C350 48 400 0 490 20 C590 45 640 72 740 40 C840 8 910 12 1000 38 C1100 68 1160 0 1250 22 C1340 45 1390 10 1440 28 L1440 120 L0 120 Z"
            fill="#ffffff"
            opacity="0.55"
          />

          <path
            d="M0 58 C100 90 170 25 270 42 C370 60 410 12 500 32 C600 52 660 80 760 50 C860 20 920 22 1010 48 C1110 78 1170 15 1260 36 C1350 58 1400 24 1440 42 L1440 120 L0 120 Z"
            fill="#fff"
            opacity="0.65"
          />

          <path
            d="M0 75 C110 100 180 48 280 58 C380 70 430 28 520 45 C620 65 680 88 780 65 C880 40 950 40 1040 62 C1140 88 1200 38 1290 52 C1370 65 1410 42 1440 54 L1440 120 L0 120 Z"
            fill="#fff"
          />

        </svg>

      </div>

    </section>
  );
};

export default HeroSection;



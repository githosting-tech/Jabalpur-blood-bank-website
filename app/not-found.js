
// "use client";

// import Link from "next/link";
// import { Home, ArrowLeft, SearchX } from "lucide-react";

// export default function NotFound() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 via-white to-rose-50 px-4">
//       <div className="w-full max-w-lg text-center">

//         {/* 404 Icon */}
//         <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-xl shadow-red-200">
//           <SearchX size={48} />
//         </div>

//         {/* 404 Text */}
//         <h1 className="text-8xl font-black tracking-tight text-red-600">
//           404
//         </h1>

//         <h2 className="mt-4 text-2xl font-bold text-gray-900">
//           Page Not Found!
//         </h2>

//         <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
//           Sorry, the page you are looking for doesn't exist,
//           has been moved, or is temporarily unavailable.
//         </p>

//         {/* Buttons */}
//         <div className="mt-8 flex flex-wrap justify-center gap-3">

//           <Link
//             href="/"
//             className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:shadow-xl"
//           >
//             <Home size={18} />
//             Back to Home
//           </Link>

//           <button
//             onClick={() => window.history.back()}
//             className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
//           >
//             <ArrowLeft size={18} />
//             Go Back
//           </button>

//         </div>

//         <p className="mt-10 text-xs font-medium text-gray-400">
//           © {new Date().getFullYear()} Jabalpur Blood Bank
//         </p>

//       </div>
//     </div>
//   );
// }





// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   Home,
//   ArrowLeft,
//   Droplet,
//   HeartPulse,
//   Activity,
//   Heart,
//   SearchX,
// } from "lucide-react";

// const bloodCells = [
//   { x: "7%", y: "15%", size: 22, delay: 0 },
//   { x: "88%", y: "12%", size: 30, delay: 1 },
//   { x: "15%", y: "72%", size: 17, delay: 1.5 },
//   { x: "82%", y: "75%", size: 24, delay: 0.5 },
//   { x: "48%", y: "8%", size: 15, delay: 2 },
//   { x: "94%", y: "45%", size: 19, delay: 1.2 },
//   { x: "4%", y: "48%", size: 25, delay: 2.2 },
//   { x: "65%", y: "88%", size: 18, delay: 1.8 },
// ];

// export default function NotFound() {
//   return (
//     <main className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-700 via-rose-600 to-pink-600 px-4 py-3">

//       {/* Background Gradient Glow */}
//       <motion.div
//         animate={{
//           scale: [1, 1.3, 1],
//           opacity: [0.15, 0.35, 0.15],
//         }}
//         transition={{ duration: 8, repeat: Infinity }}
//         className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-pink-300 blur-[100px]"
//       />

//       <motion.div
//         animate={{
//           scale: [1.2, 1, 1.2],
//           opacity: [0.15, 0.4, 0.15],
//         }}
//         transition={{ duration: 9, repeat: Infinity }}
//         className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-red-300 blur-[100px]"
//       />

//       {/* Floating Blood Drops */}
//       {bloodCells.map((cell, index) => (
//         <motion.div
//           key={index}
//           className="pointer-events-none absolute text-white/20"
//           style={{
//             left: cell.x,
//             top: cell.y,
//           }}
//           animate={{
//             y: [0, -35, 0],
//             rotate: [0, 180, 360],
//             opacity: [0.15, 0.6, 0.15],
//           }}
//           transition={{
//             duration: 5 + index,
//             delay: cell.delay,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         >
//           <Droplet size={cell.size} fill="currentColor" />
//         </motion.div>
//       ))}

//       {/* Decorative Circles */}
//       <div className="pointer-events-none absolute left-[12%] top-[20%] h-40 w-40 rounded-full border border-white/10" />
//       <div className="pointer-events-none absolute bottom-[12%] right-[10%] h-56 w-56 rounded-full border border-white/10" />

//       {/* Main Content */}
//       <div className="relative z-10 flex max-h-full w-full max-w-3xl flex-col items-center justify-center overflow-y-auto text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

//         {/* Brand Badge */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 py-2 shadow-lg backdrop-blur-xl"
//         >
//           <motion.span
//             animate={{ scale: [1, 1.3, 1] }}
//             transition={{ duration: 1.2, repeat: Infinity }}
//           >
//             <HeartPulse size={19} className="text-white" />
//           </motion.span>

//           <span className="text-xs font-bold uppercase tracking-[2px] text-white">
//             Jabalpur Blood Bank
//           </span>
//         </motion.div>

//         {/* Animated Blood Drop */}
//         <div className="relative mx-auto mb-2 flex h-28 w-28 items-center justify-center">

//           {/* Pulse Rings */}
//           {[1, 2, 3].map((item) => (
//             <motion.div
//               key={item}
//               className="absolute inset-0 rounded-full border border-white/50"
//               initial={{ scale: 0.65, opacity: 0 }}
//               animate={{
//                 scale: [0.65, 1.5],
//                 opacity: [0.7, 0],
//               }}
//               transition={{
//                 duration: 3,
//                 delay: item * 0.8,
//                 repeat: Infinity,
//                 ease: "easeOut",
//               }}
//             />
//           ))}

//           <motion.div
//             animate={{
//               y: [0, -10, 0],
//               scale: [1, 1.06, 1],
//             }}
//             transition={{
//               duration: 2.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="relative flex h-20 w-20 items-center justify-center rounded-[28px] border border-white/30 bg-white/20 text-white shadow-2xl backdrop-blur-xl"
//           >
//             <Droplet size={48} fill="white" strokeWidth={1.5} />

//             <motion.span
//               animate={{ opacity: [0.2, 0.9, 0.2] }}
//               transition={{ duration: 2, repeat: Infinity }}
//               className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full bg-white"
//             />
//           </motion.div>
//         </div>

//         {/* 404 Number */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.6 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8, type: "spring" }}
//         >
//           <h1 className="bg-gradient-to-b from-white via-white to-pink-200 bg-clip-text text-[100px] font-black leading-none tracking-tighter text-transparent drop-shadow-2xl sm:text-[145px]">
//             404
//           </h1>

//           <motion.div
//             animate={{ width: ["80px", "150px", "80px"] }}
//             transition={{ duration: 3, repeat: Infinity }}
//             className="mx-auto mt-2 h-1 rounded-full bg-white"
//           />
//         </motion.div>

//         {/* Page Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.7 }}
//         >
//           <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
//             Oops! Page Not Found
//           </h2>

//           <p className="mx-auto mt-3 max-w-md px-2 text-sm leading-6 text-white/85 sm:text-base">
//             Looks like this page has gone missing. Don't worry,
//             our mission to save lives is still running smoothly.
//             Let's get you back on the right track!
//           </p>
//         </motion.div>

//         {/* Action Buttons */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6, duration: 0.7 }}
//           className="mt-6 flex w-full flex-col justify-center gap-3 px-4 sm:w-auto sm:flex-row sm:px-0"
//         >
//           <Link
//             href="/"
//             className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-red-600 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-pink-50 hover:shadow-2xl"
//           >
//             <Home size={18} />
//             Back to Home

//             <motion.span
//               animate={{ x: [0, 4, 0] }}
//               transition={{ duration: 1.5, repeat: Infinity }}
//             >
//               →
//             </motion.span>
//           </Link>

//           <button
//             onClick={() => window.history.back()}
//             className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3 text-sm font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
//           >
//             <ArrowLeft size={18} />
//             Go Back
//           </button>
//         </motion.div>

//         {/* Footer */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1 }}
//           className="mt-6"
//         >
//           <div className="mb-2 flex items-center justify-center gap-2 text-white">
//             <Activity size={17} />

//             <span className="text-xs font-bold uppercase tracking-[2px]">
//               Every Drop Counts
//             </span>

//             <Heart size={15} fill="currentColor" />
//           </div>

//           <p className="text-[11px] font-medium text-white/65">
//             © {new Date().getFullYear()} Jabalpur Blood Bank. All Rights Reserved.
//           </p>
//         </motion.div>

//       </div>
//     </main>
//   );
// }



"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home,
  ArrowLeft,
  Droplet,
  HeartPulse,
  Activity,
  Heart,
  SearchX,
} from "lucide-react";

const bloodCells = [
  { x: "7%", y: "15%", size: 22, delay: 0 },
  { x: "88%", y: "12%", size: 30, delay: 1 },
  { x: "15%", y: "72%", size: 17, delay: 1.5 },
  { x: "82%", y: "75%", size: 24, delay: 0.5 },
  { x: "48%", y: "8%", size: 15, delay: 2 },
  { x: "94%", y: "45%", size: 19, delay: 1.2 },
  { x: "4%", y: "48%", size: 25, delay: 2.2 },
  { x: "65%", y: "88%", size: 18, delay: 1.8 },
];

export default function NotFound() {
  return (
    <main className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 px-4 py-3">

      {/* Soft Pink Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-pink-200/80 blur-[100px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 9, repeat: Infinity }}
        className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-rose-200/80 blur-[100px]"
      />

      {/* Floating Blood Drops */}
      {bloodCells.map((cell, index) => (
        <motion.div
          key={index}
          className="pointer-events-none absolute text-red-500/20"
          style={{
            left: cell.x,
            top: cell.y,
          }}
          animate={{
            y: [0, -35, 0],
            rotate: [0, 180, 360],
            opacity: [0.15, 0.55, 0.15],
          }}
          transition={{
            duration: 5 + index,
            delay: cell.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Droplet size={cell.size} fill="currentColor" />
        </motion.div>
      ))}

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute left-[12%] top-[20%] h-40 w-40 rounded-full border border-rose-200/60" />
      <div className="pointer-events-none absolute bottom-[12%] right-[10%] h-56 w-56 rounded-full border border-pink-200/60" />

      {/* Main Content */}
      <div className="relative z-10 flex max-h-full w-full max-w-3xl flex-col items-center justify-center overflow-y-auto text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {/* Brand Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white/80 px-5 py-2 shadow-md shadow-rose-100 backdrop-blur-xl"
        >
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <HeartPulse size={19} className="text-red-600" />
          </motion.span>

          <span className="text-xs font-bold uppercase tracking-[2px] text-red-600">
            Jabalpur Blood Bank
          </span>
        </motion.div>

        {/* Animated Blood Drop */}
        <div className="relative mx-auto mb-2 flex h-28 w-28 items-center justify-center">

          {/* Pulse Rings */}
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              className="absolute inset-0 rounded-full border border-red-300/60"
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{
                scale: [0.65, 1.5],
                opacity: [0.7, 0],
              }}
              transition={{
                duration: 3,
                delay: item * 0.8,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}

          <motion.div
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-20 w-20 items-center justify-center rounded-[28px] border border-red-100 bg-gradient-to-br from-red-500 to-rose-500 text-white shadow-xl shadow-red-200/60"
          >
            <Droplet size={48} fill="white" strokeWidth={1.5} />

            <motion.span
              animate={{ opacity: [0.2, 0.9, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full bg-white"
            />
          </motion.div>
        </div>

        {/* 404 Number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <h1 className="bg-gradient-to-b from-red-500 via-red-600 to-rose-500 bg-clip-text text-[100px] font-black leading-none tracking-tighter text-transparent drop-shadow-sm sm:text-[145px]">
            404
          </h1>

          <motion.div
            animate={{ width: ["80px", "150px", "80px"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mx-auto mt-2 h-1 rounded-full bg-gradient-to-r from-red-500 to-pink-400"
          />
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Oops! Page Not Found
          </h2>

          <p className="mx-auto mt-3 max-w-md px-2 text-sm leading-6 text-gray-500 sm:text-base">
            Looks like this page has gone missing. Don't worry,
            our mission to save lives is still running smoothly.
            Let's get you back on the right track!
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-6 flex w-full flex-col justify-center gap-3 px-4 sm:w-auto sm:flex-row sm:px-0"
        >
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <Home size={18} />
            Back to Home

            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white/80 px-7 py-3 text-sm font-bold text-red-600 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6"
        >
          <div className="mb-2 flex items-center justify-center gap-2 text-red-500">
            <Activity size={17} />

            <span className="text-xs font-bold uppercase tracking-[2px]">
              Every Drop Counts
            </span>

            <Heart size={15} fill="currentColor" />
          </div>

          <p className="text-[11px] font-medium text-gray-400">
            © {new Date().getFullYear()} Jabalpur Blood Bank. All Rights Reserved.
          </p>
        </motion.div>

      </div>
    </main>
  );
}

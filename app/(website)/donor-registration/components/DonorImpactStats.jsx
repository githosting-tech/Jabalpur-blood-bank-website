// "use client";

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   FaHeart,
//   FaUsers,
//   FaHospital,
//   FaTint,
// } from "react-icons/fa";

// const stats = [
//   { value: "12K+", label: "Lives Supported", icon: FaHeart },
//   { value: "8.5K+", label: "Registered Donors", icon: FaUsers },
//   { value: "25+", label: "Partner Hospitals", icon: FaHospital },
//   { value: "40+", label: "Years of Service", icon: FaTint },
// ];

// export default function DonorImpactStats() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative z-10 mx-auto -mt-7 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
//       <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
//         {stats.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <motion.div
//               key={item.label}
//               initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, delay: index * 0.08 }}
//               whileHover={reduceMotion ? {} : { y: -5, scale: 1.02 }}
//               className="group rounded-2xl border border-red-100 bg-white p-4 shadow-[0_12px_35px_-20px_rgba(190,24,40,0.28)] transition-all hover:border-red-200 hover:shadow-lg hover:shadow-red-100 sm:p-5"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-red-600 to-rose-600 text-white shadow-md shadow-red-200 sm:h-11 sm:w-11">
//                   <Icon className="text-lg" />
//                 </div>

//                 <div className="min-w-0">
//                   <p className="text-xl font-black leading-none text-red-700 sm:text-2xl">
//                     {item.value}
//                   </p>

//                   <p className="mt-1.5 text-[10px] font-semibold leading-snug text-slate-500 sm:text-xs">
//                     {item.label}
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }



"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaHeart,
  FaUsers,
  FaHospital,
  FaTint,
} from "react-icons/fa";

const stats = [
  { value: "12K+", label: "Lives Supported", icon: FaHeart },
  { value: "8.5K+", label: "Registered Donors", icon: FaUsers },
  { value: "25+", label: "Partner Hospitals", icon: FaHospital },
  { value: "40+", label: "Years of Service", icon: FaTint },
];

export default function DonorImpactStats() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative z-10 mx-auto -mt-7 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20, rotateX: 8 }
              }
              animate={
                reduceMotion
                  ? {}
                  : { opacity: 1, y: 0, rotateX: 0 }
              }
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                reduceMotion
                  ? {}
                  : {
                      y: -7,
                      scale: 1.035,
                      rotateX: 4,
                      rotateY: -3,
                      transition: { duration: 0.3 },
                    }
              }
              whileTap={reduceMotion ? {} : { scale: 0.98 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative isolate overflow-hidden rounded-2xl border border-rose-100/90 bg-gradient-to-br from-white via-rose-50/80 to-red-50/70 p-4 shadow-[0_10px_30px_-18px_rgba(225,29,72,0.25)] transition-shadow duration-300 hover:border-red-200 hover:shadow-[0_20px_40px_-18px_rgba(225,29,72,0.32)] sm:p-5"
            >
              {/* Watermark Icon */}
              <Icon className="pointer-events-none absolute -right-3 -bottom-5 -rotate-12 text-[90px] text-red-500/[0.055] transition-all duration-500 group-hover:rotate-0 group-hover:scale-110 group-hover:text-red-500/[0.10] sm:text-[110px]" />

              {/* Soft Decorative Glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-rose-200/30 blur-3xl transition-all duration-500 group-hover:bg-red-300/40" />

              <div className="relative z-10 flex items-center gap-3">
                {/* Icon Box */}
                <motion.div
                  whileHover={
                    reduceMotion
                      ? {}
                      : { rotate: 8, scale: 1.1 }
                  }
                  transition={{ duration: 0.3 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-gradient-to-br from-red-100 via-rose-100 to-pink-50 text-red-600 shadow-sm shadow-red-100 sm:h-12 sm:w-12"
                >
                  <Icon className="text-lg sm:text-xl" />
                </motion.div>

                {/* Content */}
                <div className="min-w-0">
                  <p className="text-xl font-black leading-none tracking-tight text-red-700 sm:text-2xl">
                    {item.value}
                  </p>

                  <p className="mt-1.5 text-[10px] font-semibold leading-snug text-rose-700/70 sm:text-xs">
                    {item.label}
                  </p>
                </div>
              </div>

           

              {/* Hover Shine */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

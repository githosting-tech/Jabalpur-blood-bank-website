
// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   ArrowUpRight,
//   Activity,
//   HeartPulse,
//   TrendingUp,
//   AlertCircle,
//   Clock3,
// } from "lucide-react";

// const bloodGroups = [
//   { group: "A+", units: 24, status: "Available" },
//   { group: "A-", units: 8, status: "Low Stock" },
//   { group: "B+", units: 32, status: "Available" },
//   { group: "B-", units: 5, status: "Low Stock" },
//   { group: "AB+", units: 18, status: "Available" },
//   { group: "AB-", units: 3, status: "Critical" },
//   { group: "O+", units: 42, status: "Available" },
//   { group: "O-", units: 12, status: "Available" },
// ];

// const statusStyles = {
//   Available: {
//     badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
//     dot: "bg-emerald-500",
//     bar: "bg-emerald-500",
//     width: "w-[85%]",
//   },
//   "Low Stock": {
//     badge: "bg-amber-50 text-amber-700 border-amber-100",
//     dot: "bg-amber-500",
//     bar: "bg-amber-500",
//     width: "w-[40%]",
//   },
//   Critical: {
//     badge: "bg-red-50 text-red-700 border-red-100",
//     dot: "bg-red-500",
//     bar: "bg-red-500",
//     width: "w-[15%]",
//   },
// };

// export default function BloodAvailability() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-red-50/60 py-14 sm:py-16">

//       {/* Background Decoration */}
//       <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-rose-200/30 blur-3xl" />
//       <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-red-200/25 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6">

//         {/* Heading */}
//         <div className="mb-9 flex flex-wrap items-end justify-between gap-5">

//           <div>
//             <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-red-600 shadow-sm">
//               <HeartPulse size={14} />
//               Blood Bank Inventory
//             </div>

//             <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//               Blood <span className="text-red-600">Availability</span>
//             </h2>

            
//           </div>

//           {/* Inventory Status */}
         
//           <button className="btn border-t-pink-300"> 
//             View All
//           </button>
          
//         </div>

//         {/* Blood Group Cards */}
       
// <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">

//   {bloodGroups.map((item, index) => {
//     const style = statusStyles[item.status];

//     return (
//       <motion.div
//         key={item.group}
//         initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.35, delay: index * 0.05 }}
//         className="group rounded-xl border border-rose-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-md"
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
//             <Droplet size={17} />
//           </div>

//           <ArrowUpRight
//             size={15}
//             className="text-slate-300 group-hover:text-red-500"
//           />
//         </div>

//         {/* Blood Group */}
//         <h3 className="mt-3 text-2xl font-extrabold text-slate-800">
//           {item.group}
//         </h3>

//         {/* Units */}
//         <div className="mt-1 flex items-center justify-between">
//           <span className="text-[11px] text-slate-500">
//             Units
//           </span>
//           <span className="text-sm font-bold text-red-600">
//             {item.units}
//           </span>
//         </div>

//         {/* Progress */}
//         <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
//           <div
//             className={`h-full rounded-full ${style.bar}`}
//             style={{
//               width:
//                 item.status === "Available"
//                   ? "85%"
//                   : item.status === "Low Stock"
//                   ? "40%"
//                   : "15%",
//             }}
//           />
//         </div>

//         {/* Status */}
//         <div className="mt-2">
//           <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-bold ${style.badge}`}>
//             <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
//             {item.status}
//           </span>
//         </div>
//       </motion.div>
//     );
//   })}

// </div>

//       </div>
//     </section>
//   );
// }



// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   ArrowUpRight,
//   HeartPulse,
//   Sparkles,
// } from "lucide-react";

// const bloodGroups = [
//   { group: "A+", units: 24, status: "Available" },
//   { group: "A-", units: 8, status: "Low Stock" },
//   { group: "B+", units: 32, status: "Available" },
//   { group: "B-", units: 5, status: "Low Stock" },
//   { group: "AB+", units: 18, status: "Available" },
//   { group: "O-", units: 12, status: "Available" },
// ];

// const statusStyles = {
//   Available: {
//     badge: "bg-emerald-50 text-emerald-700",
//     dot: "bg-emerald-500",
//     bar: "bg-emerald-500",
//     width: "85%",
//   },
//   "Low Stock": {
//     badge: "bg-amber-50 text-amber-700",
//     dot: "bg-amber-500",
//     bar: "bg-amber-500",
//     width: "40%",
//   },
//   Critical: {
//     badge: "bg-red-50 text-red-700",
//     dot: "bg-red-500",
//     bar: "bg-red-500",
//     width: "15%",
//   },
// };

// export default function BloodAvailability() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative isolate overflow-hidden bg-gradient-to-br from-rose-50 via-white to-red-50 py-9 sm:py-12">

//       {/* Background Effects */}
//       <div className="pointer-events-none absolute -left-28 top-10 -z-10 h-60 w-60 rounded-full bg-rose-200/40 blur-[90px]" />
//       <div className="pointer-events-none absolute -right-28 bottom-0 -z-10 h-64 w-64 rounded-full bg-red-200/30 blur-[100px]" />

//       <div className="mx-auto max-w-7xl px-4 sm:px-6">

//         {/* Heading */}
//         <div className="relative mb-7 flex items-center justify-center">

//           <div className="text-center">
//             <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-rose-100 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-red-600 shadow-sm">
//               <HeartPulse size={12} />
//               Blood Bank Inventory
//             </div>

//             <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//               Blood{" "}
//               <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
//                 Availability
//               </span>
//             </h2>

//             <p className="mt-1 text-xs text-slate-500 sm:text-sm">
//               Check available blood groups and stock status
//             </p>
//           </div>

//           {/* View All Right */}
//           <Link
//             href="/blood-availability"
//             className="absolute right-0 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-full border border-red-200 bg-white px-3 py-2 text-[10px] font-bold text-red-600 shadow-sm transition-all hover:border-red-500 hover:bg-red-600 hover:text-white sm:px-4 sm:text-xs"
//           >
//             View All
//             <ArrowUpRight size={14} />
//           </Link>

//         </div>

//         {/* Blood Cards */}
//         <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

//           {bloodGroups.map((item, index) => {
//             const style = statusStyles[item.status];

//             return (
//               <motion.div
//                 key={item.group}
//                 initial={reduceMotion ? false : { opacity: 0, y: 12 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.35, delay: index * 0.06 }}
//                 className="group relative overflow-hidden rounded-xl border border-rose-100 bg-white/95 p-3 shadow-[0_4px_18px_rgba(190,18,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-[0_10px_25px_rgba(190,18,60,0.12)] sm:p-4"
//               >
//                 {/* Top */}
//                 <div className="flex items-center justify-between">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-red-600 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
//                     <Droplet size={17} />
//                   </div>

//                   <ArrowUpRight
//                     size={15}
//                     className="text-slate-300 transition-colors group-hover:text-red-500"
//                   />
//                 </div>

//                 {/* Blood Group */}
//                 <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-800">
//                   {item.group}
//                 </h3>

//                 {/* Units */}
//                 <div className="mt-1 flex items-center justify-between">
//                   <span className="text-[10px] text-slate-500">
//                     Available Units
//                   </span>
//                   <span className="text-sm font-extrabold text-red-600">
//                     {item.units}
//                   </span>
//                 </div>

//                 {/* Progress */}
//                 <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
//                   <motion.div
//                     initial={reduceMotion ? false : { width: 0 }}
//                     whileInView={{ width: style.width }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.8, delay: index * 0.08 }}
//                     className={`h-full rounded-full ${style.bar}`}
//                   />
//                 </div>

//                 {/* Status */}
//                 <div className="mt-2.5">
//                   <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold ${style.badge}`}>
//                     <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
//                     {item.status}
//                   </span>
//                 </div>

//                 {/* Bottom Accent */}
//                 <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-red-500 to-rose-400 transition-all duration-500 group-hover:w-full" />

//               </motion.div>
//             );
//           })}

//         </div>

//       </div>
//     </section>
//   );
// }





"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Droplet,
  ArrowUpRight,
  HeartPulse,
  Activity,
} from "lucide-react";



const bloodGroups = [
  { group: "A+", units: 24, status: "Available" },
  { group: "A-", units: 8, status: "Low Stock" },
  { group: "B+", units: 32, status: "Available" },
  { group: "B-", units: 5, status: "Low Stock" },
  { group: "AB+", units: 18, status: "Available" },
  { group: "AB-", units: 3, status: "Critical" },
  { group: "O+", units: 42, status: "Available" },
  { group: "O-", units: 12, status: "Available" },
];

const statusStyles = {
  Available: {
    badge: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
    width: "85%",
  },
  "Low Stock": {
    badge: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
    bar: "bg-amber-500",
    width: "35%",
  },
  Critical: {
    badge: "bg-red-50 text-red-700",
    dot: "bg-red-500",
    bar: "bg-red-500",
    width: "15%",
  },
};

export default function BloodAvailability() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#f8f9fc] py-9 sm:py-11">

      {/* Ambient Background */}
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-rose-200/50 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-64 w-64 rounded-full bg-red-100/60 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Heading */}
        <div className="mb-7 flex items-end justify-between gap-3">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-red-600">
              <HeartPulse size={13} />
              Blood Bank Inventory
            </div>

            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Blood <span className="text-red-600">Availability</span>
            </h2>

            <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
              Check available blood groups and stock status
            </p>
          </div>

          {/* <Link
            href="/blood-availability"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-200 bg-white px-3 py-2 text-[10px] font-bold text-red-600 shadow-sm transition-all hover:bg-red-600 hover:text-white"
          >
            View All <ArrowUpRight size={13} />
          </Link> */}
        </div>

        {/* 3D Cards */}
      
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-8">

            {bloodGroups.map((item, index) => {
              const style = statusStyles[item.status];

              return (
                <motion.div
                  key={item.group}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4, rotateX: 3, rotateY: -3, scale: 1.02 }
                  }
                  style={{ transformStyle: "preserve-3d" }}
                  className="group relative cursor-pointer"
                >

                  {/* 3D Shadow */}
                  <div className="absolute inset-x-2 bottom-[-3px] top-2 rounded-xl bg-rose-200/50 blur-md transition-all group-hover:bg-rose-300/60" />

                  {/* Main Card */}
                  <div
                    className="relative min-h-[112px] overflow-hidden rounded-xl border border-white bg-gradient-to-br from-white via-white to-rose-50/80 p-2.5 shadow-[0_3px_0_#f1dfe3,0_6px_14px_rgba(190,18,60,0.09)] transition-all duration-300 group-hover:shadow-[0_2px_0_#e9c6ce,0_10px_20px_rgba(190,18,60,0.15)] sm:min-h-[120px] sm:p-3"
                    style={{ transform: "translateZ(8px)" }}
                  >

                    {/* Glossy Effect */}
                    <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-rose-100/70 blur-xl transition-transform duration-500 group-hover:scale-150" />

                    {/* Decoration */}
                    <div className="pointer-events-none absolute -bottom-8 -right-6 h-16 w-16 rounded-full border-[9px] border-rose-100/40" />

                    {/* Top */}
                    <div className="relative flex items-center justify-between gap-1">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg border border-rose-100 bg-white text-red-600 shadow-sm transition-all group-hover:bg-red-600 group-hover:text-white">
                        <Droplet size={13} fill="currentColor" />
                      </div>

                      <span className={`flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[7px] font-bold ${style.badge}`}>
                        <span className={`h-1 w-1 rounded-full ${style.dot}`} />
                        {item.status}
                      </span>
                    </div>

                    {/* Blood Info */}
                    <div className="relative mt-2.5 flex items-end justify-between">
                      <div>
                        <h3 className="text-[22px] font-black leading-none tracking-tight text-slate-800 transition-colors group-hover:text-red-600">
                          {item.group}
                        </h3>
                        <p className="mt-1 text-[8px] font-medium text-slate-400">
                          Blood Group
                        </p>
                      </div>

                      {/* <div className="text-right">
                        <p className="text-base font-extrabold leading-none text-red-600">
                          {item.units}
                        </p>
                        <p className="mt-1 text-[8px] font-medium text-slate-400">
                          Units
                        </p>
                      </div> */}
                    </div>

                    {/* Progress */}
                    <div className="relative mt-2.5 h-1 overflow-hidden rounded-full bg-slate-100 shadow-inner">
                      <motion.div
                        initial={reduceMotion ? false : { width: 0 }}
                        whileInView={{ width: style.width }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: index * 0.06 }}
                        className={`h-full rounded-full ${style.bar}`}
                      />
                    </div>

                  </div>
                </motion.div>
              );
            })}

          </div>
      </div>
    </section>
  );
}

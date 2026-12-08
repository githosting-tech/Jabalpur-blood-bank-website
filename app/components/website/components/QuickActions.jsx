
// // "use client";

// // import React from "react";
// // import Link from "next/link";
// // import { motion } from "framer-motion";
// // import {
// //   Droplet,
// //   Search,
// //   HeartPulse,
// //   ClipboardList,
// //   ArrowRight,
// // } from "lucide-react";

// // const actions = [
// //   {
// //     title: "Blood Donation",
// //     description: "Donate blood and become a hero.",
// //     icon: Droplet,
// //     href: "/register-donor",
// //     color: "bg-red-600",
// //     image:
// //       "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=600&q=85",
// //     gradient: "from-white via-white/90 to-red-50/20",
// //   },
// //   {
// //     title: "Find Blood",
// //     description: "Search for blood near you.",
// //     icon: Search,
// //     href: "/blood-availability",
// //     color: "bg-blue-500",
// //     image:
// //       "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&q=85",
// //     gradient: "from-white via-white/90 to-blue-50/20",
// //   },
// //   {
// //     title: "Blood Request",
// //     description: "Request blood for your loved ones.",
// //     icon: HeartPulse,
// //     href: "/blood-request",
// //     color: "bg-emerald-600",
// //     image:
// //       "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=85",
// //     gradient: "from-white via-white/90 to-emerald-50/20",
// //   },
// //   {
// //     title: "View Reports",
// //     description: "Check donation and request reports.",
// //     icon: ClipboardList,
// //     href: "/reports",
// //     color: "bg-violet-600",
// //     image:
// //       "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=85",
// //     gradient: "from-white via-white/90 to-violet-50/20",
// //   },
// // ];

// // export default function QuickActions() {
// //   return (
// //     <section className="relative bg-[#f8f5fc] py-5 sm:py-7">
// //       <div className="mx-auto max-w-7xl px-4 sm:px-6">

// //         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

// //           {actions.map((item, index) => {
// //             const Icon = item.icon;

// //             return (
// //               <motion.div
// //                 key={item.title}
// //                 initial={{ opacity: 0, y: 18 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true }}
// //                 transition={{ duration: 0.45, delay: index * 0.08 }}
// //               >
// //                 <Link
// //                   href={item.href}
// //                   className="group relative flex h-[125px] overflow-hidden rounded-2xl border border-white bg-white shadow-[0_4px_15px_rgba(40,30,80,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(40,30,80,0.15)]"
// //                 >

// //                   {/* Background Image */}
// //                   <div
// //                     className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
// //                     style={{
// //                       backgroundImage: `url(${item.image})`,
// //                     }}
// //                   />

// //                   {/* Gradient Overlay */}
// //                   <div
// //                     className={`absolute inset-0 bg-gradient-to-r ${item.gradient}`}
// //                   />

// //                   {/* Content */}
// //                   <div className="relative z-10 flex w-[65%] flex-col justify-between p-4">

// //                     {/* Icon */}
// //                     <div
// //                       className={`flex h-9 w-9 items-center justify-center rounded-full ${item.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
// //                     >
// //                       <Icon size={19} strokeWidth={2.5} />
// //                     </div>

// //                     {/* Text */}
// //                     <div>
// //                       <h3 className="text-[14px] font-extrabold leading-tight text-slate-900">
// //                         {item.title}
// //                       </h3>

// //                       <p className="mt-1 max-w-[145px] text-[11px] leading-[16px] text-slate-700">
// //                         {item.description}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   {/* Arrow Button */}
// //                   <div
// //                     className={`absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full ${item.color} text-white shadow-md transition-all duration-300 group-hover:translate-x-1`}
// //                   >
// //                     <ArrowRight size={15} />
// //                   </div>

// //                 </Link>
// //               </motion.div>
// //             );
// //           })}

// //         </div>
// //       </div>
// //     </section>
// //   );
// // }





// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   Search,
//   HeartPulse,
//   ClipboardList,
//   ArrowUpRight,
// } from "lucide-react";

// const actions = [
//   {
//     title: "Blood Donation",
//     description: "Donate blood and become a hero.",
//     icon: Droplet,
//     href: "/register-donor",
//     color: "bg-red-600",
//     shadow: "shadow-red-600/25",
//     image:
//       "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=600&q=85",
//     gradient: "from-white via-white/95 to-red-50/20",
//   },
//   {
//     title: "Find Blood",
//     description: "Search for blood near you.",
//     icon: Search,
//     href: "/blood-availability",
//     color: "bg-blue-600",
//     shadow: "shadow-blue-600/25",
//     image:
//       "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&q=85",
//     gradient: "from-white via-white/95 to-blue-50/20",
//   },
//   {
//     title: "Blood Request",
//     description: "Request blood for your loved ones.",
//     icon: HeartPulse,
//     href: "/blood-request",
//     color: "bg-emerald-600",
//     shadow: "shadow-emerald-600/25",
//     image:
//       "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=85",
//     gradient: "from-white via-white/95 to-emerald-50/20",
//   },
//   {
//     title: "View Reports",
//     description: "Check donation and request reports.",
//     icon: ClipboardList,
//     href: "/reports",
//     color: "bg-violet-600",
//     shadow: "shadow-violet-600/25",
//     image:
//       "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=85",
//     gradient: "from-white via-white/95 to-violet-50/20",
//   },
// ];

// export default function QuickActions() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-red-50 to-pink-100 py-6 sm:py-8">

//       {/* Background Decoration */}
//       <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-red-300/20 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6">

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

//           {actions.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <motion.div
//                 key={item.title}
//                 initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   duration: 0.5,
//                   delay: index * 0.08,
//                 }}
//               >
//                 <Link
//                   href={item.href}
//                   className="group relative flex h-[132px] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_5px_20px_rgba(127,29,29,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_12px_28px_rgba(127,29,29,0.15)] sm:h-[140px]"
//                 >

//                   {/* Background Image */}
//                   <div
//                     className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
//                     style={{
//                       backgroundImage: `url(${item.image})`,
//                     }}
//                   />

//                   {/* Image Overlay */}
//                   <div
//                     className={`absolute inset-0 bg-gradient-to-r ${item.gradient}`}
//                   />

//                   {/* Subtle Pattern */}
//                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.35),transparent_40%)]" />

//                   {/* Card Content */}
//                   <div className="relative z-10 flex w-[70%] flex-col justify-between p-4 sm:p-[17px]">

//                     {/* Icon */}
//                     <div
//                       className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.color} text-white shadow-lg ${item.shadow} transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110`}
//                     >
//                       <Icon size={19} strokeWidth={2.4} />
//                     </div>

//                     {/* Text */}
//                     <div>
//                       <h3 className="text-[14px] font-extrabold tracking-tight text-slate-900 sm:text-[15px]">
//                         {item.title}
//                       </h3>

//                       <p className="mt-1 max-w-[150px] text-[11px] font-medium leading-[16px] text-slate-600">
//                         {item.description}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Arrow */}
//                   <div
//                     className={`absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full ${item.color} text-white shadow-md transition-all duration-300 group-hover:rotate-45 group-hover:scale-110`}
//                   >
//                     <ArrowUpRight size={16} strokeWidth={2.5} />
//                   </div>

//                   {/* Bottom Accent */}
//                   <div className="absolute bottom-0 left-0 h-[3px] w-0 rounded-full bg-red-600 transition-all duration-500 group-hover:w-full" />

//                 </Link>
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
  Search,
  HeartPulse,
  ClipboardList,
  ArrowUpRight,
} from "lucide-react";

const actions = [
  {
    title: "Blood Donation",
    description: "Donate blood and become a hero.",
    icon: Droplet,
    href: "/register-donor",
    color: "bg-red-600",
    shadow: "shadow-red-600/25",
    image:"./images/donation-camp01.png",
    gradient: "from-white via-white/80 to-transparent",
  },
  {
    title: "Find Blood",
    description: "Search for blood near you.",
    icon: Search,
    href: "/blood-availability",
    color: "bg-blue-600",
    shadow: "shadow-blue-600/25",
    image:"./images/blood-test01.png",
    gradient: "from-white via-white/80 to-transparent",
  },
  {
    title: "Blood Request",
    description: "Request blood for your loved ones.",
    icon: HeartPulse,
    href: "/blood-request",
    color: "bg-emerald-600",
    shadow: "shadow-emerald-600/25",
    image:"./images/blood-groups.jpg",
    gradient: "from-white via-white/80 to-transparent",
  },
  {
    title: "View Reports",
    description: "Check donation and request reports.",
    icon: ClipboardList,
    href: "/reports",
    color: "bg-violet-600",
    shadow: "shadow-violet-600/25",
     image:"./images/donation-camp01.png",
    gradient: "from-white via-white/80 to-transparent",
  },
];

export default function QuickActions() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-red-50 to-pink-100 py-6 sm:py-8">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-red-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <Link
                  href={'#'}
                  // href={item.href}
                  className="group relative flex h-[132px] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_5px_20px_rgba(127,29,29,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_12px_28px_rgba(127,29,29,0.15)] sm:h-[140px]"
                >
                  {/* Background Image — right side pe focus, full card fill */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${item.image})`,
                    }}
                  />

                  {/* Image Overlay — left se white fade, right side image visible */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${item.gradient}`}
                  />

                  {/* Card Content */}
                  <div className="relative z-10 flex w-[70%] flex-col justify-between p-4 sm:p-[17px]">
                    {/* Icon */}
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.color} text-white shadow-lg ${item.shadow} transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110`}
                    >
                      <Icon size={19} strokeWidth={2.4} />
                    </div>

                    {/* Text */}
                    <div>
                      <h3 className="text-[14px] font-extrabold tracking-tight text-slate-900 sm:text-[15px]">
                        {item.title}
                      </h3>

                      <p className="mt-1 max-w-[150px] text-[11px] font-medium leading-[16px] text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div
                    className={`absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full ${item.color} text-white shadow-md transition-all duration-300 group-hover:rotate-45 group-hover:scale-110`}
                  >
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

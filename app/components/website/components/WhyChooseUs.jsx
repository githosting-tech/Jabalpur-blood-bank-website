
// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   ShieldCheck, HeartHandshake, Clock, Award,
//   Users, Activity
// } from "lucide-react";

// const features = [
//   { icon: ShieldCheck, title: "Safe Blood Donation", desc: "Follow strict hygiene and safety standards." },
//   { icon: HeartHandshake, title: "Save Precious Lives", desc: "Every donation brings hope to someone." },
//   { icon: Clock, title: "24/7 Assistance", desc: "Support for urgent blood requirements." },
//   { icon: Award, title: "Quality Assurance", desc: "Careful screening and quality testing." },
//   { icon: Users, title: "Community Support", desc: "Building a network of generous donors." },
//   { icon: Activity, title: "Reliable Service", desc: "Dedicated blood bank support and care." },
// ];

// export default function WhyChooseUs() {
//   return (
//     <section className="bg-slate-50 py-14 sm:py-16">
//       <div className="mx-auto max-w-7xl px-4">
//         <div className="mx-auto mb-10 max-w-xl text-center">
//           <span className="text-xs font-bold uppercase tracking-widest text-red-600">Why Choose Us</span>
//           <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
//             Care That Makes a Difference
//           </h2>
//           <p className="mt-2 text-sm text-slate-500">
//             Committed to safe blood services and saving lives.
//           </p>
//         </div>

//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {features.map((item, i) => {
//             const Icon = item.icon;
//             return (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//                 className="group rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
//               >
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
//                   <Icon size={22} />
//                 </div>
//                 <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
//                 <p className="mt-2 text-sm leading-6 text-slate-500">{item.desc}</p>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import { ShieldCheck, Microscope, Clock, HeartPulse } from "lucide-react";
// import Image from "next/image"; // Assuming you are using Next.js

// // 1. Update the features to match the image (4 items)
// const features = [
//   { 
//     icon: ShieldCheck, 
//     title: "Safe & Quality", 
//     desc: "Blood" 
//   },
//   { 
//     icon: Microscope, 
//     title: "Advanced", 
//     desc: "Testing" 
//   },
//   { 
//     icon: Clock, 
//     title: "24x7", 
//     desc: "Service" 
//   },
//   { 
//     icon: HeartPulse, 
//     title: "Dedicated", 
//     desc: "Medical Team" 
//   },
// ];

// export default function WhyChooseUs() {
//   return (
//     <section className="bg-white py-12">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* Flex container for side-by-side layout on desktop */}
//         <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between lg:gap-8">
          
//           {/* LEFT SIDE: Features */}
//           <div className="w-full lg:w-[55%]">
//             {/* Heading with lines */}
//             <div className="mb-10 flex items-center justify-center gap-4 lg:justify-start">
//               <div className="hidden h-[2px] w-12 bg-red-200 lg:block"></div>
//               <h2 className="text-2xl font-bold text-red-600 sm:text-3xl">
//                 Why Choose Us?
//               </h2>
//               <div className="hidden h-[2px] w-12 bg-red-200 lg:block"></div>
//             </div>

//             {/* Grid for the 4 features */}
//             <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-4">
//               {features.map((item, i) => {
//                 const Icon = item.icon;
//                 return (
//                   <motion.div
//                     key={i}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: i * 0.1 }}
//                     className="flex flex-col items-center text-center"
//                   >
//                     {/* Light pink background box for icons */}
//                     <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-red-50 text-red-600 shadow-sm">
//                       <Icon size={36} strokeWidth={1.5} />
//                     </div>
//                     <h3 className="mt-4 text-sm font-bold text-slate-900 sm:text-base">
//                       {item.title}
//                     </h3>
//                     <p className="text-sm text-slate-700">
//                       {item.desc}
//                     </p>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* RIGHT SIDE: Image */}
//           <motion.div 
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="w-full lg:w-[45%]"
//           >
//             <div className="relative h-[250px] w-full overflow-hidden rounded-2xl shadow-lg sm:h-[300px]">
//               {/* Replace '/your-image-path.jpg' with your actual image path */}
//               <Image
//                 src="/lab-technician.jpg" 
//                 alt="Medical Lab Technician"
//                 fill
//                 className="object-cover"
//               />
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }




// "use client";

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   ShieldCheck,
//   Microscope,
//   Clock3,
//   HeartPulse,
//   ArrowRight,
//   Heart,
//   Activity,
//   Droplet,
// } from "lucide-react";

// const features = [
//   {
//     icon: ShieldCheck,
//     title: "Safe & Quality",
//     desc: "Blood Supply",
//   },
//   {
//     icon: Microscope,
//     title: "Advanced",
//     desc: "Testing",
//   },
//   {
//     icon: Clock3,
//     title: "24x7",
//     desc: "Availability",
//   },
//   {
//     icon: HeartPulse,
//     title: "Expert",
//     desc: "Medical Team",
//   },
// ];

// function WhyChooseUs() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-red-50 px-4 py-8 sm:px-6 sm:py-10">
//       {/* Background Decoration */}
//       <div className="pointer-events-none absolute -left-20 top-0 h-52 w-52 rounded-full bg-rose-200/30 blur-3xl" />
//       <div className="pointer-events-none absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-red-200/30 blur-3xl" />

//       <div className="relative mx-auto max-w-6xl">
//         <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-10">

//           {/* Left Content */}
//           <div>
//             <div className="mb-6 text-center lg:text-left">
//               <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[2px] text-red-600 shadow-sm">
//                 <Heart size={12} />
//                 Our Commitment
//               </span>

//               <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//                 Why Choose{" "}
//                 <span className="text-red-600">Us?</span>
//               </h2>

//               <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500 lg:mx-0">
//                 Your safety and well-being are our priority.
//                 We deliver trusted blood banking services.
//               </p>
//             </div>

//             {/* Feature Cards */}
//             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//               {features.map((item, i) => {
//                 const Icon = item.icon;

//                 return (
//                   <motion.div
//                     key={item.title}
//                     initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.4, delay: i * 0.08 }}
//                     whileHover={reduceMotion ? {} : { y: -4 }}
//                     className="group rounded-xl border border-rose-100 bg-white/90 px-2 py-4 text-center shadow-[0_3px_15px_rgba(190,24,93,0.05)] transition-all hover:border-rose-200 hover:shadow-md"
//                   >
//                     <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-100 to-rose-100 text-red-600 transition-all group-hover:from-red-600 group-hover:to-rose-600 group-hover:text-white">
//                       <Icon size={21} strokeWidth={1.8} />
//                     </div>

//                     <h3 className="mt-2.5 text-xs font-bold text-slate-800">
//                       {item.title}
//                     </h3>

//                     <p className="mt-0.5 text-[10px] text-slate-500">
//                       {item.desc}
//                     </p>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Right Image */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="relative"
//           >
//             <div className="relative h-[210px] overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-[250px]">
//               <img
//                 src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=900&q=85"
//                 alt="Advanced Blood Testing Laboratory"
//                 className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

//               <div className="absolute bottom-4 left-4 text-white">
//                 <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-rose-200">
//                   <Activity size={13} />
//                   Quality First
//                 </div>
//                 <h3 className="mt-1 text-lg font-bold">
//                   Care That Saves Lives
//                 </h3>
//               </div>
//             </div>

//             {/* Floating Badge */}
//             <div className="absolute -right-2 -top-3 flex items-center gap-2 rounded-xl border border-rose-100 bg-white px-3 py-2 shadow-lg sm:-right-3">
//               <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-red-600">
//                 <ShieldCheck size={19} />
//               </div>
//               <div>
//                 <p className="text-[11px] font-bold text-slate-800">
//                   Trusted Care
//                 </p>
//                 <p className="text-[9px] text-slate-500">
//                   Safety & Quality
//                 </p>
//               </div>
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }

// // ==========================================
// // DONATION CAMPAIGN BANNER
// // ==========================================

// function DonationCampaignBanner() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="bg-rose-50 px-4 pb-9 pt-2 sm:px-6">
//       <div className="mx-auto max-w-6xl">

//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="relative grid overflow-hidden rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-500 shadow-lg md:grid-cols-2"
//         >
//           {/* Background Decorations */}
//           <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border-[25px] border-white/10" />
//           <div className="pointer-events-none absolute bottom-0 right-1/3 text-white/10">
//             <Heart size={150} />
//           </div>

//           {/* Image */}
//           <div className="relative h-44 overflow-hidden sm:h-52 md:h-auto md:min-h-[230px]">
//             <img
//               src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900&q=85"
//               alt="Blood Donation Campaign"
//               className="h-full w-full object-cover"
//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 to-transparent md:bg-gradient-to-r md:from-transparent md:to-red-700/40" />

//             <div className="absolute bottom-3 left-4">
//               <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
//                 <Droplet size={11} className="mr-1 inline" />
//                 Be Someone's Hero
//               </span>
//             </div>
//           </div>

//           {/* Content */}
//           <div className="relative z-10 flex flex-col justify-center px-5 py-6 text-white sm:px-8 sm:py-8">

//             <span className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-rose-100">
//               <HeartPulse size={15} />
//               Give The Gift Of Life
//             </span>

//             <h2 className="max-w-sm text-2xl font-extrabold leading-tight sm:text-3xl">
//               Blood Donation
//               <span className="block text-rose-100">
//                 Campaign
//               </span>
//             </h2>

//             <p className="mt-3 max-w-sm text-xs leading-5 text-white/85 sm:text-sm">
//               A small act of kindness can make a big difference.
//               Donate blood today and help save precious lives.
//             </p>

//             <div className="mt-5">
//               <button
//                 type="button"
//                 className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-red-600 shadow-md transition-all hover:-translate-y-0.5 hover:bg-rose-50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600"
//               >
//                 Join Campaign
//                 <ArrowRight
//                   size={15}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </button>
//             </div>

//           </div>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// // ==========================================
// // MAIN COMPONENT
// // ==========================================

// export default function CombinedSections() {
//   return (
//     <main className="min-h-screen bg-white">
//       <WhyChooseUs />
//       <DonationCampaignBanner />
//     </main>
//   );
// }




"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Microscope,
  Clock3,
  HeartPulse,
  ArrowRight,
  Heart,
  Activity,
  Droplet,
} from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Safe & Quality", desc: "Blood Supply" },
  { icon: Microscope, title: "Advanced", desc: "Testing" },
  { icon: Clock3, title: "24x7", desc: "Availability" },
  { icon: HeartPulse, title: "Expert", desc: "Medical Team" },
];

// function WhyChooseUs() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative overflow-hidden bg-white px-4 py-8 sm:px-6 sm:py-10">

//       <div className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-rose-100/60 blur-3xl" />
//       <div className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-red-50 blur-3xl" />

//       <div className="relative mx-auto max-w-6xl">
//         <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-10">

//           {/* Left Content */}
//           <div>
//             <div className="mb-5 text-center lg:text-left">

//               <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-100 bg-rose-50/70 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-red-600">
//                 <Heart size={11} />
//                 Our Commitment
//               </span>

//               <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//                 Why Choose{" "}
//                 <span className="text-red-600">Us?</span>
//               </h2>

//               <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500 lg:mx-0">
//                 Your safety and well-being are our priority.
//                 We deliver trusted blood banking services.
//               </p>
//             </div>

//             {/* Small 3D Feature Cards */}
//             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3">

//               {features.map((item, i) => {
//                 const Icon = item.icon;

//                 return (
//                   <motion.div
//                     key={item.title}
//                     initial={reduceMotion ? false : { opacity: 0, y: 10 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.3, delay: i * 0.06 }}
//                     whileHover={
//                       reduceMotion
//                         ? undefined
//                         : { y: -4, rotateX: 5, rotateY: -4 }
//                     }
//                     style={{ transformStyle: "preserve-3d" }}
//                     className="group relative cursor-default"
//                   >

//                     {/* 3D Bottom Layer */}
//                     <div className="absolute inset-x-1 bottom-[-4px] top-1 rounded-xl bg-rose-200/70" />

//                     {/* Card */}
//                     <div
//                       className="relative flex min-h-[91px] flex-col items-center justify-center overflow-hidden rounded-xl border border-rose-100 bg-gradient-to-br from-white to-rose-50/70 px-1.5 py-2.5 text-center shadow-[0_3px_0_#f0dce1,0_5px_10px_rgba(190,18,60,0.07)] transition-all duration-300 group-hover:border-rose-200 group-hover:shadow-[0_2px_0_#ebcbd3,0_9px_16px_rgba(190,18,60,0.13)] sm:min-h-[98px]"
//                       style={{ transform: "translateZ(8px)" }}
//                     >

//                       {/* Icon */}
//                       <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-red-600 shadow-[0_2px_7px_rgba(190,18,60,0.13)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-red-600 group-hover:text-white">
//                         <Icon size={15} strokeWidth={2} />
//                       </div>

//                       <h3 className="mt-2 text-[10px] font-bold leading-tight text-slate-800 sm:text-[11px]">
//                         {item.title}
//                       </h3>

//                       <p className="mt-0.5 text-[9px] text-slate-500">
//                         {item.desc}
//                       </p>

//                     </div>
//                   </motion.div>
//                 );
//               })}

//             </div>

//             {/* Trust Info */}
//             <div className="mt-4 flex flex-wrap justify-center gap-4 text-[9px] font-semibold text-slate-500 lg:justify-start">
//               <span className="flex items-center gap-1">
//                 <ShieldCheck size={12} className="text-emerald-500" />
//                 Quality Focused
//               </span>
//               <span className="flex items-center gap-1">
//                 <HeartPulse size={12} className="text-red-500" />
//                 Patient First
//               </span>
//             </div>
//           </div>

//           {/* Right Image */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, x: 15 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="relative"
//           >
//             <div className="overflow-hidden rounded-xl border border-white shadow-[0_8px_24px_rgba(15,23,42,0.12)]">
//               <div className="relative h-[190px] sm:h-[235px] lg:h-[255px]">

//                 <img
//                   src="./images/blood-test01.png"
//                   alt="Advanced Blood Testing Laboratory"
//                   className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 to-transparent" />

//                 <div className="absolute bottom-4 left-4 text-white">
//                   <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-widest text-rose-200">
//                     <Activity size={12} />
//                     Quality First
//                   </div>

//                   <h3 className="mt-1 text-lg font-bold">
//                     Care That Saves Lives
//                   </h3>
//                 </div>
//               </div>
//             </div>

//             {/* Compact Badge */}
//             <div className="absolute -right-2 -top-2 flex items-center gap-1.5 rounded-lg border border-rose-100 bg-white px-2.5 py-2 shadow-[0_4px_12px_rgba(190,18,60,0.12)]">
//               <ShieldCheck size={16} className="text-red-600" />
//               <div>
//                 <p className="text-[9px] font-bold text-slate-800">
//                   Trusted Care
//                 </p>
//                 <p className="text-[8px] text-slate-500">
//                   Safety & Quality
//                 </p>
//               </div>
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }

// ==========================================
// DONATION CAMPAIGN
// ==========================================

// function DonationCampaignBanner() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="bg-white px-4 pb-8 pt-2 sm:px-6">
//       <div className="mx-auto max-w-6xl">

//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 12 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.4 }}
//           className="relative grid overflow-hidden rounded-xl bg-gradient-to-r from-red-700 to-rose-500 shadow-[0_7px_20px_rgba(190,18,60,0.16)] md:grid-cols-2"
//         >

//           {/* Image */}
//           <div className="relative h-36 overflow-hidden sm:h-44 md:h-auto md:min-h-[185px]">
//             <img
//               src="./images/blood-donor-camp.png"
//               alt="Blood Donation Campaign"
//               className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-red-950/50 to-transparent md:bg-gradient-to-r md:from-transparent md:to-red-700/40" />

//             <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-white/20 px-2.5 py-1 text-[9px] font-semibold text-white backdrop-blur-md">
//               <Droplet size={10} className="mr-1 inline" />
//               Be Someone's Hero
//             </span>
//           </div>

//           {/* Content */}
//           <div className="flex flex-col justify-center px-5 py-5 text-white sm:px-7">

//             <span className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-rose-100">
//               <HeartPulse size={13} />
//               Give The Gift Of Life
//             </span>

//             <h2 className="text-xl font-extrabold leading-tight sm:text-2xl">
//               Blood Donation
//               <span className="block text-rose-100">
//                 Campaign
//               </span>
//             </h2>

//             <p className="mt-2 max-w-sm text-[10px] leading-5 text-white/85 sm:text-xs">
//               A small act of kindness can make a big difference.
//               Donate blood today and help save precious lives.
//             </p>

//             <div className="mt-3">
//               <button
//                 type="button"
//                 className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-red-600 shadow-md transition-all hover:-translate-y-0.5 hover:bg-rose-50"
//               >
//                 Join Campaign
//                 <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
//               </button>
//             </div>

//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function WhyChooseUs() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative overflow-hidden bg-white px-4 py-8 sm:px-6 sm:py-10">

//       {/* Background Glow */}
//       <motion.div
//         className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-red-100/60 blur-3xl"
//         animate={reduceMotion ? {} : { x: [0, 20, 0], y: [0, 12, 0] }}
//         transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
//       />

//       <motion.div
//         className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-rose-100/60 blur-3xl"
//         animate={reduceMotion ? {} : { x: [0, -20, 0], y: [0, -12, 0] }}
//         transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
//       />

//       <div className="relative mx-auto max-w-6xl">
//         <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-10">

//           {/* Left Content */}
//           <div>
//             <div className="mb-5 text-center lg:text-left">

//               <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-red-50/70 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-red-600">
//                 <Heart size={11} />
//                 Our Commitment
//               </span>

//               <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//                 Why Choose{" "}
//                 <span className="text-red-600">Us?</span>
//               </h2>

//               <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500 lg:mx-0">
//                 Your safety and well-being are our priority.
//                 We deliver trusted blood banking services.
//               </p>
//             </div>

//             {/* Small 3D Feature Cards */}
//             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3">

//               {features.map((item, i) => {
//                 const Icon = item.icon;

//                 return (
//                   <motion.div
//                     key={item.title}
//                     initial={reduceMotion ? false : { opacity: 0, y: 10 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.3, delay: i * 0.06 }}
//                     whileHover={
//                       reduceMotion
//                         ? undefined
//                         : { y: -4, rotateX: 5, rotateY: -4 }
//                     }
//                     style={{ transformStyle: "preserve-3d" }}
//                     className="group relative cursor-default"
//                   >
//                     {/* 3D Bottom Layer */}
//                     <div className="absolute inset-x-1 bottom-[-4px] top-1 rounded-xl bg-red-200/70" />

//                     {/* Card */}
//                     <div
//                       className="relative flex min-h-[91px] flex-col items-center justify-center overflow-hidden rounded-xl border border-red-100 bg-gradient-to-br from-white to-red-50/70 px-1.5 py-2.5 text-center shadow-[0_3px_0_#f0dce1,0_5px_10px_rgba(190,18,60,0.07)] transition-all duration-300 group-hover:border-red-200 group-hover:shadow-[0_2px_0_#ebcbd3,0_9px_16px_rgba(190,18,60,0.13)] sm:min-h-[98px]"
//                       style={{ transform: "translateZ(8px)" }}
//                     >
//                       {/* Icon */}
//                       <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-red-600 shadow-[0_2px_7px_rgba(190,18,60,0.13)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-red-600 group-hover:text-white">
//                         <Icon size={15} strokeWidth={2} />
//                       </div>

//                       <h3 className="mt-2 text-[10px] font-bold leading-tight text-slate-800 sm:text-[11px]">
//                         {item.title}
//                       </h3>

//                       <p className="mt-0.5 text-[9px] text-slate-500">
//                         {item.desc}
//                       </p>
//                     </div>
//                   </motion.div>
//                 );
//               })}

//             </div>

//             {/* Trust Info */}
//             <div className="mt-4 flex flex-wrap justify-center gap-4 text-[9px] font-semibold text-slate-500 lg:justify-start">
//               <span className="flex items-center gap-1">
//                 <ShieldCheck size={12} className="text-emerald-500" />
//                 Quality Focused
//               </span>

//               <span className="flex items-center gap-1">
//                 <HeartPulse size={12} className="text-red-500" />
//                 Patient First
//               </span>
//             </div>
//           </div>

//           {/* Right Image */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, x: 15 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="relative"
//           >
//             <div className="overflow-hidden rounded-xl border border-white shadow-[0_8px_24px_rgba(15,23,42,0.12)]">
//               <div className="relative h-[190px] sm:h-[235px] lg:h-[255px]">

//                 <img
//                   src="./images/blood-test01.png"
//                   alt="Advanced Blood Testing Laboratory"
//                   className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-red-950/65 to-transparent" />

//                 <div className="absolute bottom-4 left-4 text-white">
//                   <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-widest text-rose-200">
//                     <Activity size={12} />
//                     Quality First
//                   </div>

//                   <h3 className="mt-1 text-lg font-bold">
//                     Care That Saves Lives
//                   </h3>
//                 </div>
//               </div>
//             </div>

//             {/* Compact Badge */}
//             <div className="absolute -right-2 -top-2 flex items-center gap-1.5 rounded-lg border border-red-100 bg-white px-2.5 py-2 shadow-[0_4px_12px_rgba(190,18,60,0.12)]">
//               <ShieldCheck size={16} className="text-red-600" />

//               <div>
//                 <p className="text-[9px] font-bold text-slate-800">
//                   Trusted Care
//                 </p>
//                 <p className="text-[8px] text-slate-500">
//                   Safety & Quality
//                 </p>
//               </div>
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }



function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white px-4 py-8 sm:px-6 sm:py-10">

      {/* Background Glow */}
      <motion.div
        className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-red-100/60 blur-3xl"
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 20, 0],
                y: [0, 12, 0],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-rose-100/60 blur-3xl"
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -20, 0],
                y: [0, -12, 0],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-10">

          {/* ================================== */}
          {/* LEFT CONTENT */}
          {/* ================================== */}
          <div>
            <div className="mb-5 text-center lg:text-left">

              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-red-50/70 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-red-600">
                <Heart size={11} />
                Our Commitment
              </span>

              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Why Choose{" "}
                <span className="text-red-600">Us?</span>
              </h2>

              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500 lg:mx-0">
                Your safety and well-being are our priority.
                We deliver trusted blood banking services.
              </p>
            </div>

            {/* ================================== */}
            {/* FEATURE CARDS */}
            {/* ================================== */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3">

              {features.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 10 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.06,
                    }}
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            y: -4,
                            rotateX: 5,
                            rotateY: -4,
                          }
                    }
                    style={{ transformStyle: "preserve-3d" }}
                    className="group relative cursor-default"
                  >

                    {/* 3D Bottom Layer */}
                    <div className="absolute inset-x-1 bottom-[-4px] top-1 rounded-xl bg-red-200/70" />

                    {/* Card */}
                    <div
                      className="relative flex min-h-[91px] flex-col items-center justify-center overflow-hidden rounded-xl border border-red-100 bg-gradient-to-br from-white to-red-50/70 px-1.5 py-2.5 text-center shadow-[0_3px_0_#f0dce1,0_5px_10px_rgba(190,18,60,0.07)] transition-all duration-300 group-hover:border-red-200 group-hover:shadow-[0_2px_0_#ebcbd3,0_9px_16px_rgba(190,18,60,0.13)] sm:min-h-[98px]"
                      style={{ transform: "translateZ(8px)" }}
                    >

                      {/* Watermark Icon */}
                      <Icon
                        size={48}
                        strokeWidth={1.2}
                        className="pointer-events-none absolute -bottom-2 -right-2 rotate-[-12deg] text-red-500/[0.09] transition-all duration-500 group-hover:scale-110 group-hover:text-red-500/[0.16]"
                      />

                      {/* Main Icon */}
                      <div className="relative z-10 flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600 shadow-[0_2px_7px_rgba(190,18,60,0.10)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-red-600 group-hover:text-white">
                        <Icon size={15} strokeWidth={2} />
                      </div>

                      {/* Title */}
                      <h3 className="relative z-10 mt-2 text-[10px] font-bold leading-tight text-slate-800 sm:text-[11px]">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="relative z-10 mt-0.5 text-[9px] text-slate-500">
                        {item.desc}
                      </p>

                    </div>
                  </motion.div>
                );
              })}

            </div>

            {/* ================================== */}
            {/* TRUST INFO */}
            {/* ================================== */}
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-[9px] font-semibold text-slate-500 lg:justify-start">

              <span className="flex items-center gap-1">
                <ShieldCheck size={12} className="text-emerald-500" />
                Quality Focused
              </span>

              <span className="flex items-center gap-1">
                <HeartPulse size={12} className="text-red-500" />
                Patient First
              </span>

            </div>
          </div>

          {/* ================================== */}
          {/* RIGHT IMAGE */}
          {/* ================================== */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 15 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >

            {/* Image Card */}
            <div className="overflow-hidden rounded-xl border border-white shadow-[0_8px_24px_rgba(15,23,42,0.12)]">

              {/* Reduced Image Height */}
              <div className="relative h-[155px] sm:h-[190px] lg:h-[210px]">

                <img
                  src="./images/blood-test02.png"
                  alt="Advanced Blood Testing Laboratory"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-950/65 via-transparent to-transparent" />

                {/* Image Content */}
                <div className="absolute bottom-4 left-4 text-white">

                  <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-widest text-rose-200">
                    <Activity size={12} />
                    Quality First
                  </div>

                  <h3 className="mt-1 text-lg font-bold">
                    Care That Saves Lives
                  </h3>

                </div>
              </div>
            </div>

            {/* Compact Badge */}
            <div className="absolute -right-2 -top-2 flex items-center gap-1.5 rounded-lg border border-red-100 bg-white px-2.5 py-2 shadow-[0_4px_12px_rgba(190,18,60,0.12)]">

              <ShieldCheck size={16} className="text-red-600" />

              <div>
                <p className="text-[9px] font-bold text-slate-800">
                  Trusted Care
                </p>

                <p className="text-[8px] text-slate-500">
                  Safety & Quality
                </p>
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

const DonationCampaignBanner = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white px-4 pb-7 pt-2 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="group relative isolate grid min-h-[155px] overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 via-rose-50 to-red-100 shadow-[0_8px_25px_rgba(220,38,38,0.10)] md:grid-cols-[0.9fr_1.1fr]"
        >
          {/* Smooth Animated Background */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-red-200/50 blur-3xl"
            animate={
              reduceMotion
                ? {}
                : {
                    x: [0, -25, 0],
                    y: [0, 20, 0],
                    scale: [1, 1.15, 1],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-52 w-52 rounded-full bg-rose-200/50 blur-3xl"
            animate={
              reduceMotion
                ? {}
                : {
                    x: [0, 30, 0],
                    y: [0, -15, 0],
                  }
            }
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Left Image Area */}
          <div className="relative hidden min-h-[155px] overflow-hidden md:block">
            <img
              src="./images/blood-donor-camp.png"
              alt="Blood Donation Campaign"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Red Blend */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/10 to-red-50/30" />

            {/* Floating Badge */}
            <motion.div
              className="absolute bottom-3 left-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-2 text-[9px] font-bold text-red-700 shadow-lg backdrop-blur-md"
              animate={
                reduceMotion
                  ? {}
                  : { y: [0, -4, 0] }
              }
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart size={13} className="fill-red-500 text-red-500" />
              Be Someone's Hero
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="relative z-10 flex flex-col justify-center px-5 py-5 sm:px-7">
            <span className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-red-600">
              <HeartPulse size={13} />
              Give The Gift Of Life
            </span>

            <h2 className="text-xl font-extrabold leading-tight text-red-950 sm:text-2xl">
              Blood Donation
              <span className="ml-1.5 text-red-600">Campaign</span>
            </h2>

            <p className="mt-2 max-w-sm text-[10px] leading-5 text-red-800/75 sm:text-xs">
              A small act of kindness can make a big difference.
              Donate blood today and help save precious lives.
            </p>

            <div className="mt-3">
              <button
                type="button"
                className="group/btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-500 px-4 py-2 text-[10px] font-bold text-white shadow-[0_4px_12px_rgba(220,38,38,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Join Campaign
                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </button>
            </div>
          </div>

          {/* Mobile Decorative Visual */}
          <div className="pointer-events-none absolute bottom-2 right-4 opacity-10 md:hidden">
            <Droplet size={75} className="text-red-600" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};


// ==========================================
// MAIN
// ==========================================

export default function CombinedSections() {
  return (
    <main className="bg-white">
      <WhyChooseUs />
      <DonationCampaignBanner />
    </main>
  );
}

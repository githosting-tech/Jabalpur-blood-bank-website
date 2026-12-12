
// // // import React from "react";
// // // import Link from "next/link";
// // // import {
// // //   Droplet,
// // //   Heart,
// // //   ArrowRight,
// // //   Users,
// // //   Hospital,
// // //   Clock,
// // //   Activity,
// // //   ShieldCheck,
// // // } from "lucide-react";

// // // const Hero = () => {

// // //   return (
// // //     <section className="relative overflow-hidden bg-gradient-to-br from-white via-red-50 to-rose-100">

// // //       {/* Background Decoration */}
// // //       <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-red-200/30 blur-3xl" />
// // //       <div className="absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />

// // //       <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-12 lg:px-8 lg:pt-24">

// // //         <div className="grid items-center gap-12 lg:grid-cols-2">

// // //           {/* Left Content */}
// // //           <div className="z-10">

// // //             <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2 text-sm font-semibold text-red-600 shadow-sm">
// // //               <Heart size={18} fill="currentColor" />
// // //               Give Blood <span className="text-gray-400">•</span> Give Hope
// // //             </div>

// // //             <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
// // //               Donate Blood,
// // //               <span className="block text-red-600">
// // //                 Save Lives.
// // //               </span>
// // //             </h1>

// // //             <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
// // //               Your small act of kindness can make a big difference
// // //               in someone's life. Join our mission and help save lives
// // //               through blood donation.
// // //             </p>

// // //             {/* Buttons */}
// // //             <div className="mt-9 flex flex-wrap gap-4">

// // //               <Link
// // //                 href="/donor-registration"
// // //                 className="group inline-flex items-center gap-3 rounded-full bg-red-600 px-7 py-4 font-semibold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:bg-red-700"
// // //               >
// // //                 <Droplet size={21} fill="white" />
// // //                 Become a Donor
// // //                 <ArrowRight
// // //                   size={19}
// // //                   className="transition group-hover:translate-x-1"
// // //                 />
// // //               </Link>

// // //               <Link
// // //                 href="/request-blood"
// // //                 className="inline-flex items-center gap-3 rounded-full border-2 border-red-600 bg-white px-7 py-4 font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
// // //               >
// // //                 <Heart size={20} />
// // //                 Request Blood
// // //               </Link>

// // //             </div>

// // //             {/* Trust */}
// // //             <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-gray-600">
// // //               <div className="flex items-center gap-2">
// // //                 <ShieldCheck className="text-green-600" size={20} />
// // //                 Verified Donors
// // //               </div>

// // //               <div className="flex items-center gap-2">
// // //                 <Activity className="text-red-600" size={20} />
// // //                 Safe Blood Donation
// // //               </div>
// // //             </div>

// // //           </div>

// // //           {/* Right Image */}
// // //           <div className="relative">

// // //             <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-red-200/50 blur-2xl" />

// // //             <div className="relative overflow-hidden rounded-[35px] border-8 border-white shadow-2xl">

// // //               <img
// // //                 src="/blood-donation-hero.jpg"
// // //                 alt="Blood donation"
// // //                 className="h-[380px] w-full object-cover sm:h-[480px]"
// // //               />

// // //               <div className="absolute inset-0 bg-gradient-to-t from-red-950/50 via-transparent to-transparent" />

// // //               <div className="absolute bottom-7 left-7 text-white">
// // //                 <p className="text-sm font-medium text-red-100">
// // //                   Every Drop Counts
// // //                 </p>
// // //                 <h3 className="mt-1 text-3xl font-bold">
// // //                   Be a Hero!
// // //                 </h3>
// // //                 <p className="mt-1 text-sm text-white/90">
// // //                   Your donation can save up to three lives.
// // //                 </p>
// // //               </div>

// // //             </div>

// // //             {/* Floating Card */}
// // //             <div className="absolute -bottom-6 -left-5 flex items-center gap-3 rounded-2xl border border-red-50 bg-white p-4 shadow-xl sm:-left-10">
// // //               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
// // //                 <Heart size={25} fill="currentColor" />
// // //               </div>
// // //               <div>
// // //                 <p className="font-bold text-gray-900">
// // //                   Be Someone's Lifeline
// // //                 </p>
// // //                 <p className="text-xs text-gray-500">
// // //                   Donate blood. Save lives.
// // //                 </p>
// // //               </div>
// // //             </div>

// // //           </div>

// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // };

// // // export default Hero;



// // "use client";

// // import React from "react";
// // import Link from "next/link";
// // import Image from "next/image";
// // import { motion } from "framer-motion";
// // import {
// //   Droplet,
// //   Heart,
// //   ArrowRight,
// //   MapPin,
// //   Users,
// //   Activity,
// //   ShieldCheck,
// //   Plus,
// // } from "lucide-react";

// // const Hero = () => {
// //   const stats = [
// //     {
// //       icon: Users,
// //       number: "10K+",
// //       label: "Happy Donors",
// //     },
// //     {
// //       icon: Droplet,
// //       number: "50K+",
// //       label: "Units Collected",
// //     },
// //     {
// //       icon: Heart,
// //       number: "1L+",
// //       label: "Lives Saved",
// //     },
// //   ];

// //   const containerVariants = {
// //     hidden: {},
// //     visible: {
// //       transition: {
// //         staggerChildren: 0.15,
// //       },
// //     },
// //   };

// //   const itemVariants = {
// //     hidden: {
// //       opacity: 0,
// //       y: 30,
// //     },
// //     visible: {
// //       opacity: 1,
// //       y: 0,
// //       transition: {
// //         duration: 0.7,
// //         ease: "easeOut",
// //       },
// //     },
// //   };

// //   return (
// //     <section className="relative overflow-hidden bg-gradient-to-br from-white via-red-50/50 to-rose-100/70">

// //       {/* Background Decorations */}
// //       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-200/20 rounded-full blur-[120px]" />
// //       <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-rose-200/30 rounded-full blur-[100px]" />

// //       <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">

// //         <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[650px] py-16 lg:py-12">

// //           {/* Left Content */}
// //           <motion.div
// //             variants={containerVariants}
// //             initial="hidden"
// //             animate="visible"
// //             className="relative z-10"
// //           >

// //             {/* Badge */}
// //             <motion.div variants={itemVariants}>
// //               <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold mb-7 border border-red-200/70">

// //                 <span className="relative flex h-2.5 w-2.5">
// //                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60" />
// //                   <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600" />
// //                 </span>

// //                 Donate Blood, Save Lives
// //               </div>
// //             </motion.div>

// //             {/* Heading */}
// //             <motion.div variants={itemVariants}>
// //               <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold leading-[1.08] tracking-tight text-gray-950">

// //                 Give Blood.
// //                 <br />

// //                 Give{" "}
// //                 <span className="relative inline-block text-red-600">
// //                   Hope.
// //                   <motion.span
// //                     initial={{ width: 0 }}
// //                     animate={{ width: "100%" }}
// //                     transition={{ duration: 0.8, delay: 1 }}
// //                     className="absolute -bottom-2 left-0 h-1.5 bg-red-300 rounded-full"
// //                   />
// //                 </span>
// //               </h1>
// //             </motion.div>

// //             {/* Description */}
// //             <motion.p
// //               variants={itemVariants}
// //               className="mt-7 max-w-xl text-base sm:text-lg text-gray-600 leading-8"
// //             >
// //               Your single donation can help save up to three lives.
// //               Be a hero today. Join our mission to make safe blood
// //               available for everyone, whenever they need it.
// //             </motion.p>

// //             {/* CTA Buttons */}
// //             <motion.div
// //               variants={itemVariants}
// //               className="flex flex-wrap items-center gap-4 mt-9"
// //             >

// //               <motion.div
// //                 whileHover={{ scale: 1.05, y: -3 }}
// //                 whileTap={{ scale: 0.96 }}
// //               >
// //                 <Link
// //                   href="/donor-registration"
// //                   className="group inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-rose-700 text-white px-7 py-4 rounded-xl font-bold shadow-xl shadow-red-200 hover:shadow-red-300 transition-all"
// //                 >
// //                   <Heart size={20} className="fill-white" />
// //                   Donate Blood

// //                   <ArrowRight
// //                     size={19}
// //                     className="group-hover:translate-x-1 transition-transform"
// //                   />
// //                 </Link>
// //               </motion.div>

// //               <motion.div
// //                 whileHover={{ scale: 1.05, y: -3 }}
// //                 whileTap={{ scale: 0.96 }}
// //               >
// //                 <Link
// //                   href="/blood-availability"
// //                   className="inline-flex items-center gap-3 bg-white border border-red-200 text-red-700 px-7 py-4 rounded-xl font-bold hover:bg-red-50 transition-all shadow-sm"
// //                 >
// //                   <MapPin size={20} />
// //                   Find Blood Bank
// //                 </Link>
// //               </motion.div>

// //             </motion.div>

// //             {/* Trust Information */}
// //             <motion.div
// //               variants={itemVariants}
// //               className="flex items-center gap-3 mt-9"
// //             >
// //               <div className="flex -space-x-3">
// //                 {["A", "B", "O", "+", "AB"].map((item, index) => (
// //                   <div
// //                     key={index}
// //                     className="w-9 h-9 rounded-full bg-red-100 border-2 border-white flex items-center justify-center text-xs font-bold text-red-700"
// //                   >
// //                     {item}
// //                   </div>
// //                 ))}
// //               </div>

// //               <div>
// //                 <div className="flex items-center gap-1 text-sm font-bold text-gray-800">
// //                   <ShieldCheck size={16} className="text-green-600" />
// //                   Trusted Blood Donation Network
// //                 </div>
// //                 <p className="text-xs text-gray-500 mt-1">
// //                   Together, we can make a difference.
// //                 </p>
// //               </div>
// //             </motion.div>

// //             {/* Statistics */}
// //             <motion.div
// //               variants={itemVariants}
// //               className="grid grid-cols-3 gap-4 sm:gap-7 border-t border-red-200/70 mt-11 pt-7 max-w-xl"
// //             >
// //               {stats.map((stat, index) => {
// //                 const Icon = stat.icon;

// //                 return (
// //                   <motion.div
// //                     key={stat.label}
// //                     whileHover={{ y: -5 }}
// //                     className="relative"
// //                   >
// //                     <div className="flex items-center gap-2 mb-2">
// //                       <Icon
// //                         size={21}
// //                         className="text-red-600"
// //                       />

// //                       <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
// //                         {stat.number}
// //                       </h3>
// //                     </div>

// //                     <p className="text-xs sm:text-sm text-gray-500 font-medium">
// //                       {stat.label}
// //                     </p>

// //                     {index !== 2 && (
// //                       <div className="absolute top-0 -right-2 sm:-right-4 h-12 w-px bg-red-200" />
// //                     )}
// //                   </motion.div>
// //                 );
// //               })}
// //             </motion.div>

// //           </motion.div>

// //           {/* Right Image Section */}
// //           <motion.div
// //             initial={{ opacity: 0, x: 70, scale: 0.95 }}
// //             animate={{ opacity: 1, x: 0, scale: 1 }}
// //             transition={{ duration: 0.9, ease: "easeOut" }}
// //             className="relative flex items-center justify-center min-h-[400px] lg:min-h-[550px]"
// //           >

// //             {/* Background Circle */}
// //             <div className="absolute w-[320px] h-[320px] sm:w-[470px] sm:h-[470px] bg-gradient-to-br from-red-100 to-rose-200/70 rounded-full" />

// //             <div className="absolute w-[370px] h-[370px] sm:w-[530px] sm:h-[530px] border border-red-200/60 rounded-full" />

// //             {/* Main Image */}
// //             <motion.div
// //               animate={{ y: [0, -12, 0] }}
// //               transition={{
// //                 duration: 4,
// //                 repeat: Infinity,
// //                 ease: "easeInOut",
// //               }}
// //               className="relative z-10 w-full max-w-[580px]"
// //             >
// //               <Image
// //                 src="/hero-blood.png"
// //                 alt="Blood donation and saving lives"
// //                 width={650}
// //                 height={650}
// //                 priority
// //                 className="w-full h-auto object-contain drop-shadow-xl"
// //               />
// //             </motion.div>

// //             {/* Floating Blood Group Card */}
// //             <motion.div
// //               animate={{ y: [0, -10, 0] }}
// //               transition={{
// //                 duration: 3,
// //                 repeat: Infinity,
// //                 ease: "easeInOut",
// //               }}
// //               className="absolute top-[12%] -left-2 sm:left-0 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-red-100"
// //             >
// //               <div className="flex items-center gap-3">
// //                 <div className="w-11 h-11 bg-red-100 rounded-xl flex items-center justify-center">
// //                   <Droplet className="text-red-600 fill-red-200" size={23} />
// //                 </div>

// //                 <div>
// //                   <p className="text-xs text-gray-500 font-medium">
// //                     Blood Groups
// //                   </p>
// //                   <p className="text-lg font-extrabold text-gray-900">
// //                     A+ B+ O+
// //                   </p>
// //                 </div>
// //               </div>

// //               <p className="text-[10px] text-green-600 font-semibold mt-2">
// //                 Check current availability
// //               </p>
// //             </motion.div>

// //             {/* Floating Emergency Card */}
// //             <motion.div
// //               animate={{ y: [0, 10, 0] }}
// //               transition={{
// //                 duration: 3.5,
// //                 repeat: Infinity,
// //                 ease: "easeInOut",
// //               }}
// //               className="absolute bottom-[13%] -right-1 sm:right-0 z-20 bg-white p-4 rounded-2xl shadow-xl border border-red-100"
// //             >
// //               <div className="flex items-center gap-3">
// //                 <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
// //                   <Activity className="text-green-600" size={23} />
// //                 </div>

// //                 <div>
// //                   <p className="text-xs text-gray-500">
// //                     Need Blood?
// //                   </p>
// //                   <Link
// //                     href="/blood-request"
// //                     className="text-sm font-bold text-red-600 flex items-center gap-1"
// //                   >
// //                     Request Now <ArrowRight size={14} />
// //                   </Link>
// //                 </div>
// //               </div>
// //             </motion.div>

// //             {/* Decorative Droplets */}
// //             <motion.div
// //               animate={{ rotate: [0, 15, -15, 0], y: [0, -8, 0] }}
// //               transition={{ duration: 4, repeat: Infinity }}
// //               className="absolute top-[8%] right-[12%] text-red-400"
// //             >
// //               <Droplet size={32} className="fill-red-300" />
// //             </motion.div>

// //             <motion.div
// //               animate={{ y: [0, 12, 0] }}
// //               transition={{ duration: 3, repeat: Infinity }}
// //               className="absolute bottom-[15%] left-[10%] text-red-400"
// //             >
// //               <Plus size={35} />
// //             </motion.div>

// //           </motion.div>

// //         </div>
// //       </div>

// //       {/* Bottom Decorative Wave */}
// //       <div className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-red-500 via-red-700 to-rose-600" />

// //     </section>
// //   );
// // };

// // export default Hero;


// // "use client";

// // import React from "react";
// // import Link from "next/link";
// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   Droplet,
// //   Heart,
// //   ArrowRight,
// //   MapPin,
// //   Users,
// //   Activity,
// //   ShieldCheck,
// //   Clock,
// // } from "lucide-react";

// // const Hero = () => {
// //   const reduceMotion = useReducedMotion();

// //   const stats = [
// //     { icon: Users, number: "10K+", label: "Happy Donors" },
// //     { icon: Droplet, number: "50K+", label: "Units Collected" },
// //     { icon: Heart, number: "1L+", label: "Lives Saved" },
// //   ];

// //   const container = {
// //     hidden: {},
// //     visible: { transition: { staggerChildren: 0.12 } },
// //   };

// //   const fadeUp = {
// //     hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
// //     visible: {
// //       opacity: 1,
// //       y: 0,
// //       transition: { duration: 0.6, ease: "easeOut" },
// //     },
// //   };

// //   return (
// //     <section className="relative overflow-hidden bg-[radial-gradient(120%_120%_at_80%_0%,#fff1f2_0%,#ffffff_45%,#fff_100%)]">
// //       {/* Premium soft glow */}
// //       <div className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-rose-200/40 blur-[140px] pointer-events-none" />
// //       <div className="absolute bottom-[-10%] left-[-8%] w-[360px] h-[360px] rounded-full bg-red-100/50 blur-[120px] pointer-events-none" />

// //       {/* Hairline premium border */}
// //       <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />

// //       <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
// //         <div className="grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-10 lg:gap-14 min-h-[560px] py-14 lg:py-16">
// //           {/* LEFT */}
// //           <motion.div
// //             variants={container}
// //             initial="hidden"
// //             animate="visible"
// //             className="relative z-10"
// //           >
// //             {/* Badge */}
// //             <motion.div variants={fadeUp}>
// //               <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rose-200/80 text-rose-700 text-[11px] sm:text-xs font-semibold tracking-wide shadow-sm mb-5">
// //                 <span className="relative flex h-2 w-2">
// //                   <span className="absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75 animate-ping" />
// //                   <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600" />
// //                 </span>
// //                 Donate Blood, Save Lives
// //               </div>
// //             </motion.div>

// //             {/* Heading */}
// //             <motion.div variants={fadeUp}>
// //               <h1 className="text-[34px] sm:text-[42px] lg:text-[50px] xl:text-[54px] font-extrabold leading-[1.1] tracking-tight text-gray-950">
// //                 Give Blood
// //                 <br />
// //                 Give{" "}
// //                 <span className="relative inline-block">
// //                   <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
// //                     Hope.
// //                   </span>
// //                   <motion.span
// //                     initial={{ scaleX: 0 }}
// //                     animate={{ scaleX: 1 }}
// //                     transition={{ duration: 0.8, delay: 0.7 }}
// //                     className="absolute -bottom-1.5 left-0 w-full h-[3px] bg-gradient-to-r from-red-500 to-rose-400 rounded-full origin-left"
// //                   />
// //                 </span>
// //               </h1>
// //             </motion.div>

// //             {/* Description */}
// //             <motion.p
// //               variants={fadeUp}
// //               className="mt-5 max-w-[470px] text-sm sm:text-[15px] leading-[1.8] text-gray-600"
// //             >
// //               Your single donation can help save up to three lives. Be a hero.
// //               Donate blood today and make a difference in someone's life.
// //             </motion.p>

// //             {/* Buttons — small & premium */}
// //             <motion.div
// //               variants={fadeUp}
// //               className="flex flex-wrap items-center gap-2.5 mt-6"
// //             >
// //               <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
// //                 <Link
// //                   href="/donor-registration"
// //                   className="group inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-red-600 text-white text-[13px] sm:text-sm font-semibold shadow-md shadow-red-500/20 hover:bg-red-700 hover:shadow-red-500/30 transition-all"
// //                 >
// //                   <Heart size={15} className="fill-white" />
// //                   Donate Blood
// //                   <ArrowRight
// //                     size={15}
// //                     className="group-hover:translate-x-1 transition-transform"
// //                   />
// //                 </Link>
// //               </motion.div>

// //               <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
// //                 <Link
// //                   href="/blood-availability"
// //                   className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-rose-200 bg-white/70 backdrop-blur-sm text-rose-700 text-[13px] sm:text-sm font-semibold hover:bg-rose-50 hover:border-rose-300 transition-all"
// //                 >
// //                   <MapPin size={15} />
// //                   Find Blood Bank
// //                 </Link>
// //               </motion.div>
// //             </motion.div>

// //             {/* Stats — glass card */}
// //             {/* <motion.div
// //               variants={fadeUp}
// //               className="grid grid-cols-3 max-w-[500px] mt-8 p-4 rounded-2xl bg-white/70 backdrop-blur-md border border-rose-100 shadow-sm"
// //             >
// //               {stats.map((stat, index) => {
// //                 const Icon = stat.icon;
// //                 return (
// //                   <motion.div
// //                     key={stat.label}
// //                     whileHover={{ y: -3 }}
// //                     className={`px-3 sm:px-4 ${
// //                       index === 0 ? "pl-1 sm:pl-2" : ""
// //                     } ${index !== 2 ? "border-r border-rose-100" : ""}`}
// //                   >
// //                     <div className="flex items-center gap-1.5">
// //                       <Icon size={18} className="text-red-600 shrink-0" />
// //                       <span className="text-lg sm:text-xl font-extrabold text-gray-950">
// //                         {stat.number}
// //                       </span>
// //                     </div>
// //                     <p className="mt-1 text-[10px] sm:text-[11px] text-gray-500 font-medium">
// //                       {stat.label}
// //                     </p>
// //                   </motion.div>
// //                 );
// //               })}
// //             </motion.div> */}
// //           </motion.div>

// //           {/* RIGHT — decorative premium panel (no image) */}
// //           <motion.div
// //             initial={{ opacity: 0, x: reduceMotion ? 0 : 40 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
// //             className="relative hidden lg:flex items-center justify-center min-h-[440px]"
// //           >
// //             {/* Concentric rings */}
// //             <div className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-br from-rose-100 to-rose-200/60" />
// //             <div className="absolute w-[380px] h-[380px] rounded-full border border-rose-200/60" />
// //             <div className="absolute w-[460px] h-[460px] rounded-full border border-rose-100/70" />

// //             {/* Pulsing droplet center */}
// //             <motion.div
// //               animate={
// //                 reduceMotion
// //                   ? {}
// //                   : { scale: [1, 1.08, 1], y: [0, -8, 0] }
// //               }
// //               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// //               className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-[0_20px_50px_rgba(244,63,94,0.35)]"
// //             >
// //               <Droplet size={48} className="fill-white text-white" />
// //             </motion.div>

// //             {/* Floating info chips */}
// //             <motion.div
// //               animate={reduceMotion ? {} : { y: [0, -10, 0] }}
// //               transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
// //               className="absolute top-[14%] left-[4%] z-20 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-xl border border-rose-100 shadow-[0_8px_30px_rgba(244,63,94,0.12)]"
// //             >
// //               <div className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center">
// //                 <ShieldCheck size={15} className="text-rose-600" />
// //               </div>
// //               <div>
// //                 <p className="text-[9px] text-gray-500 leading-none mb-0.5">Safe & Certified</p>
// //                 <p className="text-[11px] font-bold text-gray-900">Verified Banks</p>
// //               </div>
// //             </motion.div>

// //             <motion.div
// //               animate={reduceMotion ? {} : { y: [0, 8, 0] }}
// //               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// //               className="absolute bottom-[16%] right-[2%] z-20 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-xl border border-rose-100 shadow-[0_8px_30px_rgba(244,63,94,0.12)]"
// //             >
// //               <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
// //                 <Activity size={15} className="text-emerald-600" />
// //               </div>
// //               <div>
// //                 <p className="text-[9px] text-gray-500 leading-none mb-0.5">Need Blood?</p>
// //                 <Link
// //                   href="/blood-request"
// //                   className="text-[11px] font-bold text-red-600 hover:text-red-700"
// //                 >
// //                   Request Now →
// //                 </Link>
// //               </div>
// //             </motion.div>

// //             <motion.div
// //               animate={reduceMotion ? {} : { y: [0, -7, 0] }}
// //               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
// //               className="absolute top-[42%] right-[6%] z-20 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-xl border border-rose-100 shadow-[0_8px_30px_rgba(244,63,94,0.12)]"
// //             >
// //               <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
// //                 <Clock size={15} className="text-amber-600" />
// //               </div>
// //               <div>
// //                 <p className="text-[9px] text-gray-500 leading-none mb-0.5">Quick Response</p>
// //                 <p className="text-[11px] font-bold text-gray-900">24/7 Available</p>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         </div>
// //       </div>

     
// //     </section>
// //   );
// // };

// // export default Hero;


// // "use client";

// // import React from "react";
// // import Link from "next/link";
// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   Droplet,
// //   Heart,
// //   ShieldCheck,
// //   Clock3,
// //   HeartHandshake,
// //   ArrowRight,
// //   CalendarDays,
// //   Activity,
// // } from "lucide-react";

// // const HeroSection = () => {
// //   const reduceMotion = useReducedMotion();

// //   const features = [
// //     { icon: ShieldCheck, title: "Safe & Quality", sub: "Blood" },
// //     { icon: Clock3, title: "24×7", sub: "Service" },
// //     { icon: HeartHandshake, title: "Dedicated", sub: "Medical Team" },
// //   ];

// //   return (
// //     <section className="relative isolate overflow-hidden bg-[#fff5f7]">

// //       {/* Background Decoration */}
// //       <div className="absolute inset-0 -z-10">
// //         <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
// //         <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-100/40 blur-3xl" />
// //       </div>

// //       <div className="relative mx-auto grid min-h-[680px] max-w-[1600px] items-center lg:grid-cols-[46%_54%]">

// //         {/* LEFT CONTENT */}
// //         <div className="relative z-20 px-6 pb-32 pt-14 sm:px-10 lg:pl-16 lg:pr-0 lg:py-16">

// //           {/* Small Heading */}
// //           <motion.div
// //             initial={reduceMotion ? false : { opacity: 0, y: 15 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.6 }}
// //             className="mb-5 flex items-center gap-4"
// //           >
// //             <span className="text-sm font-extrabold tracking-[4px] text-red-600">
// //               JABALPUR BLOOD BANK
// //             </span>
// //             <span className="h-px w-24 bg-red-300" />
// //           </motion.div>

// //           {/* Main Heading */}
// //           <motion.h1
// //             initial={reduceMotion ? false : { opacity: 0, y: 30 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             className="text-5xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-6xl xl:text-[76px]"
// //           >
// //             Donate Blood...
// //             <span className="block text-red-600">
// //               Save Lives...
// //             </span>
// //           </motion.h1>

// //           {/* Description */}
// //           <motion.p
// //             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.2, duration: 0.7 }}
// //             className="mt-6 max-w-lg text-lg leading-8 text-slate-800 sm:text-xl"
// //           >
// //             A single donation can bring
// //             <br className="hidden sm:block" />
// //             new hope to someone's life.
// //           </motion.p>

// //           {/* Heartbeat Decoration */}
// //           <div className="pointer-events-none absolute right-3 top-24 hidden text-red-500/80 xl:block">
// //             <svg width="180" height="125" viewBox="0 0 180 125" fill="none">
// //               <path
// //                 d="M90 112 C65 90 12 55 28 25 C42 0 76 14 90 36 C105 14 139 0 153 25 C169 55 115 90 90 112Z"
// //                 stroke="currentColor"
// //                 strokeWidth="3"
// //               />
// //               <path
// //                 d="M0 75 H45 L58 55 L72 100 L87 36 L103 75 H180"
// //                 stroke="currentColor"
// //                 strokeWidth="2.5"
// //                 strokeLinejoin="round"
// //               />
// //             </svg>
// //           </div>

// //           {/* Buttons */}
// //           <motion.div
// //             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.35 }}
// //             className="mt-7 flex flex-wrap gap-3"
// //           >
// //             <Link
// //               href="/donor-registration"
// //               className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
// //             >
// //               <Droplet size={23} fill="white" />
// //               Donate Now
// //               <ArrowRight
// //                 size={20}
// //                 className="transition-transform group-hover:translate-x-1"
// //               />
// //             </Link>

// //             <Link
// //               href="/blood-request"
// //               className="inline-flex items-center gap-3 rounded-full border-2 border-red-600 bg-white/80 px-7 py-4 font-bold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:text-white"
// //             >
// //               <CalendarDays size={21} />
// //               Book Appointment
// //             </Link>
// //           </motion.div>

// //           {/* Features */}
// //           <motion.div
// //             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.5 }}
// //             className="mt-9 grid max-w-[540px] grid-cols-3"
// //           >
// //             {features.map((item, index) => {
// //               const Icon = item.icon;

// //               return (
// //                 <div
// //                   key={item.title}
// //                   className={`flex flex-col items-center px-3 text-center ${
// //                     index !== 0 ? "border-l border-red-400" : ""
// //                   }`}
// //                 >
// //                   <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-red-600">
// //                     <Icon size={29} strokeWidth={2.5} />
// //                   </div>

// //                   <h3 className="text-sm font-bold text-slate-900">
// //                     {item.title}
// //                   </h3>

// //                   <p className="text-sm text-slate-800">
// //                     {item.sub}
// //                   </p>
// //                 </div>
// //               );
// //             })}
// //           </motion.div>
// //         </div>

// //         {/* RIGHT DONOR IMAGE */}
// //         <motion.div
// //           initial={reduceMotion ? false : { opacity: 0, x: 60 }}
// //           animate={{ opacity: 1, x: 0 }}
// //           transition={{ duration: 1 }}
// //           className="absolute inset-y-0 right-0 hidden w-[59%] lg:block"
// //         >
// //           <img
// //             src="/images/blood-donor-hero.jpg"
// //             alt="Blood donation with medical assistance"
// //             className="h-full w-full object-cover object-center"
// //           />

// //           {/* Blend Image With Background */}
// //           <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/30 to-transparent" />
// //         </motion.div>

// //         {/* Mobile Image */}
// //         <div className="relative z-10 mx-5 mb-32 overflow-hidden rounded-3xl shadow-xl lg:hidden">
// //           <img
// //             src="/images/blood-donor-hero.jpg"
// //             alt="Blood donation"
// //             className="h-[320px] w-full object-cover object-center"
// //           />
// //         </div>

// //       </div>

// //       {/* BOTTOM RED WAVE */}
// //       <div className="absolute bottom-0 left-0 z-30 w-full">
// //         <svg
// //           viewBox="0 0 1600 155"
// //           className="block h-auto w-full"
// //           preserveAspectRatio="none"
// //         >
// //           <defs>
// //             <linearGradient id="heroRed" x1="0" y1="0" x2="1600" y2="0">
// //               <stop offset="0%" stopColor="#DC2626" />
// //               <stop offset="55%" stopColor="#E60023" />
// //               <stop offset="100%" stopColor="#E11D48" />
// //             </linearGradient>
// //           </defs>

// //           <path
// //             d="M0 65 C250 5 370 115 620 70 C900 15 1070 125 1300 75 C1440 45 1510 30 1600 60 L1600 155 L0 155Z"
// //             fill="url(#heroRed)"
// //           />

// //           <path
// //             d="M0 65 C250 5 370 115 620 70 C900 15 1070 125 1300 75 C1440 45 1510 30 1600 60"
// //             fill="none"
// //             stroke="#FB7185"
// //             strokeWidth="5"
// //           />
// //         </svg>

// //         <div className="absolute bottom-5 left-6 flex items-center gap-4 text-white sm:left-12 lg:bottom-7">
// //           <Heart size={43} fill="white" strokeWidth={1.5} />
// //           <div className="h-10 w-px bg-white/70" />
// //           <p className="text-base font-semibold italic sm:text-xl">
// //             Together for a Healthier Community
// //           </p>
// //         </div>

// //         {/* Heartbeat Line */}
// //         <div className="absolute bottom-7 right-28 hidden text-white/90 lg:block">
// //           <Activity size={70} strokeWidth={1.4} />
// //         </div>

// //         {/* Slider Dots */}
// //         <div className="absolute bottom-9 right-7 hidden items-center gap-3 sm:flex">
// //           <span className="h-3 w-3 rounded-full bg-white" />
// //           <span className="h-3 w-3 rounded-full bg-white/50" />
// //           <span className="h-3 w-3 rounded-full border border-white" />
// //         </div>
// //       </div>

// //     </section>
// //   );
// // };

// // export default HeroSection;





// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   Heart,
//   ShieldCheck,
//   Clock3,
//   HeartHandshake,
//   ArrowRight,
//   CalendarDays,
//   Activity,
// } from "lucide-react";

// // Random image URLs — replace with your own JSON or API
// const heroImages = [
//   "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=1200&q=80",
//   "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1200&q=80",
//   "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=1200&q=80",
//   "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?w=1200&q=80",
// ];

// const HeroSection = () => {
//   const reduceMotion = useReducedMotion();
//   const heroImage = heroImages[Math.floor(Math.random() * heroImages.length)];

//   const features = [
//     { icon: ShieldCheck, title: "Safe & Quality", sub: "Blood" },
//     { icon: Clock3, title: "24×7", sub: "Service" },
//     { icon: HeartHandshake, title: "Dedicated", sub: "Medical Team" },
//   ];

//   return (
//     <section className="relative isolate overflow-hidden bg-[#fff5f7]">
//       {/* Background Decoration */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
//         <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-red-100/40 blur-3xl" />
//       </div>

//       <div className="relative mx-auto grid min-h-[560px] max-w-[1600px] items-center lg:grid-cols-[46%_54%]">
//         {/* LEFT CONTENT */}
//         <div className="relative z-20 px-6 pb-24 pt-12 sm:px-10 lg:pl-16 lg:pr-0 lg:py-12">
//           {/* Small Heading */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="mb-4 flex items-center gap-4"
//           >
//             <span className="text-sm font-extrabold tracking-[4px] text-red-600">
//               JABALPUR BLOOD BANK
//             </span>
//             <span className="h-px w-20 bg-red-300" />
//           </motion.div>

//           {/* Main Heading */}
//           <motion.h1
//             initial={reduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-6xl"
//           >
//             Donate Blood...
//             <span className="block text-red-600">Save Lives...</span>
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.7 }}
//             className="mt-5 max-w-md text-base leading-7 text-slate-800 sm:text-lg"
//           >
//             A single donation can bring
//             <br className="hidden sm:block" />
//             new hope to someone's life.
//           </motion.p>

//           {/* Heartbeat Decoration */}
//           <div className="pointer-events-none absolute right-3 top-24 hidden text-red-500/80 xl:block">
//             <svg width="140" height="100" viewBox="0 0 180 125" fill="none">
//               <path
//                 d="M90 112 C65 90 12 55 28 25 C42 0 76 14 90 36 C105 14 139 0 153 25 C169 55 115 90 90 112Z"
//                 stroke="currentColor"
//                 strokeWidth="3"
//               />
//               <path
//                 d="M0 75 H45 L58 55 L72 100 L87 36 L103 75 H180"
//                 stroke="currentColor"
//                 strokeWidth="2.5"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </div>

//           {/* Buttons */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.35 }}
//             className="mt-6 flex flex-wrap gap-3"
//           >
//             <Link
//               href="/donor-registration"
//               className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-6 py-3 font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
//             >
//               <Droplet size={20} fill="white" />
//               Donate Now
//               <ArrowRight
//                 size={18}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>

//             <Link
//               href="/blood-request"
//               className="inline-flex items-center gap-2.5 rounded-full border-2 border-red-600 bg-white/80 px-5 py-3 font-bold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:text-white"
//             >
//               <CalendarDays size={18} />
//               Book Appointment
//             </Link>
//           </motion.div>

//           {/* Features */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="mt-7 grid max-w-[480px] grid-cols-3"
//           >
//             {features.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <div
//                   key={item.title}
//                   className={`flex flex-col items-center px-2 text-center ${
//                     index !== 0 ? "border-l border-red-400" : ""
//                   }`}
//                 >
//                   <div className="mb-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-red-600">
//                     <Icon size={22} strokeWidth={2.5} />
//                   </div>
//                   <h3 className="text-xs font-bold text-slate-900">{item.title}</h3>
//                   <p className="text-xs text-slate-800">{item.sub}</p>
//                 </div>
//               );
//             })}
//           </motion.div>
//         </div>

//         {/* RIGHT DONOR IMAGE (desktop) */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, x: 60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="absolute inset-y-0 right-0 hidden w-[59%] lg:block"
//         >
//           <img
//             src={heroImage}
//             alt="Blood donation with medical assistance"
//             className="h-full w-full object-cover object-center"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/30 to-transparent" />
//         </motion.div>

//         {/* Mobile Image */}
//         <div className="relative z-10 mx-5 mb-24 overflow-hidden rounded-3xl shadow-xl lg:hidden">
//           <img
//             src={heroImage}
//             alt="Blood donation"
//             className="h-[260px] w-full object-cover object-center"
//           />
//         </div>
//       </div>

//       {/* BOTTOM RED WAVE */}
//       <div className="absolute bottom-0 left-0 z-30 w-full">
//         <svg
//           viewBox="0 0 1600 155"
//           className="block h-auto w-full"
//           preserveAspectRatio="none"
//         >
//           <defs>
//             <linearGradient id="heroRed" x1="0" y1="0" x2="1600" y2="0">
//               <stop offset="0%" stopColor="#DC2626" />
//               <stop offset="55%" stopColor="#E60023" />
//               <stop offset="100%" stopColor="#E11D48" />
//             </linearGradient>
//           </defs>
//           <path
//             d="M0 65 C250 5 370 115 620 70 C900 15 1070 125 1300 75 C1440 45 1510 30 1600 60 L1600 155 L0 155Z"
//             fill="url(#heroRed)"
//           />
//           <path
//             d="M0 65 C250 5 370 115 620 70 C900 15 1070 125 1300 75 C1440 45 1510 30 1600 60"
//             fill="none"
//             stroke="#FB7185"
//             strokeWidth="5"
//           />
//         </svg>

//         <div className="absolute bottom-4 left-6 flex items-center gap-3 text-white sm:left-12 lg:bottom-6">
//           <Heart size={36} fill="white" strokeWidth={1.5} />
//           <div className="h-8 w-px bg-white/70" />
//           <p className="text-sm font-semibold italic sm:text-lg">
//             Together for a Healthier Community
//           </p>
//         </div>

//         <div className="absolute bottom-6 right-28 hidden text-white/90 lg:block">
//           <Activity size={60} strokeWidth={1.4} />
//         </div>

//         <div className="absolute bottom-8 right-7 hidden items-center gap-2.5 sm:flex">
//           <span className="h-2.5 w-2.5 rounded-full bg-white" />
//           <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
//           <span className="h-2.5 w-2.5 rounded-full border border-white" />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   Heart,
//   ShieldCheck,
//   Clock3,
//   HeartHandshake,
//   ArrowRight,
//   CalendarDays,
//   Activity,
// } from "lucide-react";

// const HeroSection = () => {
//   const reduceMotion = useReducedMotion();

//   const features = [
//     { icon: ShieldCheck, title: "Safe & Quality", sub: "Blood" },
//     { icon: Clock3, title: "24×7", sub: "Service" },
//     { icon: HeartHandshake, title: "Dedicated", sub: "Medical Team" },
//   ];

//   return (
//     <section className="relative isolate overflow-hidden bg-[#fff5f7]">

//       {/* Background Decoration */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
//         <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-100/40 blur-3xl" />
//       </div>

//       <div className="relative mx-auto grid min-h-[680px] max-w-[1600px] items-center lg:grid-cols-[46%_54%]">

//         {/* LEFT CONTENT */}
//         <div className="relative z-20 px-6 pb-32 pt-14 sm:px-10 lg:pl-16 lg:pr-0 lg:py-16">

//           {/* Small Heading */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="mb-5 flex items-center gap-4"
//           >
//             <span className="text-sm font-extrabold tracking-[4px] text-red-600">
//               JABALPUR BLOOD BANK
//             </span>
//             <span className="h-px w-24 bg-red-300" />
//           </motion.div>

//           {/* Main Heading */}
//           <motion.h1
//             initial={reduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-5xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-6xl xl:text-[76px]"
//           >
//             Donate Blood...
//             <span className="block text-red-600">
//               Save Lives...
//             </span>
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.7 }}
//             className="mt-6 max-w-lg text-lg leading-8 text-slate-800 sm:text-xl"
//           >
//             A single donation can bring
//             <br className="hidden sm:block" />
//             new hope to someone's life.
//           </motion.p>

//           {/* Heartbeat Decoration */}
//           <div className="pointer-events-none absolute right-3 top-24 hidden text-red-500/80 xl:block">
//             <svg width="180" height="125" viewBox="0 0 180 125" fill="none">
//               <path
//                 d="M90 112 C65 90 12 55 28 25 C42 0 76 14 90 36 C105 14 139 0 153 25 C169 55 115 90 90 112Z"
//                 stroke="currentColor"
//                 strokeWidth="3"
//               />
//               <path
//                 d="M0 75 H45 L58 55 L72 100 L87 36 L103 75 H180"
//                 stroke="currentColor"
//                 strokeWidth="2.5"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </div>

//           {/* Buttons */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.35 }}
//             className="mt-7 flex flex-wrap gap-3"
//           >
//             <Link
//               href="/donor-registration"
//               className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
//             >
//               <Droplet size={23} fill="white" />
//               Donate Now
//               <ArrowRight
//                 size={20}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>

//             <Link
//               href="/blood-request"
//               className="inline-flex items-center gap-3 rounded-full border-2 border-red-600 bg-white/80 px-7 py-4 font-bold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:text-white"
//             >
//               <CalendarDays size={21} />
//               Book Appointment
//             </Link>
//           </motion.div>

//           {/* Features */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="mt-9 grid max-w-[540px] grid-cols-3"
//           >
//             {features.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.title}
//                   className={`flex flex-col items-center px-3 text-center ${
//                     index !== 0 ? "border-l border-red-400" : ""
//                   }`}
//                 >
//                   <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-red-600">
//                     <Icon size={29} strokeWidth={2.5} />
//                   </div>

//                   <h3 className="text-sm font-bold text-slate-900">
//                     {item.title}
//                   </h3>

//                   <p className="text-sm text-slate-800">
//                     {item.sub}
//                   </p>
//                 </div>
//               );
//             })}
//           </motion.div>
//         </div>

//         {/* RIGHT DONOR IMAGE */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, x: 60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="absolute inset-y-0 right-0 hidden w-[59%] lg:block"
//         >
//           <img
//             src="/images/blood-donor-hero.jpg"
//             alt="Blood donation with medical assistance"
//             className="h-full w-full object-cover object-center"
//           />

//           {/* Blend Image With Background */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/30 to-transparent" />
//         </motion.div>

//         {/* Mobile Image */}
//         <div className="relative z-10 mx-5 mb-32 overflow-hidden rounded-3xl shadow-xl lg:hidden">
//           <img
//             src="/images/blood-donor-hero.jpg"
//             alt="Blood donation"
//             className="h-[320px] w-full object-cover object-center"
//           />
//         </div>

//       </div>

//       {/* BOTTOM RED WAVE */}
//       <div className="absolute bottom-0 left-0 z-30 w-full">
//         <svg
//           viewBox="0 0 1600 155"
//           className="block h-auto w-full"
//           preserveAspectRatio="none"
//         >
//           <defs>
//             <linearGradient id="heroRed" x1="0" y1="0" x2="1600" y2="0">
//               <stop offset="0%" stopColor="#DC2626" />
//               <stop offset="55%" stopColor="#E60023" />
//               <stop offset="100%" stopColor="#E11D48" />
//             </linearGradient>
//           </defs>

//           <path
//             d="M0 65 C250 5 370 115 620 70 C900 15 1070 125 1300 75 C1440 45 1510 30 1600 60 L1600 155 L0 155Z"
//             fill="url(#heroRed)"
//           />

//           <path
//             d="M0 65 C250 5 370 115 620 70 C900 15 1070 125 1300 75 C1440 45 1510 30 1600 60"
//             fill="none"
//             stroke="#FB7185"
//             strokeWidth="5"
//           />
//         </svg>

        
//       </div>

//     </section>
//   );
// };

// export default HeroSection;




// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   ShieldCheck,
//   Clock3,
//   HeartHandshake,
//   ArrowRight,
//   CalendarDays,
// } from "lucide-react";

// const HeroSection = () => {
//   const reduceMotion = useReducedMotion();
//   const [activeSlide, setActiveSlide] = useState(0);

//   const features = [
//     { icon: ShieldCheck, title: "Safe & Quality", sub: "Blood" },
//     { icon: Clock3, title: "24×7", sub: "Service" },
//     { icon: HeartHandshake, title: "Dedicated", sub: "Medical Team" },
//   ];

//   // Add your images in public/images/
//   const slides = [
//     "/images/blood-donor-hero.jpg",
//     "/images/blood-donor-2.jpg",
//     "/images/blood-donor-3.jpg",
//   ];

//   useEffect(() => {
//     if (reduceMotion) return;

//     const interval = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % slides.length);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [reduceMotion, slides.length]);

//   return (
//     <section className="relative isolate overflow-hidden bg-[#fff5f7]">

//       {/* Background Decoration */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
//         <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-100/40 blur-3xl" />
//       </div>

//       <div className="relative mx-auto grid min-h-[540px] max-w-[1600px] items-center lg:grid-cols-[46%_54%]">

//         {/* LEFT CONTENT */}
//         <div className="relative z-20 px-6 pb-24 pt-10 sm:px-10 lg:pl-16 lg:pr-0 lg:py-10">

//           {/* Small Heading */}
//           {/* <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="mb-4 flex items-center gap-4"
//           >
//             <span className="text-xs font-extrabold tracking-[4px] text-red-600 sm:text-sm">
//               JABALPUR BLOOD BANK
//             </span>
//             <span className="h-px w-20 bg-red-300" />
//           </motion.div> */}

//           {/* Main Heading */}
//           <motion.h1
//             initial={reduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-[66px]"
//           >
//             Donate Blood...
//             <span className="block text-red-600">
//               Save Lives...
//             </span>
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.7 }}
//             className="mt-5 max-w-lg text-base leading-7 text-slate-800 sm:text-lg"
//           >
//             A single donation can bring
//             <br className="hidden sm:block" />
//             new hope to someone's life.
//           </motion.p>

        
//           {/* Buttons */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.35 }}
//             className="mt-6 flex flex-wrap gap-3"
//           >
//             <Link
//               href="/donor-registration"
//               className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:text-base"
//             >
//               <Droplet size={21} fill="white" />
//               Donate Now
//               <ArrowRight
//                 size={19}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>

//             <Link
//               href="/blood-request"
//               className="inline-flex items-center gap-3 rounded-full border-2 border-red-600 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:text-white sm:text-base"
//             >
//               <CalendarDays size={19} />
//               Book Appointment
//             </Link>
//           </motion.div>

//           {/* Features */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="mt-7 grid max-w-[500px] grid-cols-3"
//           >
//             {features.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.title}
//                   className={`flex flex-col items-center px-2 text-center ${
//                     index !== 0 ? "border-l border-red-300" : ""
//                   }`}
//                 >
//                   <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-red-600 sm:h-12 sm:w-12">
//                     <Icon size={24} strokeWidth={2.5} />
//                   </div>

//                   <h3 className="text-xs font-bold text-slate-900 sm:text-sm">
//                     {item.title}
//                   </h3>

//                   <p className="text-xs text-slate-800 sm:text-sm">
//                     {item.sub}
//                   </p>
//                 </div>
//               );
//             })}
//           </motion.div>
//         </div>

//         {/* RIGHT IMAGE SLIDER */}
//         <div className="absolute inset-y-0 right-0 hidden w-[59%] overflow-hidden lg:block">

//           <AnimatePresence mode="sync">
//             <motion.img
//               key={activeSlide}
//               src={slides[activeSlide]}
//               alt="Blood donation with medical assistance"
//               initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 1 }}
//               className="absolute inset-0 h-full w-full object-cover object-center"
//             />
//           </AnimatePresence>

//           {/* Image Blend */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/30 to-transparent" />

//           {/* Slider Indicators */}
//           <div className="absolute bottom-24 right-12 z-20 flex gap-2">
//             {slides.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setActiveSlide(index)}
//                 aria-label={`Show slide ${index + 1}`}
//                 className={`h-2.5 rounded-full transition-all duration-300 ${
//                   activeSlide === index
//                     ? "w-8 bg-red-600"
//                     : "w-2.5 bg-white/80 hover:bg-red-400"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>

//         {/* MOBILE IMAGE SLIDER */}
//         <div className="relative z-10 mx-5 mb-24 overflow-hidden rounded-2xl shadow-xl lg:hidden">

//           <div className="relative h-[220px] sm:h-[280px]">
//             <AnimatePresence mode="sync">
//               <motion.img
//                 key={activeSlide}
//                 src={slides[activeSlide]}
//                 alt="Blood donation"
//                 initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="absolute inset-0 h-full w-full object-cover"
//               />
//             </AnimatePresence>
//           </div>

//           {/* Mobile Indicators */}
//           <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
//             {slides.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setActiveSlide(index)}
//                 aria-label={`Show slide ${index + 1}`}
//                 className={`h-2 rounded-full transition-all duration-300 ${
//                   activeSlide === index
//                     ? "w-7 bg-red-600"
//                     : "w-2 bg-white"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>

//       </div>

//       {/* BOTTOM RED WAVE */}
//       <div className="absolute bottom-0 left-0 z-30 w-full">
//        <svg
//           className="absolute bottom-0 left-0 h-[105px] w-full"
//           viewBox="0 0 1440 120"
//           preserveAspectRatio="none"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >

//           <path
//             d="M0 40 C100 80 160 5 260 28 C350 48 400 0 490 20 C590 45 640 72 740 40 C840 8 910 12 1000 38 C1100 68 1160 0 1250 22 C1340 45 1390 10 1440 28 L1440 120 L0 120 Z"
//             fill="#7F1D1D"
//             opacity="0.55"
//           />

//           <path
//             d="M0 58 C100 90 170 25 270 42 C370 60 410 12 500 32 C600 52 660 80 760 50 C860 20 920 22 1010 48 C1110 78 1170 15 1260 36 C1350 58 1400 24 1440 42 L1440 120 L0 120 Z"
//             fill="#DC2626"
//             opacity="0.65"
//           />

//           <path
//             d="M0 75 C110 100 180 48 280 58 C380 70 430 28 520 45 C620 65 680 88 780 65 C880 40 950 40 1040 62 C1140 88 1200 38 1290 52 C1370 65 1410 42 1440 54 L1440 120 L0 120 Z"
//             fill="#DC2626"
//           />

//         </svg>
//       </div>

//     </section>
//   );
// };

// export default HeroSection;


"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Droplet,
  ShieldCheck,
  Clock3,
  HeartHandshake,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// BLOOD BANK HERO SLIDES
const heroSlides = [
  {
    id: 1,
    image: "/images/donation-camp01.png",
    badge: "Be a Life Saver",
    title: "Donate Blood.",
    highlight: "Save Lives.",
    description:
      "Your one blood donation can bring new hope to someone in need. Step forward and become a life saver.",
    cardTitle: "Every Drop Matters",
    cardText:
      "Your blood donation can give someone another chance at life.",
  },
  {
    id: 2,
    image: "/images/heropage.png",
    badge: "Safe & Quality Blood",
    title: "Safe Blood.",
    highlight: "Healthy Lives.",
    description:
      "We are committed to providing safe, tested and quality blood through responsible blood banking services.",
    cardTitle: "Quality Blood Care",
    cardText:
      "Safe blood collection, testing and responsible storage.",
  },
  {
    id: 3,
    image: "/images/donor-reg.png",
    badge: "Join Our Donor Community",
    title: "Be Someone's",
    highlight: "Reason to Live.",
    description:
      "Become a voluntary blood donor and join a community dedicated to helping patients during critical moments.",
    cardTitle: "Become a Donor",
    cardText:
      "Join hands with us and make a difference in someone's life.",
  },
  {
    id: 4,
    image: "/images/emergency-blood.jpg",
    badge: "24×7 Emergency Support",
    title: "Blood Support.",
    highlight: "Whenever Needed.",
    description:
      "Timely blood support can make a life-changing difference. We are dedicated to helping patients when every moment matters.",
    cardTitle: "Emergency Blood Support",
    cardText:
      "Dedicated blood bank assistance for patients in need.",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Quality",
    sub: "Blood",
  },
  {
    icon: Clock3,
    title: "24×7",
    sub: "Service",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated",
    sub: "Medical Team",
  },
];

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = heroSlides[activeSlide];

  // AUTOMATIC SLIDER
  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#fff5f7]">

      {/* BACKGROUND DECORATION */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />

        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-red-100/40 blur-3xl" />
      </div>

      {/* MAIN HERO */}
      <div className="relative mx-auto grid min-h-[470px] max-w-[1600px] items-center lg:min-h-[490px] lg:grid-cols-[46%_54%]">

        {/* LEFT CONTENT */}
        <div className="relative z-20 px-5 pb-8 pt-10 sm:px-10 lg:py-12 lg:pl-16 lg:pr-4">

          {/* DYNAMIC BADGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.badge}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/80 px-3.5 py-2 shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-red-600" />

              <span className="text-[11px] font-bold tracking-wide text-red-700 sm:text-xs">
                {currentSlide.badge}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* DYNAMIC HEADING */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
            >
              <h1 className="text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-[44px] xl:text-[54px]">
                {currentSlide.title}

                <span className="block text-red-600">
                  {currentSlide.highlight}
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* ACTION BUTTONS */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <Link
              href="/donor-registration"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Droplet size={18} fill="white" />

              Donate Now

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            {/* <Link
              href="/blood-request"
              className="inline-flex items-center gap-2 rounded-full border border-red-500 bg-white/90 px-5 py-3 text-sm font-bold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:text-white"
            >
              <CalendarDays size={17} />

              Book Appointment
            </Link> */}
          </motion.div>

          {/* FEATURES */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-7 grid max-w-[440px] grid-cols-3"
          >
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`flex flex-col items-center px-2 text-center ${
                    index !== 0 ? "border-l border-rose-200" : ""
                  }`}
                >
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-red-600 sm:h-11 sm:w-11">
                    <Icon size={21} strokeWidth={2.2} />
                  </div>

                  <h3 className="text-[11px] font-bold text-slate-900 sm:text-xs">
                    {item.title}
                  </h3>

                  <p className="text-[11px] text-slate-600 sm:text-xs">
                    {item.sub}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* DESKTOP IMAGE SLIDER */}
        <div className="absolute inset-y-0 right-0 hidden w-[59%] overflow-hidden lg:block">

          <AnimatePresence mode="sync">
            <motion.img
              key={currentSlide.image}
              src={currentSlide.image}
              alt={currentSlide.cardTitle}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 1.04 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>

          {/* IMAGE BLEND */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/35 to-transparent" />

          {/* SLIDE INFORMATION CARD */}
          {/* <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.cardTitle}
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-24 right-12 z-20 max-w-[270px] rounded-xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur-md"
            >
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <Droplet size={20} fill="currentColor" />
                </div>

                <h3 className="text-sm font-extrabold text-slate-900">
                  {currentSlide.cardTitle}
                </h3>
              </div>

              <p className="text-xs leading-5 text-slate-600">
                {currentSlide.cardText}
              </p>
            </motion.div>
          </AnimatePresence> */}

          <AnimatePresence mode="wait">
  <motion.div
    key={currentSlide.cardTitle}
    initial={reduceMotion ? false : { opacity: 0, y: 15, scale: 0.97 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 10 }}
    transition={{ duration: 0.4 }}
    className="absolute bottom-24 right-12 z-20 max-w-[270px] overflow-hidden rounded-xl border border-red-200/70 bg-gradient-to-br from-red-400 via-red-500 to-rose-400 p-4 shadow-lg shadow-rose-200/50"
  >
    {/* Watermark */}
    <Droplet
      size={100}
      fill="currentColor"
      className="pointer-events-none absolute -right-5 -top-6 rotate-12 text-white/15"
    />

    <div className="relative z-10">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white">
          <Droplet size={18} fill="currentColor" />
        </div>

        <h3 className="text-sm font-extrabold text-white">
          {currentSlide.cardTitle}
        </h3>
      </div>

      <p className="text-xs leading-5 text-white/95">
        {currentSlide.cardText}
      </p>
    </div>
  </motion.div>
</AnimatePresence>
            

          {/* SLIDER CONTROLS */}
          <div className="absolute bottom-7 right-10 z-30 flex items-center gap-2">

            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-red-600 hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>

            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-7 bg-red-600"
                    : "w-2 bg-white shadow hover:bg-rose-400"
                }`}
              />
            ))}

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-red-600 hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* MOBILE IMAGE SLIDER */}
        <div className="relative z-10 mx-5 mb-24 overflow-hidden rounded-2xl shadow-lg lg:hidden">

          <div className="relative h-[210px] overflow-hidden sm:h-[270px]">

            <AnimatePresence mode="sync">
              <motion.img
                key={currentSlide.image}
                src={currentSlide.image}
                alt={currentSlide.cardTitle}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, scale: 1.04 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* MOBILE CARD */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 to-transparent px-4 pb-9 pt-12">
              <h3 className="text-sm font-bold text-white">
                {currentSlide.cardTitle}
              </h3>

              <p className="mt-1 text-xs text-white/85">
                {currentSlide.cardText}
              </p>
            </div>

            {/* MOBILE PREVIOUS/NEXT */}
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-red-600 shadow"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-red-600 shadow"
            >
              <ChevronRight size={18} />
            </button>

            {/* MOBILE INDICATORS */}
            <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "w-7 bg-red-500"
                      : "w-2 bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROSE WAVE */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-30 w-full">
        <svg
          className="absolute bottom-0 left-0 h-[65px] w-full sm:h-[80px] lg:h-[90px]"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 40 C100 80 160 5 260 28 C350 48 400 0 490 20 C590 45 640 72 740 40 C840 8 910 12 1000 38 C1100 68 1160 0 1250 22 C1340 45 1390 10 1440 28 L1440 120 L0 120 Z"
            fill="#FBCFE8"
            opacity="0.55"
          />

          <path
            d="M0 58 C100 90 170 25 270 42 C370 60 410 12 500 32 C600 52 660 80 760 50 C860 20 920 22 1010 48 C1110 78 1170 15 1260 36 C1350 58 1400 24 1440 42 L1440 120 L0 120 Z"
            fill="#FDA4AF"
            opacity="0.65"
          />

          <path
            d="M0 75 C110 100 180 48 280 58 C380 70 430 28 520 45 C620 65 680 88 780 65 C880 40 950 40 1040 62 C1140 88 1200 38 1290 52 C1370 65 1410 42 1440 54 L1440 120 L0 120 Z"
            fill="#FB7185"
            opacity="0.8"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

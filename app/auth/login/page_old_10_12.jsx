
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   Mail,
//   LockKeyhole,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   Heart,
//   ShieldCheck,
//   HeartPulse,
//   Sparkles,
// } from "lucide-react";

// import CurrentYear from "../../components/common/CurrentYear";

// export default function Loginpage() {
//   const reduceMotion = useReducedMotion();

//   const [showPassword, setShowPassword] = useState(false);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Login Data:", formData);

//     // Connect your login API here
//   };

//   const fadeUp = {
//     hidden: { opacity: 0, y: reduceMotion ? 0 : 15 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.45 },
//     },
//   };

//   return (
//     <main className="h-dvh w-full overflow-hidden bg-[#f7f7fa] flex items-center justify-center p-3 sm:p-5">

//       {/* Background Decoration */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-rose-100/60 blur-3xl" />
//         <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-red-100/50 blur-3xl" />
//       </div>

//       {/* Main Card */}
//       <div className="relative z-10 w-full max-w-[1050px] h-full max-h-[680px] min-h-0 grid lg:grid-cols-2 bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-100 shadow-[0_20px_70px_rgba(50,20,35,0.10)]">

//         {/* LEFT PANEL */}
//         <section className="hidden lg:flex relative flex-col justify-between overflow-hidden bg-[#310d1b] p-7 xl:p-10">

//           {/* Gradient */}
//           <div className="absolute inset-0 bg-gradient-to-br from-[#310d1b] via-[#690e29] to-[#bd1839]" />

//           {/* Decorative Circles */}
//           <div className="absolute -top-28 -right-20 w-80 h-80 rounded-full border border-white/10" />
//           <div className="absolute -top-16 -right-8 w-60 h-60 rounded-full border border-white/10" />
//           <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-red-500/20 blur-3xl" />

//           {/* Logo */}
//           <div className="relative z-10">
//             <Link href="/" className="flex items-center gap-3 w-fit">
//               <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
//                 <Droplet size={25} className="text-red-600 fill-red-100" />
//               </div>

//               <div>
//                 <h2 className="text-lg font-extrabold text-white">
//                   Jabalpur <span className="text-rose-300">BloodBank</span>
//                 </h2>
//                 <p className="text-[9px] uppercase tracking-[2px] text-white/60 mt-0.5">
//                   Blood Bank & Donation
//                 </p>
//               </div>
//             </Link>
//           </div>

//           {/* Content */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="relative z-10 max-w-sm"
//           >
//             <span className="inline-flex items-center gap-2 text-rose-200 text-[10px] uppercase tracking-[2px] font-bold">
//               <Heart size={13} fill="currentColor" />
//               Every Drop Counts
//             </span>

//             <h1 className="text-4xl xl:text-[42px] leading-[1.15] font-extrabold text-white mt-4">
//               Together,
//               <br />
//               We <span className="text-rose-300">Save Lives.</span>
//             </h1>

//             <p className="text-[13px] leading-6 text-white/65 mt-4 max-w-[330px]">
//               Join our blood donation community. Every donor is a hero,
//               and every drop can bring someone a new tomorrow.
//             </p>
//           </motion.div>

//           {/* Illustration */}
//           <div className="relative z-10 flex items-center justify-center">

//             <motion.div
//               animate={
//                 reduceMotion
//                   ? {}
//                   : { y: [0, -8, 0], rotate: [0, 2, 0] }
//               }
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="relative w-44 h-44 xl:w-48 xl:h-48 rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-sm flex items-center justify-center"
//             >
//               <div className="absolute inset-4 rounded-full border border-white/10" />

//               <div className="w-28 h-28 rounded-full bg-white/10 flex items-center justify-center">
//                 <Droplet
//                   size={78}
//                   strokeWidth={1.2}
//                   className="text-white fill-red-500"
//                 />
//               </div>

//               <div className="absolute top-4 right-1 w-10 h-10 rounded-xl bg-white text-red-600 flex items-center justify-center shadow-lg">
//                 <HeartPulse size={21} />
//               </div>

//               <div className="absolute bottom-4 left-1 w-10 h-10 rounded-xl bg-rose-200 text-red-700 flex items-center justify-center shadow-lg">
//                 <Heart size={19} fill="currentColor" />
//               </div>

//               <motion.div
//                 animate={reduceMotion ? {} : { scale: [1, 1.15, 1] }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                 }}
//                 className="absolute -top-2 left-8"
//               >
//                 <Sparkles size={19} className="text-rose-200" />
//               </motion.div>
//             </motion.div>
//           </div>

//           {/* Bottom */}
//           <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4">
//             <span className="text-[10px] text-white/60 flex items-center gap-2">
//               <ShieldCheck size={14} />
//               Secure Member Access
//             </span>

//             <span className="text-[10px] text-white/60">
//               Saving Lives Together
//             </span>
//           </div>
//         </section>

//         {/* RIGHT PANEL */}
//         <section className="min-w-0 min-h-0 flex items-center justify-center overflow-hidden px-5 py-4 sm:px-8 lg:px-8 xl:px-12">

//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: {
//                 transition: {
//                   staggerChildren: 0.08,
//                 },
//               },
//             }}
//             className="w-full max-w-[370px] max-h-full"
//           >

//             {/* Mobile Logo */}
//             <motion.div variants={fadeUp}>
//               <Link
//                 href="/"
//                 className="flex lg:hidden items-center justify-center gap-2 mb-5"
//               >
//                 <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center shadow-md shadow-red-200">
//                   <Droplet size={22} className="text-white fill-white/20" />
//                 </div>

//                 <div>
//                   <h2 className="font-extrabold text-gray-900 text-base">
//                     Jabalpur <span className="text-red-600">BloodBank</span>
//                   </h2>
//                   <p className="text-[8px] text-gray-400 tracking-[2px] uppercase">
//                     Blood Bank & Donation
//                   </p>
//                 </div>
//               </Link>
//             </motion.div>

//             {/* Heading */}
//             <motion.div variants={fadeUp} className="mb-5 sm:mb-6">
//               <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-3">
//                 <LockKeyhole size={20} className="text-red-600" />
//               </div>

//               <p className="text-[10px] font-bold uppercase tracking-[2px] text-red-600">
//                 Welcome Back
//               </p>

//               <h2 className="text-2xl sm:text-[28px] font-extrabold text-gray-900 mt-1.5 leading-tight">
//                 Sign in to your account
//               </h2>

//               <p className="text-xs sm:text-[13px] text-gray-400 mt-2">
//                 Enter your credentials to continue.
//               </p>
//             </motion.div>

//             {/* Login Form */}
//             <motion.form
//               variants={fadeUp}
//               onSubmit={handleSubmit}
//               className="space-y-4"
//             >

//               {/* Email */}
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-700 mb-1.5">
//                   Email Address
//                 </label>

//                 <div className="relative">
//                   <Mail
//                     size={16}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
//                   />

//                   <input
//                     type="email"
//                     required
//                     autoComplete="email"
//                     value={formData.email}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         email: e.target.value,
//                       })
//                     }
//                     placeholder="name@example.com"
//                     className="w-full h-11 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50/70 text-[13px] text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div>
//                 <div className="flex items-center justify-between mb-1.5">
//                   <label className="text-[11px] font-bold text-gray-700">
//                     Password
//                   </label>

//                   <Link
//                     href="/auth/forgot-password"
//                     className="text-[10px] font-bold text-red-600 hover:text-red-700 transition"
//                   >
//                     Forgot password?
//                   </Link>
//                 </div>

//                 <div className="relative">
//                   <LockKeyhole
//                     size={16}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
//                   />

//                   <input
//                     type={showPassword ? "text" : "password"}
//                     required
//                     autoComplete="current-password"
//                     value={formData.password}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         password: e.target.value,
//                       })
//                     }
//                     placeholder="Enter your password"
//                     className="w-full h-11 pl-10 pr-11 rounded-xl border border-gray-200 bg-gray-50/70 text-[13px] text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition"
//                   >
//                     {showPassword ? (
//                       <EyeOff size={16} />
//                     ) : (
//                       <Eye size={16} />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {/* Remember Me */}
//               <div className="flex items-center justify-between pt-0.5">
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={formData.remember}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         remember: e.target.checked,
//                       })
//                     }
//                     className="w-3.5 h-3.5 accent-red-600 cursor-pointer"
//                   />

//                   <span className="text-[11px] text-gray-500">
//                     Remember me
//                   </span>
//                 </label>

//                 <span className="flex items-center gap-1 text-[10px] text-gray-400">
//                   <ShieldCheck size={13} className="text-green-600" />
//                   Secure Login
//                 </span>
//               </div>

//               {/* Submit Button */}
//               <motion.button
//                 whileHover={reduceMotion ? {} : { y: -2 }}
//                 whileTap={reduceMotion ? {} : { scale: 0.98 }}
//                 type="submit"
//                 className="group w-full h-11 flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white text-[13px] font-bold shadow-lg shadow-red-200/60 hover:shadow-red-300 transition-all"
//               >
//                 Sign In

//                 <ArrowRight
//                   size={16}
//                   className="group-hover:translate-x-1 transition-transform"
//                 />
//               </motion.button>
//             </motion.form>

//             {/* Divider */}
//             <motion.div
//               variants={fadeUp}
//               className="relative flex items-center gap-3 my-5"
//             >
//               <div className="h-px flex-1 bg-gray-100" />

//               <span className="text-[9px] text-gray-400 uppercase tracking-wider whitespace-nowrap">
//                 Jabalpur BloodBank
//               </span>

//               <div className="h-px flex-1 bg-gray-100" />
//             </motion.div>

//             {/* Information */}
//             <motion.div
//               variants={fadeUp}
//               className="rounded-xl bg-rose-50/70 border border-rose-100 p-3 flex items-start gap-2.5"
//             >
//               <Heart
//                 size={16}
//                 className="text-red-500 mt-0.5 shrink-0"
//               />

//               <p className="text-[10px] sm:text-[11px] text-gray-500 leading-[1.6]">
//                 Your account helps us stay connected with a community
//                 dedicated to saving lives.
//               </p>
//             </motion.div>

//             {/* Footer */}
//             <motion.p
//               variants={fadeUp}
//               className="text-center text-[9px] text-gray-400 mt-5"
//             >
//               © <CurrentYear /> Jabalpur BloodBank. All rights reserved.
//             </motion.p>

//           </motion.div>
//         </section>
//       </div>
//     </main>
//   );
// }




// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Droplet,
//   Mail,
//   LockKeyhole,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   Heart,
//   ShieldCheck,
//   HeartPulse,
//   Sparkles,
//   Activity,
//   CheckCircle2,
// } from "lucide-react";

// import CurrentYear from "../../components/common/CurrentYear";

// export default function Loginpage() {
//   const reduceMotion = useReducedMotion();
//   const [showPassword, setShowPassword] = useState(false);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Login Data:", formData);

//     // Connect your login API here
//   };

//   const fadeUp = {
//     hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.55, ease: "easeOut" },
//     },
//   };

//   return (
//     <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-100 p-3 sm:p-5">

//       {/* Animated Background */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">

//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : { x: [0, 55, 0], y: [0, 35, 0], scale: [1, 1.12, 1] }
//           }
//           transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-red-300/30 blur-[100px]"
//         />

//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : { x: [0, -50, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }
//           }
//           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-40 -right-32 h-[480px] w-[480px] rounded-full bg-rose-300/40 blur-[110px]"
//         />

//         <motion.div
//           animate={
//             reduceMotion ? {} : { y: [0, -25, 0], x: [0, 20, 0] }
//           }
//           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute left-[45%] top-[20%] h-52 w-52 rounded-full bg-red-200/20 blur-[80px]"
//         />

//         {/* Small Decorative Dots */}
//         <div className="absolute left-[12%] top-[30%] h-2 w-2 rounded-full bg-red-400/40" />
//         <div className="absolute right-[15%] top-[25%] h-3 w-3 rounded-full bg-rose-400/40" />
//         <div className="absolute bottom-[20%] left-[35%] h-2 w-2 rounded-full bg-red-300/50" />

//       </div>

//       {/* Main Login Card */}
//       <motion.div
//         initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 0.65, ease: "easeOut" }}
//         className="relative z-10 grid h-full max-h-[690px] min-h-0 w-full max-w-[1050px] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_25px_90px_rgba(220,38,38,0.13)] sm:rounded-[28px] lg:grid-cols-2"
//       >

//         {/* LEFT PANEL */}
//         <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-rose-500 p-8 xl:p-10 lg:flex">

//           {/* Background Effects */}
//           <div className="pointer-events-none absolute inset-0 overflow-hidden">

//             <motion.div
//               animate={reduceMotion ? {} : { rotate: 360 }}
//               transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
//               className="absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full border border-white/20"
//             />

//             <motion.div
//               animate={reduceMotion ? {} : { rotate: -360 }}
//               transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
//               className="absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-white/20"
//             />

//             <div className="absolute -bottom-40 -left-24 h-[400px] w-[400px] rounded-full bg-white/10 blur-3xl" />

//             <motion.div
//               animate={reduceMotion ? {} : { y: [0, -20, 0] }}
//               transition={{ duration: 6, repeat: Infinity }}
//               className="absolute right-10 top-[35%] h-20 w-20 rounded-full bg-white/10 blur-2xl"
//             />

//           </div>

//           {/* Logo */}
//           <div className="relative z-10">
//             <Link href="/" className="flex w-fit items-center gap-3">

//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-lg">
//                 <Droplet size={27} className="fill-red-100 text-red-600" />
//               </div>

//               <div>
//                 <h2 className="text-lg font-extrabold text-white">
//                   Jabalpur <span className="text-red-100">BloodBank</span>
//                 </h2>
//                 <p className="mt-0.5 text-[9px] uppercase tracking-[2px] text-white/75">
//                   Blood Bank & Donation
//                 </p>
//               </div>

//             </Link>
//           </div>

//           {/* Main Content */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="relative z-10 max-w-sm"
//           >

//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
//               <Heart size={13} fill="currentColor" />
//               Every Drop Counts
//             </div>

//             <h1 className="text-4xl font-extrabold leading-[1.15] text-white xl:text-[45px]">
//               Together,
//               <br />
//               We <span className="text-red-100">Save Lives.</span>
//             </h1>

//             <p className="mt-5 max-w-[330px] text-[13px] leading-6 text-white/85">
//               Join our blood donation community. Every donor is a hero,
//               and every drop can bring someone a new tomorrow.
//             </p>

//             <div className="mt-7 flex items-center gap-3">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((item) => (
//                   <div
//                     key={item}
//                     className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-red-500 bg-white text-red-600"
//                   >
//                     <Heart size={13} fill="currentColor" />
//                   </div>
//                 ))}
//               </div>

//               <div>
//                 <p className="text-xs font-bold text-white">
//                   Be someone's hero
//                 </p>
//                 <p className="text-[10px] text-white/75">
//                   Your kindness saves lives
//                 </p>
//               </div>
//             </div>

//           </motion.div>

//           {/* Animated Blood Drop */}
//           <div className="relative z-10 flex items-center justify-center py-2">

//             <motion.div
//               animate={
//                 reduceMotion
//                   ? {}
//                   : { y: [0, -12, 0], rotate: [0, 3, -3, 0] }
//               }
//               transition={{
//                 duration: 5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-2xl backdrop-blur-md xl:h-52 xl:w-52"
//             >

//               <div className="absolute inset-4 rounded-full border border-white/25" />

//               <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15">
//                 <Droplet
//                   size={88}
//                   strokeWidth={1.3}
//                   className="fill-white text-white"
//                 />
//               </div>

//               <motion.div
//                 animate={reduceMotion ? {} : { scale: [1, 1.12, 1] }}
//                 transition={{ duration: 2.5, repeat: Infinity }}
//                 className="absolute -right-2 top-8 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-red-600 shadow-xl"
//               >
//                 <HeartPulse size={23} />
//               </motion.div>

//               <div className="absolute -bottom-2 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-red-600 shadow-lg">
//                 <Heart size={19} fill="currentColor" />
//               </div>

//               <motion.div
//                 animate={reduceMotion ? {} : { rotate: 360, scale: [1, 1.2, 1] }}
//                 transition={{ duration: 6, repeat: Infinity }}
//                 className="absolute -left-3 top-5 text-white"
//               >
//                 <Sparkles size={23} />
//               </motion.div>

//             </motion.div>

//           </div>

//           {/* Bottom */}
//           <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-4">
//             <span className="flex items-center gap-2 text-[10px] text-white/85">
//               <ShieldCheck size={15} />
//               Secure Member Access
//             </span>

//             <span className="text-[10px] text-white/85">
//               Saving Lives Together
//             </span>
//           </div>

//         </section>

//         {/* RIGHT PANEL */}
//         <section className="flex min-h-0 min-w-0 items-center justify-center overflow-y-auto bg-white/95 px-5 py-5 sm:px-9 lg:px-10 xl:px-14">

//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: {
//                 transition: { staggerChildren: 0.09 },
//               },
//             }}
//             className="w-full max-w-[370px] py-2"
//           >

//             {/* Mobile Logo */}
//             <motion.div variants={fadeUp}>
//               <Link
//                 href="/"
//                 className="mb-6 flex items-center justify-center gap-2 lg:hidden"
//               >
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-500 shadow-lg shadow-red-200">
//                   <Droplet size={23} className="fill-white/20 text-white" />
//                 </div>

//                 <div>
//                   <h2 className="text-base font-extrabold text-gray-900">
//                     Jabalpur <span className="text-red-600">BloodBank</span>
//                   </h2>
//                   <p className="text-[8px] uppercase tracking-[2px] text-gray-400">
//                     Blood Bank & Donation
//                   </p>
//                 </div>
//               </Link>
//             </motion.div>

//             {/* Heading */}
//             <motion.div variants={fadeUp} className="mb-6">

//               <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
//                 <LockKeyhole size={21} />
//               </div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-red-600">
//                 Welcome Back
//               </p>

//               <h2 className="mt-1.5 text-2xl font-extrabold leading-tight text-gray-900 sm:text-[29px]">
//                 Sign in to your account
//               </h2>

//               <p className="mt-2 text-xs text-gray-400">
//                 Enter your credentials to continue.
//               </p>

//             </motion.div>

//             {/* Login Form */}
//             <motion.form
//               variants={fadeUp}
//               onSubmit={handleSubmit}
//               className="space-y-4"
//             >

//               {/* Email */}
//               <div>
//                 <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
//                   Email Address
//                 </label>

//                 <div className="group relative">
//                   <Mail
//                     size={16}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-red-500"
//                   />

//                   <input
//                     type="email"
//                     required
//                     autoComplete="email"
//                     value={formData.email}
//                     onChange={(e) =>
//                       setFormData({ ...formData, email: e.target.value })
//                     }
//                     placeholder="name@example.com"
//                     className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-3 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div>
//                 <div className="mb-1.5 flex items-center justify-between">
//                   <label className="text-[11px] font-bold text-gray-700">
//                     Password
//                   </label>

//                   <Link
//                     href="/auth/forgot-password"
//                     className="text-[10px] font-bold text-red-600 transition hover:text-rose-600"
//                   >
//                     Forgot password?
//                   </Link>
//                 </div>

//                 <div className="group relative">
//                   <LockKeyhole
//                     size={16}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-red-500"
//                   />

//                   <input
//                     type={showPassword ? "text" : "password"}
//                     required
//                     autoComplete="current-password"
//                     value={formData.password}
//                     onChange={(e) =>
//                       setFormData({ ...formData, password: e.target.value })
//                     }
//                     placeholder="Enter your password"
//                     className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-11 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-600"
//                   >
//                     {showPassword ? (
//                       <EyeOff size={16} />
//                     ) : (
//                       <Eye size={16} />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {/* Remember */}
//               <div className="flex items-center justify-between pt-1">
//                 <label className="flex cursor-pointer items-center gap-2">
//                   <input
//                     type="checkbox"
//                     checked={formData.remember}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         remember: e.target.checked,
//                       })
//                     }
//                     className="h-3.5 w-3.5 cursor-pointer accent-red-600"
//                   />

//                   <span className="text-[11px] text-gray-500">
//                     Remember me
//                   </span>
//                 </label>

//                 <span className="flex items-center gap-1 text-[10px] text-gray-400">
//                   <ShieldCheck size={13} className="text-green-600" />
//                   Secure Login
//                 </span>
//               </div>

//               {/* Submit */}
//               <motion.button
//                 whileHover={reduceMotion ? {} : { y: -2, scale: 1.01 }}
//                 whileTap={reduceMotion ? {} : { scale: 0.98 }}
//                 type="submit"
//                 className="group flex h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-[13px] font-bold text-white shadow-lg shadow-red-200/70 transition-all duration-300 hover:shadow-xl hover:shadow-rose-200"
//               >
//                 Sign In
//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </motion.button>

//             </motion.form>

//             {/* Divider */}
//             <motion.div
//               variants={fadeUp}
//               className="my-5 flex items-center gap-3"
//             >
//               <div className="h-px flex-1 bg-gray-100" />
//               <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-wider text-gray-400">
//                 Jabalpur BloodBank
//               </span>
//               <div className="h-px flex-1 bg-gray-100" />
//             </motion.div>

//             {/* Info Card */}
//             <motion.div
//               variants={fadeUp}
//               className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-gradient-to-r from-red-50 to-rose-50 p-3"
//             >
//               <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-red-500 shadow-sm">
//                 <Heart size={15} fill="currentColor" />
//               </div>

//               <div>
//                 <p className="text-[11px] font-bold text-gray-700">
//                   Every Login Makes a Difference
//                 </p>
//                 <p className="mt-1 text-[10px] leading-[1.6] text-gray-500">
//                   Your account helps us stay connected with a community
//                   dedicated to saving lives.
//                 </p>
//               </div>
//             </motion.div>

//             {/* Footer */}
//             <motion.p
//               variants={fadeUp}
//               className="mt-5 text-center text-[9px] text-gray-400"
//             >
//               © <CurrentYear /> Jabalpur BloodBank. All rights reserved.
//             </motion.p>

//           </motion.div>
//         </section>

//       </motion.div>
//     </main>
//   );
// }





// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";

// import {
//   Droplet,
//   Mail,
//   LockKeyhole,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   Heart,
//   ShieldCheck,
//   HeartPulse,
//   Sparkles,
// } from "lucide-react";

// import CurrentYear from "../../components/common/CurrentYear";
// import axios from "axios";
// import base_url from "@/app/config/config";
// import toast from "react-hot-toast";

// const API_URL = `${base_url}auth/login`

// export default function Loginpage() {
//   const reduceMotion = useReducedMotion();

//   const [showPassword, setShowPassword] = useState(false);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });


//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!formData.email || !formData.password) {
//     toast.error("Email and password are required");
//     return;
//   }

//   const payload = {
//     identifier: formData.email.trim(),
//     password: formData.password,
//   };

//   try {
//     const response = await axios.post(API_URL, payload, {
//       withCredentials: true,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     const result = response.data;

//     if (result.success) {
//       toast.success(result.message || "Login successful!");

//       console.log("Login Response:", result);

//       if (result.user?.role === "admin") {
//         window.location.href = "/admin/dashboard";
//       } else {
//         window.location.href = "/";
//       }
//     } else {
//       toast.error(result.message || "Login failed");
//     }
//   } catch (error) {
//     console.error("Login Error:", error);

//     const message =
//       error.response?.data?.message ||
//       "Something went wrong. Please try again.";

//     toast.error(message);
//   }
// };

//   const fadeUp = {
//     hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5, ease: "easeOut" },
//     },
//   };

//   return (
//     <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-100 p-3 sm:p-5">

//       {/* =================================
//           ANIMATED BACKGROUND
//       ================================= */}

//       <div className="pointer-events-none absolute inset-0 overflow-hidden">

//         {/* Red Glow */}
//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   x: [0, 50, 0],
//                   y: [0, 30, 0],
//                   scale: [1, 1.15, 1],
//                 }
//           }
//           transition={{
//             duration: 12,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-red-300/30 blur-[100px]"
//         />

//         {/* Rose Glow */}
//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   x: [0, -50, 0],
//                   y: [0, -35, 0],
//                   scale: [1, 1.2, 1],
//                 }
//           }
//           transition={{
//             duration: 15,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-rose-300/40 blur-[110px]"
//         />

//         {/* Middle Glow */}
//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   y: [0, -30, 0],
//                   x: [0, 25, 0],
//                 }
//           }
//           transition={{
//             duration: 10,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute left-[40%] top-[20%] h-64 w-64 rounded-full bg-red-200/25 blur-[90px]"
//         />

//         {/* =================================
//             FALLING BLOOD DROPS
//         ================================= */}

//         {!reduceMotion &&
//           Array.from({ length: 32 }).map((_, i) => {
//             const size = 12 + (i % 5) * 4;
//             const duration = 6 + (i % 7);
//             const left = (i * 37 + 8) % 100;

//             return (
//               <motion.div
//                 key={i}
//                 initial={{
//                   y: "-12vh",
//                   opacity: 0,
//                   rotate: 0,
//                 }}
//                 animate={{
//                   y: "112vh",
//                   opacity: [0, 0.65, 0.8, 0.55, 0],
//                   x: [0, 12, -10, 8, 0],
//                   rotate: [0, 15, -10, 15, 0],
//                 }}
//                 transition={{
//                   duration,
//                   delay: -((i * 1.7) % duration),
//                   repeat: Infinity,
//                   ease: "linear",
//                 }}
//                 style={{
//                   position: "absolute",
//                   left: `${left}%`,
//                   top: 0,
//                 }}
//               >
//                 <Droplet
//                   size={size}
//                   strokeWidth={1.5}
//                   className="fill-red-500/100 text-red-500/45"
//                 />
//               </motion.div>
//             );
//           })}

//         {/* Floating Blood Particles */}
//         {!reduceMotion &&
//           Array.from({ length: 18 }).map((_, i) => (
//             <motion.div
//               key={`particle-${i}`}
//               animate={{
//                 y: [0, -35, 0],
//                 x: [0, 15, -10, 0],
//                 opacity: [0.15, 0.6, 0.2],
//                 scale: [0.8, 1.3, 0.8],
//               }}
//               transition={{
//                 duration: 4 + (i % 5),
//                 delay: i * 0.25,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               style={{
//                 position: "absolute",
//                 left: `${(i * 43 + 12) % 100}%`,
//                 top: `${(i * 29 + 10) % 100}%`,
//               }}
//               className="h-1.5 w-1.5 rounded-full bg-red-500/50 shadow-[0_0_10px_rgba(220,38,38,0.4)]"
//             />
//           ))}

//       </div>

//       {/* =================================
//           MAIN LOGIN CARD
//       ================================= */}

//       <motion.div
//         initial={
//           reduceMotion
//             ? false
//             : { opacity: 0, scale: 0.96, y: 20 }
//         }
//         animate={{
//           opacity: 1,
//           scale: 1,
//           y: 0,
//         }}
//         transition={{
//           duration: 0.65,
//           ease: "easeOut",
//         }}
//         className="relative z-10 grid h-full max-h-[690px] min-h-0 w-full max-w-[1050px] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_25px_90px_rgba(220,38,38,0.13)] sm:rounded-[28px] lg:grid-cols-2"
//       >

//         {/* =================================
//             LEFT PANEL
//         ================================= */}

//         <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-rose-500 p-8 xl:p-10 lg:flex">

//           {/* Left Background Effects */}
//           <div className="pointer-events-none absolute inset-0 overflow-hidden">

//             <motion.div
//               animate={reduceMotion ? {} : { rotate: 360 }}
//               transition={{
//                 duration: 45,
//                 repeat: Infinity,
//                 ease: "linear",
//               }}
//               className="absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full border border-white/20"
//             />

//             <motion.div
//               animate={reduceMotion ? {} : { rotate: -360 }}
//               transition={{
//                 duration: 55,
//                 repeat: Infinity,
//                 ease: "linear",
//               }}
//               className="absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-white/20"
//             />

//             <div className="absolute -bottom-40 -left-24 h-[400px] w-[400px] rounded-full bg-white/10 blur-3xl" />

//             {/* Left Panel Floating Drops */}
//             {!reduceMotion &&
//               Array.from({ length: 12 }).map((_, i) => (
//                 <motion.div
//                   key={`left-drop-${i}`}
//                   initial={{ y: "-10vh", opacity: 0 }}
//                   animate={{
//                     y: "110vh",
//                     opacity: [0, 0.35, 0.45, 0],
//                     x: [0, 12, -8, 0],
//                   }}
//                   transition={{
//                     duration: 8 + (i % 5),
//                     delay: -i * 1.3,
//                     repeat: Infinity,
//                     ease: "linear",
//                   }}
//                   style={{
//                     position: "absolute",
//                     left: `${(i * 41 + 5) % 100}%`,
//                     top: 0,
//                   }}
//                 >
//                   <Droplet
//                     size={16 + (i % 3) * 6}
//                     className="fill-white/10 text-white/35"
//                   />
//                 </motion.div>
//               ))}

//           </div>

//           {/* Logo */}
//           <div className="relative z-10">

//             <Link href="/" className="flex w-fit items-center gap-3">

//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-lg">
//                 <Droplet
//                   size={27}
//                   className="fill-red-100 text-red-600"
//                 />
//               </div>

//               <div>
//                 <h2 className="text-lg font-extrabold text-white">
//                   Jabalpur{" "}
//                   <span className="text-red-100">BloodBank</span>
//                 </h2>

//                 <p className="mt-0.5 text-[9px] uppercase tracking-[2px] text-white/75">
//                   Blood Bank & Donation
//                 </p>
//               </div>

//             </Link>

//           </div>

//           {/* Left Content */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="relative z-10 max-w-sm"
//           >

//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">

//               <Heart size={13} fill="currentColor" />

//               Every Drop Counts

//             </div>

//             <h1 className="text-4xl font-extrabold leading-[1.15] text-white xl:text-[45px]">

//               Together,

//               <br />

//               We <span className="text-red-100">Save Lives.</span>

//             </h1>

//             <p className="mt-5 max-w-[330px] text-[13px] leading-6 text-white/85">

//               Join our blood donation community. Every donor is a hero,
//               and every drop can bring someone a new tomorrow.

//             </p>

//             <div className="mt-7 flex items-center gap-3">

//               <div className="flex -space-x-2">

//                 {[1, 2, 3].map((item) => (
//                   <div
//                     key={item}
//                     className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-red-500 bg-white text-red-600"
//                   >
//                     <Heart size={13} fill="currentColor" />
//                   </div>
//                 ))}

//               </div>

//               <div>
//                 <p className="text-xs font-bold text-white">
//                   Be someone's hero
//                 </p>

//                 <p className="text-[10px] text-white/75">
//                   Your kindness saves lives
//                 </p>
//               </div>

//             </div>

//           </motion.div>

//           {/* Blood Drop Illustration */}
//           <div className="relative z-10 flex items-center justify-center py-2">

//             <motion.div
//               animate={
//                 reduceMotion
//                   ? {}
//                   : {
//                       y: [0, -12, 0],
//                       rotate: [0, 3, -3, 0],
//                     }
//               }
//               transition={{
//                 duration: 5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-2xl backdrop-blur-md xl:h-52 xl:w-52"
//             >

//               <div className="absolute inset-4 rounded-full border border-white/25" />

//               <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15">

//                 <Droplet
//                   size={88}
//                   strokeWidth={1.3}
//                   className="fill-white text-white"
//                 />

//               </div>

//               <motion.div
//                 animate={reduceMotion ? {} : { scale: [1, 1.12, 1] }}
//                 transition={{
//                   duration: 2.5,
//                   repeat: Infinity,
//                 }}
//                 className="absolute -right-2 top-8 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-red-600 shadow-xl"
//               >
//                 <HeartPulse size={23} />
//               </motion.div>

//               <div className="absolute -bottom-2 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-red-600 shadow-lg">
//                 <Heart size={19} fill="currentColor" />
//               </div>

//               <motion.div
//                 animate={
//                   reduceMotion
//                     ? {}
//                     : { rotate: 360, scale: [1, 1.2, 1] }
//                 }
//                 transition={{
//                   duration: 6,
//                   repeat: Infinity,
//                 }}
//                 className="absolute -left-3 top-5 text-white"
//               >
//                 <Sparkles size={23} />
//               </motion.div>

//             </motion.div>

//           </div>

//           {/* Bottom */}
//           <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-4">

//             <span className="flex items-center gap-2 text-[10px] text-white/85">
//               <ShieldCheck size={15} />
//               Secure Member Access
//             </span>

//             <span className="text-[10px] text-white/85">
//               Saving Lives Together
//             </span>

//           </div>

//         </section>

//         {/* =================================
//             RIGHT PANEL
//         ================================= */}

//         <section className="flex min-h-0 min-w-0 items-center justify-center overflow-y-auto bg-white/95 px-5 py-5 sm:px-9 lg:px-10 xl:px-14">

//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: {
//                 transition: {
//                   staggerChildren: 0.09,
//                 },
//               },
//             }}
//             className="w-full max-w-[370px] py-2"
//           >

//             {/* Mobile Logo */}
//             <motion.div variants={fadeUp}>

//               <Link
//                 href="/"
//                 className="mb-6 flex items-center justify-center gap-2 lg:hidden"
//               >

//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-500 shadow-lg shadow-red-200">
//                   <Droplet
//                     size={23}
//                     className="fill-white/20 text-white"
//                   />
//                 </div>

//                 <div>
//                   <h2 className="text-base font-extrabold text-gray-900">
//                     Jabalpur{" "}
//                     <span className="text-red-600">BloodBank</span>
//                   </h2>

//                   <p className="text-[8px] uppercase tracking-[2px] text-gray-400">
//                     Blood Bank & Donation
//                   </p>
//                 </div>

//               </Link>

//             </motion.div>

//             {/* Heading */}
//             <motion.div
//               variants={fadeUp}
//               className="mb-6"
//             >

//               <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
//                 <LockKeyhole size={21} />
//               </div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-red-600">
//                 Welcome Back
//               </p>

//               <h2 className="mt-1.5 text-2xl font-extrabold leading-tight text-gray-900 sm:text-[29px]">
//                 Sign in to your account
//               </h2>

//               <p className="mt-2 text-xs text-gray-400">
//                 Enter your credentials to continue.
//               </p>

//             </motion.div>

//             {/* Login Form */}
//             <motion.form
//               variants={fadeUp}
//               onSubmit={handleSubmit}
//               className="space-y-4"
//             >

//               {/* Email */}
//               <div>

//                 <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
//                   Email Address
//                 </label>

//                 <div className="group relative">

//                   <Mail
//                     size={16}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-red-500"
//                   />

//                   <input
//                     type="email"
//                     required
//                     autoComplete="email"
//                     value={formData.email}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         email: e.target.value,
//                       })
//                     }
//                     placeholder="name@example.com"
//                     className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-3 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />

//                 </div>

//               </div>

//               {/* Password */}
//               <div>

//                 <div className="mb-1.5 flex items-center justify-between">

//                   <label className="text-[11px] font-bold text-gray-700">
//                     Password
//                   </label>

//                   <Link
//                     href="/auth/forgot-password"
//                     className="text-[10px] font-bold text-red-600 transition hover:text-rose-600"
//                   >
//                     Forgot password?
//                   </Link>

//                 </div>

//                 <div className="group relative">

//                   <LockKeyhole
//                     size={16}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-red-500"
//                   />

//                   <input
//                     type={showPassword ? "text" : "password"}
//                     required
//                     autoComplete="current-password"
//                     value={formData.password}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         password: e.target.value,
//                       })
//                     }
//                     placeholder="Enter your password"
//                     className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-11 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     aria-label={
//                       showPassword
//                         ? "Hide password"
//                         : "Show password"
//                     }
//                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-600"
//                   >

//                     {showPassword ? (
//                       <EyeOff size={16} />
//                     ) : (
//                       <Eye size={16} />
//                     )}

//                   </button>

//                 </div>

//               </div>

//               {/* Remember Me */}
//               <div className="flex items-center justify-between pt-1">

//                 <label className="flex cursor-pointer items-center gap-2">

//                   <input
//                     type="checkbox"
//                     checked={formData.remember}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         remember: e.target.checked,
//                       })
//                     }
//                     className="h-3.5 w-3.5 cursor-pointer accent-red-600"
//                   />

//                   <span className="text-[11px] text-gray-500">
//                     Remember me
//                   </span>

//                 </label>

//                 <span className="flex items-center gap-1 text-[10px] text-gray-400">
//                   <ShieldCheck size={13} className="text-green-600" />
//                   Secure Login
//                 </span>

//               </div>

//               {/* Login Button */}
//               <motion.button
//                 whileHover={
//                   reduceMotion ? {} : { y: -2, scale: 1.01 }
//                 }
//                 whileTap={
//                   reduceMotion ? {} : { scale: 0.98 }
//                 }
//                 type="submit"
//                 className="group flex h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-[13px] font-bold text-white shadow-lg shadow-red-200/70 transition-all duration-300 hover:shadow-xl hover:shadow-rose-200"
//               >

//                 Sign In

//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />

//               </motion.button>

//             </motion.form>

//             {/* Divider */}
//             <motion.div
//               variants={fadeUp}
//               className="my-5 flex items-center gap-3"
//             >

//               <div className="h-px flex-1 bg-gray-100" />

//               <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-wider text-gray-400">
//                 Jabalpur BloodBank
//               </span>

//               <div className="h-px flex-1 bg-gray-100" />

//             </motion.div>

//             {/* Information Card */}
//             <motion.div
//               variants={fadeUp}
//               className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-gradient-to-r from-red-50 to-rose-50 p-3"
//             >

//               <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-red-500 shadow-sm">
//                 <Heart size={15} fill="currentColor" />
//               </div>

//               <div>

//                 <p className="text-[11px] font-bold text-gray-700">
//                   Every Login Makes a Difference
//                 </p>

//                 <p className="mt-1 text-[10px] leading-[1.6] text-gray-500">
//                   Your account helps us stay connected with a community
//                   dedicated to saving lives.
//                 </p>

//               </div>

//             </motion.div>

//             {/* Footer */}
//             <motion.p
//               variants={fadeUp}
//               className="mt-5 text-center text-[9px] text-gray-400"
//             >
//               © <CurrentYear /> Jabalpur BloodBank. All rights reserved.
//             </motion.p>

//           </motion.div>

//         </section>

//       </motion.div>

//     </main>
//   );
// }




"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  Droplet,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Heart,
  ShieldCheck,
  HeartPulse,
  Sparkles,
  AlertCircle,
} from "lucide-react";

import CurrentYear from "../../components/common/CurrentYear";
import axios from "axios";
import {base_url} from "@/app/config/config";
import toast from "react-hot-toast";

const API_URL = `${base_url}auth/login`;

export default function Loginpage() {
  const reduceMotion = useReducedMotion();

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Input Change
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  // Login Submit
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!validate()) return;

  //   setLoading(true);

  //   const payload = {
  //     identifier: formData.email.trim(),
  //     password: formData.password,
  //   };

  //   try {
  //     const response = await axios.post(API_URL, payload, {
  //       withCredentials: true,
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //     });

  //     const result = response.data;

  //     if (result.success) {
  //       toast.success(result.message || "Login successful!");

  //       if (result.user?.role === "admin") {
  //         window.location.href = "/admin/dashboard";
  //       } else {
  //         window.location.href = "/";
  //       }
  //     } else {
  //       toast.error(result.message || "Login failed.");
  //       setErrors({
  //         password: result.message || "Login failed.",
  //       });
  //     }
  //   } catch (error) {
  //     console.error("Login Error:", error);

  //     const message =
  //       error.response?.data?.message ||
  //       "Something went wrong. Please try again.";

  //     toast.error(message);

  //     setErrors({
  //       password: message,
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };



const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validate()) return;

  setLoading(true);

  const payload = {
    email: formData.email.trim(),
    password: formData.password,
  };

  try {
    const response = await axios.post(API_URL, payload, {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = response.data;

    if (result.success) {
      // Save login token
      if (result.token) {
        localStorage.setItem("token", result.token);
      }

      // Save user details
      if (result.user) {
        localStorage.setItem("user", JSON.stringify(result.user));
      }

      toast.success(result.message || "Login successful!");

      if (result.user?.role === "admin") {
        window.location.href = "/admin/dashboard";
      } else {
        window.location.href = "/";
      }
    } else {
      toast.error(result.message || "Login failed.");

      setErrors({
        password: result.message || "Login failed.",
      });
    }
  } catch (error) {
    console.error("Login Error:", error);

    const message =
      error.response?.data?.message ||
      "Something went wrong. Please try again.";

    toast.error(message);

    setErrors({
      password: message,
    });
  } finally {
    setLoading(false);
  }
};



  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-100 p-2 sm:p-4">

      {/* BACKGROUND ANIMATION */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        {/* Red Glow */}
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 50, 0],
                  y: [0, 30, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-red-300/30 blur-[100px]"
        />

        {/* Rose Glow */}
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -50, 0],
                  y: [0, -35, 0],
                  scale: [1, 1.2, 1],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-rose-300/40 blur-[110px]"
        />

        {/* Middle Glow */}
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, -30, 0],
                  x: [0, 25, 0],
                }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[40%] top-[20%] h-64 w-64 rounded-full bg-red-200/25 blur-[90px]"
        />

        {/* Falling Blood Drops */}
        {!reduceMotion &&
          Array.from({ length: 32 }).map((_, i) => {
            const size = 12 + (i % 5) * 4;
            const duration = 6 + (i % 7);
            const left = (i * 37 + 8) % 100;

            return (
              <motion.div
                key={i}
                initial={{
                  y: "-12vh",
                  opacity: 0,
                  rotate: 0,
                }}
                animate={{
                  y: "112vh",
                  opacity: [0, 0.65, 0.8, 0.55, 0],
                  x: [0, 12, -10, 8, 0],
                  rotate: [0, 15, -10, 15, 0],
                }}
                transition={{
                  duration,
                  delay: -((i * 1.7) % duration),
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  position: "absolute",
                  left: `${left}%`,
                  top: 0,
                }}
              >
                <Droplet
                  size={size}
                  strokeWidth={1.5}
                  className="fill-red-500/100 text-red-500/45"
                />
              </motion.div>
            );
          })}

        {/* Floating Particles */}
        {!reduceMotion &&
          Array.from({ length: 18 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              animate={{
                y: [0, -35, 0],
                x: [0, 15, -10, 0],
                opacity: [0.15, 0.6, 0.2],
                scale: [0.8, 1.3, 0.8],
              }}
              transition={{
                duration: 4 + (i % 5),
                delay: i * 0.25,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                left: `${(i * 43 + 12) % 100}%`,
                top: `${(i * 29 + 10) % 100}%`,
              }}
              className="h-1.5 w-1.5 rounded-full bg-red-500/50 shadow-[0_0_10px_rgba(220,38,38,0.4)]"
            />
          ))}
      </div>

      {/* MAIN LOGIN CARD */}
      <motion.div
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                scale: 0.96,
                y: 20,
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.65,
          ease: "easeOut",
        }}
        className="relative z-10 grid max-h-full w-full max-w-[1050px] grid-cols-1 overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_25px_90px_rgba(220,38,38,0.13)] sm:rounded-[28px] lg:grid-cols-2"
      >

        {/* LEFT PANEL */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-rose-500 p-8 xl:p-10 lg:flex">

          {/* Left Background */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">

            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full border border-white/20"
            />

            <motion.div
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-white/20"
            />

            <div className="absolute -bottom-40 -left-24 h-[400px] w-[400px] rounded-full bg-white/10 blur-3xl" />

            {!reduceMotion &&
              Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={`left-drop-${i}`}
                  initial={{
                    y: "-10vh",
                    opacity: 0,
                  }}
                  animate={{
                    y: "110vh",
                    opacity: [0, 0.35, 0.45, 0],
                    x: [0, 12, -8, 0],
                  }}
                  transition={{
                    duration: 8 + (i % 5),
                    delay: -i * 1.3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    position: "absolute",
                    left: `${(i * 41 + 5) % 100}%`,
                    top: 0,
                  }}
                >
                  <Droplet
                    size={16 + (i % 3) * 6}
                    className="fill-white/10 text-white/35"
                  />
                </motion.div>
              ))}
          </div>

          {/* Logo */}
          <div className="relative z-10">
            <Link href="/" className="flex w-fit items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-lg">
                <Droplet
                  size={27}
                  className="fill-red-100 text-red-600"
                />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-white">
                  Jabalpur{" "}
                  <span className="text-red-100">BloodBank</span>
                </h2>

                <p className="mt-0.5 text-[9px] uppercase tracking-[2px] text-white/75">
                  Blood Bank & Donation
                </p>
              </div>
            </Link>
          </div>

          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative z-10 max-w-sm"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
              <Heart size={13} fill="currentColor" />
              Every Drop Counts
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.15] text-white xl:text-[45px]">
              Together,
              <br />
              We <span className="text-red-100">Save Lives.</span>
            </h1>

            <p className="mt-5 max-w-[330px] text-[13px] leading-6 text-white/85">
              Join our blood donation community. Every donor is a hero,
              and every drop can bring someone a new tomorrow.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-red-500 bg-white text-red-600"
                  >
                    <Heart size={13} fill="currentColor" />
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-bold text-white">
                  Be someone&apos;s hero
                </p>

                <p className="text-[10px] text-white/75">
                  Your kindness saves lives
                </p>
              </div>
            </div>
          </motion.div>

          {/* Blood Drop Illustration */}
          <div className="relative z-10 flex items-center justify-center py-2">
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                      rotate: [0, 3, -3, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-2xl backdrop-blur-md xl:h-52 xl:w-52"
            >
              <div className="absolute inset-4 rounded-full border border-white/25" />

              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15">
                <Droplet
                  size={88}
                  strokeWidth={1.3}
                  className="fill-white text-white"
                />
              </div>

              <motion.div
                animate={reduceMotion ? {} : { scale: [1, 1.12, 1] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
                className="absolute -right-2 top-8 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-red-600 shadow-xl"
              >
                <HeartPulse size={23} />
              </motion.div>

              <div className="absolute -bottom-2 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-red-600 shadow-lg">
                <Heart size={19} fill="currentColor" />
              </div>

              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : {
                        rotate: 360,
                        scale: [1, 1.2, 1],
                      }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                }}
                className="absolute -left-3 top-5 text-white"
              >
                <Sparkles size={23} />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom */}
          {/* <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-4">
            <span className="flex items-center gap-2 text-[10px] text-white/85">
              <ShieldCheck size={15} />
              Secure Member Access
            </span>

            <span className="text-[10px] text-white/85">
              Saving Lives Together
            </span>
          </div> */}
        </section>

        {/* RIGHT PANEL */}
        <section className="flex min-h-0 items-center justify-center overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-white/95 px-4 py-3 sm:px-7 lg:px-8 xl:px-10">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.09,
                },
              },
            }}
            className="w-full max-w-[370px] py-1"
          >

            {/* Mobile Logo */}
            <motion.div variants={fadeUp}>
              <Link
                href="/"
                className="mb-4 flex items-center justify-center gap-2 lg:hidden"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-500 shadow-lg shadow-red-200">
                  <Droplet
                    size={23}
                    className="fill-white/20 text-white"
                  />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-gray-900">
                    Jabalpur{" "}
                    <span className="text-red-600">BloodBank</span>
                  </h2>

                  <p className="text-[8px] uppercase tracking-[2px] text-gray-400">
                    Blood Bank & Donation
                  </p>
                </div>
              </Link>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUp} className="mb-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
                <LockKeyhole size={21} />
              </div>

              <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-red-600">
                Welcome Back
              </p>

              <h2 className="mt-1.5 text-2xl font-extrabold leading-tight text-gray-900 sm:text-[29px]">
                Sign in to your account
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Enter your credentials to continue.
              </p>
            </motion.div>

            {/* Login Form */}
            <motion.form
              variants={fadeUp}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-3"
            >

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] font-bold text-gray-700"
                >
                  Email Address
                </label>

                <div className="group relative">
                  <Mail
                    size={16}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                      errors.email
                        ? "text-red-500"
                        : "text-gray-400 group-focus-within:text-red-500"
                    }`}
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                    placeholder="name@example.com"
                    className={`h-11 w-full rounded-xl border pl-10 pr-3 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 ${
                      errors.email
                        ? "border-red-400 bg-red-50/50 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 bg-gray-50/70 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                    }`}
                  />
                </div>

                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-red-600">
                    <AlertCircle size={12} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-[11px] font-bold text-gray-700"
                  >
                    Password
                  </label>

                  <Link
                    href="/auth/forgot-password"
                    className="text-[10px] font-bold text-red-600 transition hover:text-rose-600"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="group relative">
                  <LockKeyhole
                    size={16}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                      errors.password
                        ? "text-red-500"
                        : "text-gray-400 group-focus-within:text-red-500"
                    }`}
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={(e) =>
                      handleChange("password", e.target.value)
                    }
                    placeholder="Enter your password"
                    className={`h-11 w-full rounded-xl border pl-10 pr-11 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 ${
                      errors.password
                        ? "border-red-400 bg-red-50/50 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 bg-gray-50/70 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-600"
                  >
                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-red-600">
                    <AlertCircle size={12} />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.remember}
                    onChange={(e) =>
                      handleChange("remember", e.target.checked)
                    }
                    className="h-3.5 w-3.5 cursor-pointer accent-red-600"
                  />

                  <span className="text-[11px] text-gray-500">
                    Remember me
                  </span>
                </label>

                <span className="flex items-center gap-1 text-[10px] text-gray-400">
                  <ShieldCheck
                    size={13}
                    className="text-green-600"
                  />
                  Secure Login
                </span>
              </div>

              {/* Login Button */}
              <motion.button
                whileHover={
                  reduceMotion || loading
                    ? {}
                    : {
                        y: -2,
                        scale: 1.01,
                      }
                }
                whileTap={
                  reduceMotion || loading
                    ? {}
                    : {
                        scale: 0.98,
                      }
                }
                type="submit"
                disabled={loading}
                className="group flex h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-[13px] font-bold text-white shadow-lg shadow-red-200/70 transition-all duration-300 hover:shadow-xl hover:shadow-rose-200 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign In"}

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.form>

            {/* Divider */}
            <motion.div
              variants={fadeUp}
              className="my-4 flex items-center gap-3"
            >
              <div className="h-px flex-1 bg-gray-100" />

              <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-wider text-gray-400">
                Jabalpur BloodBank
              </span>

              <div className="h-px flex-1 bg-gray-100" />
            </motion.div>

            {/* Information Card */}
            <motion.div
              variants={fadeUp}
              className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-gradient-to-r from-red-50 to-rose-50 p-3"
            >
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-red-500 shadow-sm">
                <Heart size={15} fill="currentColor" />
              </div>

              <div>
                <p className="text-[11px] font-bold text-gray-700">
                  Every Login Makes a Difference
                </p>

                <p className="mt-1 text-[10px] leading-[1.6] text-gray-500">
                  Your account helps us stay connected with a community
                  dedicated to saving lives.
                </p>
              </div>
            </motion.div>

            {/* Footer */}
            {/* <motion.p
              variants={fadeUp}
              className="mt-4 text-center text-[9px] text-gray-400"
            >
              © <CurrentYear /> Jabalpur BloodBank. All rights reserved.
            </motion.p> */}

          </motion.div>
        </section>
      </motion.div>
    </main>
  );
}

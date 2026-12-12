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
//   AlertCircle,
// } from "lucide-react";

// import CurrentYear from "../../components/common/CurrentYear";
// import axios from "axios";
// import {base_url} from "@/app/config/config";
// import toast from "react-hot-toast";
// import Image from "next/image";

// const API_URL = `${base_url}auth/login`;

// export default function Loginpage() {
//   const reduceMotion = useReducedMotion();

//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });


  

//   // Validation
//   const validate = () => {
//     const newErrors = {};

//     if (!formData.email.trim()) {
//       newErrors.email = "Email address is required.";
//     } else if (
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
//     ) {
//       newErrors.email = "Please enter a valid email address.";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required.";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters.";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Input Change
//   const handleChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));

//     if (errors[field]) {
//       setErrors((prev) => ({
//         ...prev,
//         [field]: "",
//       }));
//     }
//   };

//   // Login Submit
//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   if (!validate()) return;

//   //   setLoading(true);

//   //   const payload = {
//   //     identifier: formData.email.trim(),
//   //     password: formData.password,
//   //   };

//   //   try {
//   //     const response = await axios.post(API_URL, payload, {
//   //       withCredentials: true,
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //     });

//   //     const result = response.data;

//   //     if (result.success) {
//   //       toast.success(result.message || "Login successful!");

//   //       if (result.user?.role === "admin") {
//   //         window.location.href = "/admin/dashboard";
//   //       } else {
//   //         window.location.href = "/";
//   //       }
//   //     } else {
//   //       toast.error(result.message || "Login failed.");
//   //       setErrors({
//   //         password: result.message || "Login failed.",
//   //       });
//   //     }
//   //   } catch (error) {
//   //     console.error("Login Error:", error);

//   //     const message =
//   //       error.response?.data?.message ||
//   //       "Something went wrong. Please try again.";

//   //     toast.error(message);

//   //     setErrors({
//   //       password: message,
//   //     });
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };



// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!validate()) return;

//   setLoading(true);

//   const payload = {
//     email: formData.email.trim(),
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
//       // Save login token
//       if (result.token) {
//         localStorage.setItem("token", result.token);
//       }

//       // Save user details
//       if (result.user) {
//         localStorage.setItem("user", JSON.stringify(result.user));
//       }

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



//   const fadeUp = {
//     hidden: {
//       opacity: 0,
//       y: reduceMotion ? 0 : 18,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.5,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-100 p-2 sm:p-4">

//       {/* BACKGROUND ANIMATION */}
//       {/* <div className="pointer-events-none fixed inset-0 overflow-hidden"> */}
//       <div
//             className="pointer-events-none fixed inset-0 overflow-hidden bg-cover bg-center bg-no-repeat"
//             style={{ backgroundImage: "url('/images/donation-camp01.png')" }}
//             >
//          <div className="absolute inset-0 bg-black/80" />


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

//         {/* Falling Blood Drops */}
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

//         {/* Floating Particles */}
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

//       {/* MAIN LOGIN CARD */}
//       <motion.div
//         initial={
//           reduceMotion
//             ? false
//             : {
//                 opacity: 0,
//                 scale: 0.96,
//                 y: 20,
//               }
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
//         className="relative z-10 grid max-h-full w-full max-w-[1050px] grid-cols-1 overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_25px_90px_rgba(220,38,38,0.13)] sm:rounded-[28px] lg:grid-cols-2"
//       >

//         {/* LEFT PANEL */}
//       {/* LEFT PANEL */}
// <section className="relative hidden min-h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-rose-500 p-8 xl:p-10 lg:flex">

//   {/* Background Image */}
//   <Image
//     src="/images/heropage.png"
//     alt="Blood Donation Camp"
//     fill
//     priority
//     sizes="(min-width: 1024px) 50vw, 100vw"
//     className="object-cover object-center"
//   />

//   {/* Dark Overlay */}
//   {/* <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-red-900/65 to-rose-950/75" /> */}

//   {/* Animated Background */}
//   <div className="pointer-events-none absolute inset-0 overflow-hidden">

//     <motion.div
//       animate={reduceMotion ? {} : { rotate: 360 }}
//       transition={{
//         duration: 45,
//         repeat: Infinity,
//         ease: "linear",
//       }}
//       className="absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full border border-white/20"
//     />

//     <motion.div
//       animate={reduceMotion ? {} : { rotate: -360 }}
//       transition={{
//         duration: 55,
//         repeat: Infinity,
//         ease: "linear",
//       }}
//       className="absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-white/20"
//     />

//     {/* Floating Blood Drops */}
//     {!reduceMotion &&
//       Array.from({ length: 12 }).map((_, i) => (
//         <motion.div
//           key={i}
//           animate={{
//             y: ["-10vh", "110vh"],
//             opacity: [0, 0.5, 0],
//             x: [0, 12, -8, 0],
//           }}
//           transition={{
//             duration: 8 + (i % 5),
//             delay: -i * 1.3,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           style={{
//             position: "absolute",
//             left: `${(i * 41 + 5) % 100}%`,
//             top: 0,
//           }}
//         >
//           <Droplet
//             size={18 + (i % 3) * 6}
//             className="fill-white/20 text-white/50"
//           />
//         </motion.div>
//       ))}
//   </div>

//   {/* Content */}
//   {/* <div className="relative z-10 mt-auto">

//     <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md">
//       <Heart size={25} className="text-white" fill="white" />
//     </div>

//     <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-white/80">
//       Jabalpur Blood Bank
//     </p>

//     <h2 className="text-3xl font-extrabold leading-tight text-white xl:text-4xl">
//       Donate Blood,
//       <br />
//       <span className="text-white/80">Save Lives.</span>
//     </h2>

//     <p className="mt-4 max-w-sm text-sm leading-7 text-white/85">
//       Every drop of blood is precious. Your one donation can
//       become someone's second chance at life.
//     </p>

//     <div className="mt-7 flex items-center gap-3">
//       <div className="h-1 w-12 rounded-full bg-white" />
//       <div className="h-1 w-5 rounded-full bg-white/50" />
//       <div className="h-1 w-3 rounded-full bg-white/30" />
//     </div>

//   </div> */}
//   <div className="relative z-10 mt-auto">
//   <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-300 bg-white shadow-lg">
//     <Heart size={25} className="text-red-700" fill="currentColor" />
//   </div>

//   <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-red-700">
//     Jabalpur Blood Bank
//   </p>

//   <h2 className="text-3xl font-extrabold leading-tight text-red-700 xl:text-4xl">
//     Donate Blood,
//     <br />
//     <span className="text-red-700">Save Lives.</span>
//   </h2>

//   <p className="mt-4 max-w-sm text-sm leading-7 text-red-700">
//     Every drop of blood is precious. Your one donation can
//     become someone's second chance at life.
//   </p>
// </div>
// </section>

//         {/* RIGHT PANEL */}
//         <section className="flex min-h-0 items-center justify-center overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-white/95 px-4 py-3 sm:px-7 lg:px-8 xl:px-10">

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
//             className="w-full max-w-[370px] py-1"
//           >

//             {/* Mobile Logo */}
//             <motion.div variants={fadeUp}>
//               <Link
//                 href="/"
//                 className="mb-4 flex items-center justify-center gap-2 lg:hidden"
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
//             <motion.div variants={fadeUp} className="mb-5">
//               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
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
//               noValidate
//               className="space-y-3"
//             >

//               {/* Email */}
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                 >
//                   Email Address
//                 </label>

//                 <div className="group relative">
//                   <Mail
//                     size={16}
//                     className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
//                       errors.email
//                         ? "text-red-500"
//                         : "text-gray-400 group-focus-within:text-red-500"
//                     }`}
//                   />

//                   <input
//                     id="email"
//                     type="email"
//                     autoComplete="email"
//                     value={formData.email}
//                     onChange={(e) =>
//                       handleChange("email", e.target.value)
//                     }
//                     placeholder="name@example.com"
//                     className={`h-11 w-full rounded-xl border pl-10 pr-3 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 ${
//                       errors.email
//                         ? "border-red-400 bg-red-50/50 focus:ring-4 focus:ring-red-100"
//                         : "border-gray-200 bg-gray-50/70 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                     }`}
//                   />
//                 </div>

//                 {errors.email && (
//                   <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-red-600">
//                     <AlertCircle size={12} />
//                     {errors.email}
//                   </p>
//                 )}
//               </div>

//               {/* Password */}
//               <div>
//                 <div className="mb-1.5 flex items-center justify-between">
//                   <label
//                     htmlFor="password"
//                     className="text-[11px] font-bold text-gray-700"
//                   >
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
//                     className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
//                       errors.password
//                         ? "text-red-500"
//                         : "text-gray-400 group-focus-within:text-red-500"
//                     }`}
//                   />

//                   <input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     autoComplete="current-password"
//                     value={formData.password}
//                     onChange={(e) =>
//                       handleChange("password", e.target.value)
//                     }
//                     placeholder="Enter your password"
//                     className={`h-11 w-full rounded-xl border pl-10 pr-11 text-[13px] text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 ${
//                       errors.password
//                         ? "border-red-400 bg-red-50/50 focus:ring-4 focus:ring-red-100"
//                         : "border-gray-200 bg-gray-50/70 hover:border-red-200 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//                     }`}
//                   />

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setShowPassword(!showPassword)
//                     }
//                     aria-label={
//                       showPassword ? "Hide password" : "Show password"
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

//                 {errors.password && (
//                   <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-red-600">
//                     <AlertCircle size={12} />
//                     {errors.password}
//                   </p>
//                 )}
//               </div>

//               {/* Remember Me */}
//               <div className="flex items-center justify-between pt-1">
//                 <label className="flex cursor-pointer items-center gap-2">
//                   <input
//                     type="checkbox"
//                     checked={formData.remember}
//                     onChange={(e) =>
//                       handleChange("remember", e.target.checked)
//                     }
//                     className="h-3.5 w-3.5 cursor-pointer accent-red-600"
//                   />

//                   <span className="text-[11px] text-gray-500">
//                     Remember me
//                   </span>
//                 </label>

//                 <span className="flex items-center gap-1 text-[10px] text-gray-400">
//                   <ShieldCheck
//                     size={13}
//                     className="text-green-600"
//                   />
//                   Secure Login
//                 </span>
//               </div>

//               {/* Login Button */}
//               <motion.button
//                 whileHover={
//                   reduceMotion || loading
//                     ? {}
//                     : {
//                         y: -2,
//                         scale: 1.01,
//                       }
//                 }
//                 whileTap={
//                   reduceMotion || loading
//                     ? {}
//                     : {
//                         scale: 0.98,
//                       }
//                 }
//                 type="submit"
//                 disabled={loading}
//                 className="group flex h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-[13px] font-bold text-white shadow-lg shadow-red-200/70 transition-all duration-300 hover:shadow-xl hover:shadow-rose-200 disabled:cursor-not-allowed disabled:opacity-70"
//               >
//                 {loading ? "Signing in..." : "Sign In"}

//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </motion.button>
//             </motion.form>

//             {/* Divider */}
//             <motion.div
//               variants={fadeUp}
//               className="my-4 flex items-center gap-3"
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
//             {/* <motion.p
//               variants={fadeUp}
//               className="mt-4 text-center text-[9px] text-gray-400"
//             >
//               © <CurrentYear /> Jabalpur BloodBank. All rights reserved.
//             </motion.p> */}

//           </motion.div>
//         </section>
//       </motion.div>
//     </main>
//   );
// }



import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import LoginForm from "./LoginForm";
import { verifyToken } from "@/app/lib/verifyToken";

export default async function LoginPage() {
  const cookieStore = await cookies();

  const token = cookieStore.get("bloodbank_token")?.value;

  if (token) {
    const user = await verifyToken(token);

    if (user) {
      if (user.role === "admin") {
        redirect("/admin/dashboard");
      }

      redirect("/");
    }
  }

  return <LoginForm />;
}

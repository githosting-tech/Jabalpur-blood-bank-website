
// "use client";

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import toast from "react-hot-toast";
// import {
//   LockKeyhole,
//   Eye,
//   EyeOff,
//   ShieldCheck,
//   KeyRound,
//   CheckCircle2,
//   XCircle,
//   ArrowLeft,
//   RefreshCw,
// } from "lucide-react";
// import Link from "next/link";

// const Page = () => {
//   const [showCurrent, setShowCurrent] = useState(false);
//   const [showNew, setShowNew] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const requirements = [
//     {
//       label: "At least 8 characters",
//       valid: form.newPassword.length >= 8,
//     },
//     {
//       label: "One uppercase letter",
//       valid: /[A-Z]/.test(form.newPassword),
//     },
//     {
//       label: "One lowercase letter",
//       valid: /[a-z]/.test(form.newPassword),
//     },
//     {
//       label: "One number",
//       valid: /[0-9]/.test(form.newPassword),
//     },
//     {
//       label: "One special character",
//       valid: /[^A-Za-z0-9]/.test(form.newPassword),
//     },
//   ];

//   const strength = requirements.filter((item) => item.valid).length;

//   const strengthText =
//     strength <= 2
//       ? "Weak"
//       : strength <= 4
//       ? "Medium"
//       : "Strong";

//   const strengthColor =
//     strength <= 2
//       ? "bg-red-500"
//       : strength <= 4
//       ? "bg-amber-500"
//       : "bg-green-500";

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.currentPassword) {
//       return toast.error("Please enter current password");
//     }

//     if (strength !== 5) {
//       return toast.error("Please create a strong password");
//     }

//     if (form.newPassword !== form.confirmPassword) {
//       return toast.error("New password and confirm password do not match");
//     }

//     if (form.currentPassword === form.newPassword) {
//       return toast.error("New password must be different");
//     }

//     try {
//       setLoading(true);

//       // Connect your password update API here.
//       // Example:
//       // const response = await fetch("/api/admin/change-password", {
//       //   method: "POST",
//       //   headers: { "Content-Type": "application/json" },
//       //   body: JSON.stringify(form),
//       // });
//       //
//       // const data = await response.json();
//       // if (!response.ok) throw new Error(data.message);

//       toast.success("Validation successful. Connect your API to update password.");

//     } catch (error) {
//       toast.error(error.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const PasswordInput = ({
//     label,
//     name,
//     value,
//     show,
//     setShow,
//     placeholder,
//   }) => (
//     <div className="space-y-2">
//       <label className="text-sm font-semibold text-gray-700">
//         {label}
//       </label>

//       <div className="relative">
//         <LockKeyhole
//           size={17}
//           className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//         />

//         <input
//           type={show ? "text" : "password"}
//           name={name}
//           value={value}
//           onChange={handleChange}
//           placeholder={placeholder}
//           className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
//         />

//         <button
//           type="button"
//           onClick={() => setShow(!show)}
//           className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-600"
//         >
//           {show ? <EyeOff size={18} /> : <Eye size={18} />}
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50/70 p-4 md:p-6">
//       <div className="mx-auto max-w-6xl">

//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mb-6 flex flex-wrap items-center justify-between gap-4"
//         >
//           <div>
//             <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
//               <Link
//                 href="/admin/settings"
//                 className="transition hover:text-red-600"
//               >
//                 Settings
//               </Link>
//               <span>/</span>
//               <span className="font-medium text-red-600">
//                 Change Password
//               </span>
//             </div>

//             <h1 className="text-2xl font-bold tracking-tight text-gray-900">
//               Change Password
//             </h1>

//             <p className="mt-1 text-sm text-gray-500">
//               Keep your account secure with a strong password.
//             </p>
//           </div>

//           <Link
//             href="/admin/settings"
//             className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-red-200 hover:text-red-600"
//           >
//             <ArrowLeft size={16} />
//             Back to Settings
//           </Link>
//         </motion.div>

//         {/* Content */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

//           {/* Form */}
//           <motion.div
//             initial={{ opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.4 }}
//             className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:col-span-2"
//           >
//             <div className="border-b border-gray-100 bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-6 py-5 text-white">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
//                   <KeyRound size={22} />
//                 </div>
//                 <div>
//                   <h2 className="text-lg font-bold">
//                     Update Your Password
//                   </h2>
//                   <p className="text-xs text-white/80">
//                     Change your account login credentials
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-5 p-5 md:p-7">

//               <PasswordInput
//                 label="Current Password"
//                 name="currentPassword"
//                 value={form.currentPassword}
//                 show={showCurrent}
//                 setShow={setShowCurrent}
//                 placeholder="Enter your current password"
//               />

//               <div className="border-t border-dashed border-gray-200" />

//               <PasswordInput
//                 label="New Password"
//                 name="newPassword"
//                 value={form.newPassword}
//                 show={showNew}
//                 setShow={setShowNew}
//                 placeholder="Enter your new password"
//               />

//               {/* Password Strength */}
//               {form.newPassword && (
//                 <div className="rounded-xl bg-gray-50 p-4">
//                   <div className="mb-2 flex items-center justify-between">
//                     <span className="text-xs font-semibold text-gray-600">
//                       Password Strength
//                     </span>
//                     <span className="text-xs font-bold text-gray-700">
//                       {strengthText}
//                     </span>
//                   </div>

//                   <div className="flex gap-1.5">
//                     {[1, 2, 3, 4, 5].map((item) => (
//                       <div
//                         key={item}
//                         className={`h-1.5 flex-1 rounded-full transition-all ${
//                           item <= strength
//                             ? strengthColor
//                             : "bg-gray-200"
//                         }`}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               )}

//               <PasswordInput
//                 label="Confirm New Password"
//                 name="confirmPassword"
//                 value={form.confirmPassword}
//                 show={showConfirm}
//                 setShow={setShowConfirm}
//                 placeholder="Re-enter your new password"
//               />

//               {form.confirmPassword && (
//                 <div className={`flex items-center gap-2 text-xs font-medium ${
//                   form.confirmPassword === form.newPassword
//                     ? "text-green-600"
//                     : "text-red-500"
//                 }`}>
//                   {form.confirmPassword === form.newPassword ? (
//                     <CheckCircle2 size={15} />
//                   ) : (
//                     <XCircle size={15} />
//                   )}
//                   {form.confirmPassword === form.newPassword
//                     ? "Passwords match"
//                     : "Passwords do not match"}
//                 </div>
//               )}

//               {/* Buttons */}
//               <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition hover:-translate-y-0.5 hover:shadow-red-500/30 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {loading ? (
//                     <>
//                       <RefreshCw size={16} className="animate-spin" />
//                       Updating...
//                     </>
//                   ) : (
//                     <>
//                       <ShieldCheck size={17} />
//                       Update Password
//                     </>
//                   )}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     setForm({
//                       currentPassword: "",
//                       newPassword: "",
//                       confirmPassword: "",
//                     })
//                   }
//                   className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
//                 >
//                   Reset
//                 </button>
//               </div>
//             </form>
//           </motion.div>

//           {/* Right Information */}
//           <motion.div
//             initial={{ opacity: 0, x: 15 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.45 }}
//             className="space-y-5"
//           >
//             {/* Security Card */}
//             <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-rose-600 p-6 text-white shadow-lg shadow-red-500/15">
//               <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border-[20px] border-white/10" />
//               <div className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-white/5" />

//               <div className="relative">
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
//                   <ShieldCheck size={26} />
//                 </div>

//                 <h3 className="text-lg font-bold">
//                   Account Security
//                 </h3>

//                 <p className="mt-2 text-sm leading-6 text-white/80">
//                   Protect your Blood Bank admin account by using a unique and strong password.
//                 </p>

//                 <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 p-3 text-xs font-medium">
//                   <CheckCircle2 size={17} />
//                   Security matters every day
//                 </div>
//               </div>
//             </div>

//             {/* Requirements */}
//             <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
//               <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-800">
//                 <LockKeyhole size={18} className="text-red-600" />
//                 Password Requirements
//               </h3>

//               <div className="space-y-3">
//                 {requirements.map((item, index) => (
//                   <div
//                     key={index}
//                     className="flex items-center gap-2.5"
//                   >
//                     {item.valid ? (
//                       <CheckCircle2
//                         size={16}
//                         className="shrink-0 text-green-500"
//                       />
//                     ) : (
//                       <XCircle
//                         size={16}
//                         className="shrink-0 text-gray-300"
//                       />
//                     )}

//                     <span className={`text-xs ${
//                       item.valid
//                         ? "font-medium text-green-600"
//                         : "text-gray-500"
//                     }`}>
//                       {item.label}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Tip Card */}
//             <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
//               <h3 className="mb-2 text-sm font-bold text-amber-800">
//                 Security Tip
//               </h3>
//               <p className="text-xs leading-6 text-amber-700">
//                 Never share your password with anyone. Avoid using your name, date of birth or common passwords.
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Page;


import CharacterCard from '@/app/components/admin/CharacterCard'
import React from 'react'



const Settingpage = () => {
  return (
    <div className='flex flex-1 justify-center items-center h-100'>
      underworking
    </div>
  )
}

export default Settingpage
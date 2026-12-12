
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Droplet,
//   Menu,
//   X,
//   Heart,
//   Phone,
//   ChevronRight,
// } from "lucide-react";

// const Navbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Blood Availability", href: "/blood-availability" },
//     { name: "Donor Registration", href: "/donor-registration" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   // Navbar animation
//   const navbarVariants = {
//     hidden: { opacity: 0, y: -25 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut",
//       },
//     },
//   };

//   // Navigation links animation
//   const linkVariants = {
//     hidden: { opacity: 0, y: -10 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.4 },
//     },
//   };

//   // Mobile menu animation
//   const mobileVariants = {
//     hidden: {
//       opacity: 0,
//       height: 0,
//       y: -10,
//     },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       y: 0,
//       transition: {
//         duration: 0.35,
//         ease: "easeInOut",
//         staggerChildren: 0.07,
//       },
//     },
//     exit: {
//       opacity: 0,
//       height: 0,
//       y: -10,
//       transition: {
//         duration: 0.25,
//         ease: "easeInOut",
//       },
//     },
//   };

//   const mobileLinkVariants = {
//     hidden: { opacity: 0, x: -15 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.3 },
//     },
//   };

//   return (
//     <>
//       {/* Top Bar */}
//       <div className="hidden md:block bg-red-700 text-white">
//         <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-sm">

//           <motion.p
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             Donate Blood, Save Lives ❤️
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//             className="flex items-center gap-2"
//           >
//             <Phone size={15} />
//             <span>Emergency Helpline: +91 98765 43210</span>
//           </motion.div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <motion.nav
//         variants={navbarVariants}
//         initial="hidden"
//         animate="visible"
//         className="bg-white shadow-md sticky top-0 z-50"
//       >
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="h-20 flex items-center justify-between">

//             {/* Logo */}
//             <Link href="/" className="flex items-center gap-2">

//               <motion.div
//                 whileHover={{ rotate: -10, scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 className="bg-red-600 p-2.5 rounded-xl"
//               >
//                 <Droplet className="text-white" size={30} />
//               </motion.div>

//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">
//                   Life
//                   <span className="text-red-600">Drop</span>
//                 </h1>

//                 <p className="text-xs text-gray-500">
//                   Blood Bank & Donation Center
//                 </p>
//               </div>
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden lg:flex items-center gap-6">

//               {navLinks.map((link, index) => (
//                 <motion.div
//                   key={link.name}
//                   variants={linkVariants}
//                   initial="hidden"
//                   animate="visible"
//                   transition={{ delay: index * 0.08 }}
//                 >
//                   <Link
//                     href={link.href}
//                     className="relative group text-gray-700 font-medium hover:text-red-600 transition-colors duration-300"
//                   >
//                     {link.name}

//                     {/* Animated Underline */}
//                     <motion.span
//                       className="absolute left-0 -bottom-2 h-0.5 bg-red-600"
//                       initial={{ width: 0 }}
//                       whileHover={{ width: "100%" }}
//                       transition={{ duration: 0.3 }}
//                     />
//                   </Link>
//                 </motion.div>
//               ))}

//             </div>

//             {/* Donate Button */}
//             <motion.div
//               className="hidden lg:block"
//               whileHover={{ scale: 1.05, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link
//                 href="/donate"
//                 className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg font-semibold transition-colors shadow-md shadow-red-200"
//               >
//                 <Heart size={18} />
//                 Donate Blood
//               </Link>
//             </motion.div>

//             {/* Mobile Menu Button */}
//             <motion.button
//               whileTap={{ scale: 0.85 }}
//               onClick={() => setMobileMenu(!mobileMenu)}
//               className="lg:hidden text-gray-800 p-2 rounded-lg hover:bg-red-50 transition"
//               aria-label="Toggle navigation menu"
//               aria-expanded={mobileMenu}
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.div
//                   key={mobileMenu ? "close" : "menu"}
//                   initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
//                   animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                   exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   {mobileMenu ? <X size={28} /> : <Menu size={28} />}
//                 </motion.div>
//               </AnimatePresence>
//             </motion.button>

//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence initial={false}>
//           {mobileMenu && (
//             <motion.div
//               variants={mobileVariants}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className="lg:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
//             >
//               <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">

//                 {navLinks.map((link) => (
//                   <motion.div
//                     key={link.name}
//                     variants={mobileLinkVariants}
//                   >
//                     <Link
//                       href={link.href}
//                       onClick={() => setMobileMenu(false)}
//                       className="flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-red-50 hover:text-red-600 transition-colors duration-300"
//                     >
//                       {link.name}

//                       <ChevronRight size={18} />
//                     </Link>
//                   </motion.div>
//                 ))}

//                 {/* Mobile Donate Button */}
//                 <motion.div variants={mobileLinkVariants}>
//                   <Link
//                     href="/donate"
//                     onClick={() => setMobileMenu(false)}
//                     className="flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors"
//                   >
//                     <Heart size={18} />
//                     Donate Blood
//                   </Link>
//                 </motion.div>

//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//       </motion.nav>
//     </>
//   );
// };

// export default Navbar;





// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Droplet,
//   Menu,
//   X,
//   Heart,
//   Phone,
//   ArrowUpRight,
//   MapPin,
//   ChevronRight,
//   Clock,
//   ShieldCheck,
// } from "lucide-react";

// const Navbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const pathname = usePathname();

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Blood Availability", href: "/blood-availability" },
//     { name: "Donor Registration", href: "/donor-registration" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   const menuVariants = {
//     hidden: { opacity: 0, height: 0 },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: {
//         duration: 0.35,
//         ease: "easeInOut",
//         staggerChildren: 0.06,
//       },
//     },
//     exit: {
//       opacity: 0,
//       height: 0,
//       transition: { duration: 0.25 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -15 },
//     visible: { opacity: 1, x: 0 },
//   };

//   const isActive = (href) => {
//     if (href === "/") return pathname === "/";
//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   return (
//     <header className="relative z-50 w-full">

//       {/* Premium Top Bar */}
//       <div className="hidden md:block bg-[#8f1025] text-white">
//         <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
//           <div className="h-10 flex items-center justify-between">

//             <div className="flex items-center gap-2 text-[12px] font-medium tracking-wide">
//               <Heart size={14} className="text-red-200" />
//               <span>
//                 Every Blood Donor Is A <span className="font-bold">Lifesaver</span>
//               </span>
//             </div>

//             <div className="flex items-center gap-6 text-[12px] font-medium text-red-50">

//               <div className="flex items-center gap-2">
//                 <Clock size={14} />
//                 <span>24/7 Blood Bank Services</span>
//               </div>

//               <div className="w-px h-4 bg-white/30" />

//               <a
//                 href="tel:+919876543210"
//                 className="flex items-center gap-2 hover:text-white transition"
//               >
//                 <Phone size={14} />
//                 <span>Emergency: +91 98765 43210</span>
//               </a>

//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <motion.nav
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="bg-white border-b border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)]"
//       >
//         <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">

//           <div className="h-[82px] flex items-center justify-between">

//             {/* Logo */}
//             <Link href="/" className="flex items-center gap-3 group">

//               <motion.div
//                 whileHover={{ scale: 1.08, rotate: -8 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-[#9f1239] flex items-center justify-center shadow-lg shadow-red-200"
//               >
//                 <Droplet size={29} className="text-white fill-white/20" />

//                 <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
//               </motion.div>

//               <div>
//                 <h1 className="text-[25px] leading-none font-extrabold tracking-tight text-gray-900">
//                   Life<span className="text-[#c51d3a]">Drop</span>
//                 </h1>

//                 <p className="text-[10px] uppercase tracking-[2px] text-gray-500 font-semibold mt-1.5">
//                   Blood Bank & Donation
//                 </p>
//               </div>
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden xl:flex items-center gap-1">

//               {navLinks.map((link, index) => {
//                 const active = isActive(link.href);

//                 return (
//                   <motion.div
//                     key={link.name}
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{
//                       duration: 0.4,
//                       delay: index * 0.07,
//                     }}
//                   >
//                     <Link
//                       href={link.href}
//                       className={`relative block px-3 py-3 text-[13px] font-semibold rounded-xl transition-all duration-300 ${
//                         active
//                           ? "text-[#c51d3a] bg-red-50"
//                           : "text-gray-600 hover:text-[#c51d3a] hover:bg-red-50/70"
//                       }`}
//                     >
//                       {link.name}

//                       {active && (
//                         <motion.span
//                           layoutId="activeNavbar"
//                           className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#c51d3a] rounded-full"
//                           transition={{
//                             type: "spring",
//                             stiffness: 380,
//                             damping: 30,
//                           }}
//                         />
//                       )}
//                     </Link>
//                   </motion.div>
//                 );
//               })}

//             </div>

//             {/* Desktop CTA */}
//             <div className="hidden lg:flex items-center gap-3">

//               <motion.a
//                 href="tel:+919876543210"
//                 whileHover={{ scale: 1.05 }}
//                 className="hidden 2xl:flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 text-gray-600 hover:text-red-600 hover:border-red-200 transition"
//                 aria-label="Call emergency helpline"
//               >
//                 <Phone size={19} />
//               </motion.a>

//               <motion.div
//                 whileHover={{ y: -3, scale: 1.03 }}
//                 whileTap={{ scale: 0.96 }}
//               >
//                 <Link
//                   href="/donate"
//                   className="group flex items-center gap-3 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#c51d3a] to-[#97132e] text-white shadow-lg shadow-red-200/70 hover:shadow-red-300/70 transition-all duration-300"
//                 >
//                   <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
//                     <Heart size={17} />
//                   </div>

//                   <div>
//                     <p className="text-[13px] font-bold leading-none">
//                       Donate Blood
//                     </p>
//                     <p className="text-[9px] text-red-100 mt-1">
//                       Save Someone's Life
//                     </p>
//                   </div>

//                   <ArrowUpRight
//                     size={17}
//                     className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
//                   />
//                 </Link>
//               </motion.div>

//             </div>

//             {/* Mobile Menu Toggle */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setMobileMenu(!mobileMenu)}
//               className="xl:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-red-50 text-[#c51d3a] hover:bg-red-100 transition"
//               aria-label="Toggle navigation"
//               aria-expanded={mobileMenu}
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.div
//                   key={mobileMenu ? "close" : "menu"}
//                   initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
//                   animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                   exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   {mobileMenu ? <X size={25} /> : <Menu size={25} />}
//                 </motion.div>
//               </AnimatePresence>
//             </motion.button>

//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence initial={false}>
//           {mobileMenu && (
//             <motion.div
//               variants={menuVariants}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className="xl:hidden overflow-hidden bg-white border-t border-gray-100"
//             >
//               <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5">

//                 {/* Mobile Header */}
//                 <div className="flex items-center justify-between mb-4 px-3">
//                   <div>
//                     <p className="text-sm font-bold text-gray-900">
//                       Explore LifeDrop
//                     </p>
//                     <p className="text-xs text-gray-500 mt-1">
//                       Every drop counts.
//                     </p>
//                   </div>

//                   <ShieldCheck className="text-red-500" size={23} />
//                 </div>

//                 {/* Links */}
//                 <div className="space-y-1">

//                   {navLinks.map((link) => {
//                     const active = isActive(link.href);

//                     return (
//                       <motion.div
//                         key={link.name}
//                         variants={itemVariants}
//                       >
//                         <Link
//                           href={link.href}
//                           onClick={() => setMobileMenu(false)}
//                           className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold text-sm transition-all ${
//                             active
//                               ? "bg-red-50 text-[#c51d3a]"
//                               : "text-gray-700 hover:bg-red-50 hover:text-[#c51d3a]"
//                           }`}
//                         >
//                           {link.name}

//                           <ChevronRight size={17} />
//                         </Link>
//                       </motion.div>
//                     );
//                   })}

//                 </div>

//                 {/* Mobile Donate CTA */}
//                 <motion.div variants={itemVariants} className="mt-4">
//                   <Link
//                     href="/donate"
//                     onClick={() => setMobileMenu(false)}
//                     className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-gradient-to-r from-[#c51d3a] to-[#97132e] text-white font-bold text-sm shadow-lg shadow-red-200"
//                   >
//                     <Heart size={19} />
//                     Become A Blood Donor
//                     <ArrowUpRight size={17} />
//                   </Link>
//                 </motion.div>

//                 {/* Mobile Emergency */}
//                 <motion.a
//                   variants={itemVariants}
//                   href="tel:+919876543210"
//                   className="flex items-center gap-3 mt-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
//                 >
//                   <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
//                     <Phone size={18} />
//                   </div>

//                   <div>
//                     <p className="text-xs text-gray-500">
//                       Emergency Helpline
//                     </p>
//                     <p className="text-sm font-bold text-gray-900">
//                       +91 98765 43210
//                     </p>
//                   </div>
//                 </motion.a>

//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//       </motion.nav>
//     </header>
//   );
// };

// export default Navbar;



// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Droplet,
//   Menu,
//   X,
//   Heart,
//   Phone,
//   ArrowUpRight,
//   ChevronRight,
//   Clock,
//   ShieldCheck,
//   LogIn,
// } from "lucide-react";
// import MyButton from '../../components/common/MyButton'

// const Navbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const pathname = usePathname();
//   const router = useRouter();

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     // { name: "Blood Availability", href: "/blood-availability" },
//     { name: "Donor Registration", href: "/donor-registration" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Blog", href: "/blog" },
//     { name: "Gallery", href: "/gallery" },
//     { name: "Contact Us", href: "/contact" },
//   ];



//   const menuVariants = {
//     hidden: { opacity: 0, height: 0 },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: { duration: 0.35, ease: "easeInOut", staggerChildren: 0.06 },
//     },
//     exit: { opacity: 0, height: 0, transition: { duration: 0.25 } },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -15 },
//     visible: { opacity: 1, x: 0 },
//   };

//   const isActive = (href) => {
//     if (href === "/") return pathname === "/";
//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   return (
//     <header className="relative z-50 w-full">
//       {/* Premium Top Bar — unified rose/red */}
//       {/* <div className="hidden md:block bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white">
//         <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
//           <div className="h-9 flex items-center justify-between">
//             <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide">
//               <Heart size={12} className="text-rose-100" />
//               <span>
//                 Every Blood Donor Is A <span className="font-bold">Lifesaver</span>
//               </span>
//             </div>

//             <div className="flex items-center gap-5 text-[11px] font-medium text-rose-50">
//               <div className="flex items-center gap-1.5">
//                 <Clock size={12} />
//                 <span>24/7 Blood Bank Services</span>
//               </div>

//               <div className="w-px h-3.5 bg-white/30" />

//               <a
//                 href="tel:+919876543210"
//                 className="flex items-center gap-1.5 hover:text-white transition"
//               >
//                 <Phone size={12} />
//                 <span>Emergency: +91 98765 43210</span>
//               </a>

//              <button
//                 type="button"
//                 onClick={() => alert("Login")}
//                 className="inline-flex items-center gap-2 rounded-xl border border-red-600 px-5 py-2.5 text-sm font-semibold text-red-600 transition-all duration-300 hover:bg-gradient-to-r hover:from-red-600 hover:to-rose-600 hover:text-white hover:shadow-lg hover:shadow-red-500/20"
//               >
//                 <LogIn size={18} />
//                 Login
//               </button>
//             </div>
//           </div>
//         </div>
//       </div> */}

//       <div className="hidden md:block bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white">
//   <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
//     <div className="h-10 flex items-center justify-between">

//       <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide">
//         <Heart size={13} className="text-rose-100" />
//         <span>
//           Every Blood Donor Is A{" "}
//           <span className="font-bold">Lifesaver</span>
//         </span>
//       </div>

//       <div className="flex items-center gap-5 text-[11px] font-medium text-rose-50">

//         <div className="flex items-center gap-1.5">
//           <Clock size={13} />
//           <span>24/7 Blood Bank Services</span>
//         </div>

//         <div className="w-px h-3.5 bg-white/30" />

//         <a
//           href="tel:+919876543210"
//           className="flex items-center gap-1.5 hover:text-white transition"
//         >
//           <Phone size={13} />
//           <span>Emergency: +91 98765 43210</span>
//         </a>

//         <div className="w-px h-3.5 bg-white/30" />

//         {/* <button
//           type="button"
//           onClick={() => alert("Login")}
//           className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-4 py-1.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-red-600 hover:shadow-md"
//         >
//           <LogIn size={14} />
//           Login
//         </button> */}

//           <button
//             type="button"
//             onClick={() => router.push("/auth/login")}
//             className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-4 py-1.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-red-600 hover:shadow-md"
//           >
//             <LogIn size={14} />
//             Login
//           </button>
//     </div>
//     </div>
//   </div>
// </div>

//       {/* Main Navbar */}
//       <motion.nav
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="bg-white border-b border-rose-100/70 shadow-[0_4px_25px_rgba(244,63,94,0.06)]"
//       >
//         <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
//           <div className="h-[72px] flex items-center justify-between">
//             {/* Logo */}
//             <Link href="/" className="flex items-center gap-2.5 group">
//               <motion.div
//                 whileHover={{ scale: 1.06, rotate: -6 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/25"
//               >
//                 <Droplet size={24} className="text-white fill-white/20" />
//                 <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
//               </motion.div>

//               <div>
//                 <h1 className="text-[22px] leading-none font-extrabold tracking-tight text-gray-900">
//                   Jabalpur <span className="text-red-600">BloodBank</span>
//                 </h1>
//                 <p className="text-[9px] uppercase tracking-[1.8px] text-gray-500 font-semibold mt-1">
//                   Blood Bank & Donation
//                 </p>
//               </div>
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden xl:flex items-center gap-0.5">
//               {navLinks.map((link, index) => {
//                 const active = isActive(link.href);

//                 return (
//                   <motion.div
//                     key={link.name}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.4, delay: index * 0.06 }}
//                   >
//                     <Link
//                       href={link.href}
//                       className={`relative block px-3 py-2.5 text-[12px] font-semibold rounded-lg transition-all duration-300 ${
//                         active
//                           ? "text-red-600 bg-rose-50"
//                           : "text-gray-600 hover:text-red-600 hover:bg-rose-50/70"
//                       }`}
//                     >
//                       {link.name}

//                       {/* {active && (
//                         <motion.span
//                           layoutId="activeNavbar"
//                           className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-red-500 to-rose-500 rounded-full"
//                           transition={{ type: "spring", stiffness: 380, damping: 30 }}
//                         />
//                       )} */}
//                     </Link>
//                   </motion.div>
//                 );
//               })}
//             </div>

//             {/* Desktop CTA */}
//             <div className="hidden lg:flex items-center gap-2.5">
//               {/* <motion.a
//                 href="tel:+919876543210"
//                 whileHover={{ scale: 1.05 }}
//                 className="hidden 2xl:flex items-center justify-center w-9 h-9 rounded-lg border border-rose-100 text-gray-600 hover:text-red-600 hover:border-rose-200 transition"
//                 aria-label="Call emergency helpline"
//               >
//                 <Phone size={16} />
//               </motion.a> */}

//               <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
//                 <Link
//                   href="/donate"
//                   className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-300"
//                 >
//                   <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
//                     <Heart size={14} />
//                   </div>

//                   <div>
//                     <p className="text-[12px] font-bold leading-none">
//                       Donate Blood
//                     </p>
//                     <p className="text-[8px] text-rose-100 mt-0.5">
//                       Save Someone's Life
//                     </p>
//                   </div>

//                   <ArrowUpRight
//                     size={14}
//                     className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
//                   />
//                 </Link>
//               </motion.div>
//             </div>

//             {/* Mobile Menu Toggle */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setMobileMenu(!mobileMenu)}
//               className="xl:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-rose-50 text-red-600 hover:bg-rose-100 transition"
//               aria-label="Toggle navigation"
//               aria-expanded={mobileMenu}
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.div
//                   key={mobileMenu ? "close" : "menu"}
//                   initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
//                   animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                   exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   {mobileMenu ? <X size={22} /> : <Menu size={22} />}
//                 </motion.div>
//               </AnimatePresence>
//             </motion.button>
//           </div>
//         </div>

        

//         {/* Mobile Navigation */}
//         <AnimatePresence initial={false}>
//           {mobileMenu && (
//             <motion.div
//               variants={menuVariants}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className="xl:hidden overflow-hidden bg-white border-t border-rose-100/70"
//             >
//               <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-4">
//                 {/* Mobile Header */}
//                 <div className="flex items-center justify-between mb-3 px-2">
//                   <div>
//                     <p className="text-[13px] font-bold text-gray-900">
//                       Explore LifeDrop
//                     </p>
//                     <p className="text-[11px] text-gray-500 mt-0.5">
//                       Every drop counts.
//                     </p>
//                   </div>

//                   <ShieldCheck className="text-red-500" size={20} />
//                 </div>

//                 {/* Links */}
//                 <div className="space-y-0.5">
//                   {navLinks.map((link) => {
//                     const active = isActive(link.href);

//                     return (
//                       <motion.div key={link.name} variants={itemVariants}>
//                         <Link
//                           href={link.href}
//                           onClick={() => setMobileMenu(false)}
//                           className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg font-semibold text-[13px] transition-all ${
//                             active
//                               ? "bg-rose-50 text-red-600"
//                               : "text-gray-700 hover:bg-rose-50 hover:text-red-600"
//                           }`}
//                         >
//                           {link.name}
//                           <ChevronRight size={15} />
//                         </Link>
//                       </motion.div>
//                     );
//                   })}
//                 </div>

//                 {/* Mobile Donate CTA */}
//                 <motion.div variants={itemVariants} className="mt-3">
//                   <Link
//                     href="/donate"
//                     onClick={() => setMobileMenu(false)}
//                     className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-[13px] shadow-md shadow-red-500/20"
//                   >
//                     <Heart size={16} />
//                     Become A Blood Donor
//                     <ArrowUpRight size={15} />
//                   </Link>
//                 </motion.div>

//                 {/* Mobile Emergency */}
//                 {/* <motion.a
//                   variants={itemVariants}
//                   href="tel:+919876543210"
//                   className="flex items-center gap-3 mt-3 p-3 rounded-xl bg-rose-50/60 border border-rose-100"
//                 >
//                   <div className="w-9 h-9 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
//                     <Phone size={16} />
//                   </div>

//                   <div>
//                     <p className="text-[10px] text-gray-500">
//                       Emergency Helpline
//                     </p>
//                     <p className="text-[12px] font-bold text-gray-900">
//                       +91 98765 43210
//                     </p>
//                   </div>
//                 </motion.a> */}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>
//     </header>
//   );
// };

// export default Navbar;


// new code navbar fixed 


// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   Droplet,
//   Menu,
//   X,
//   Heart,
//   Phone,
//   ArrowUpRight,
//   ChevronRight,
//   Clock,
//   ShieldCheck,
//   LogIn,
// } from "lucide-react";

// const Navbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [isFixed, setIsFixed] = useState(false);

//   const navbarRef = useRef(null);
//   const navbarTopRef = useRef(0);

//   const pathname = usePathname();
//   const router = useRouter();

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Donor Registration", href: "/donor-registration" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Blog", href: "/blog" },
//     { name: "Gallery", href: "/gallery" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   // Sticky Navbar
//   useEffect(() => {
//     const updateNavbarPosition = () => {
//       if (!navbarRef.current) return;

//       navbarTopRef.current =
//         navbarRef.current.getBoundingClientRect().top +
//         window.scrollY;
//     };

//     const handleScroll = () => {
//       const shouldFix =
//         window.scrollY >= navbarTopRef.current - 10;

//       setIsFixed((previous) =>
//         previous !== shouldFix ? shouldFix : previous
//       );
//     };

//     updateNavbarPosition();
//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     window.addEventListener("resize", updateNavbarPosition);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//       window.removeEventListener("resize", updateNavbarPosition);
//     };
//   }, []);

//   useEffect(() => {
//     setMobileMenu(false);
//   }, [pathname]);

//   const isActive = (href) => {
//     if (href === "/") return pathname === "/";
//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   const menuVariants = {
//     hidden: { opacity: 0, height: 0 },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: {
//         duration: 0.35,
//         ease: "easeInOut",
//         staggerChildren: 0.06,
//       },
//     },
//     exit: {
//       opacity: 0,
//       height: 0,
//       transition: { duration: 0.25 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -15 },
//     visible: { opacity: 1, x: 0 },
//   };

//   return (
//     <header className="relative z-50 w-full">

//       {/* TOP INFORMATION BAR */}
//       <div className="hidden md:block bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white">

//         <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

//           <div className="h-10 flex items-center justify-between">

//             <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide">
//               <Heart size={13} className="text-rose-100" />

//               <span>
//                 Every Blood Donor Is A{" "}
//                 <span className="font-bold">Lifesaver</span>
//               </span>
//             </div>

//             <div className="flex items-center gap-5 text-[11px] font-medium text-rose-50">

//               <div className="flex items-center gap-1.5">
//                 <Clock size={13} />
//                 <span>24/7 Blood Bank Services</span>
//               </div>

//               <div className="w-px h-3.5 bg-white/30" />

//               <a
//                 href="tel:+919876543210"
//                 className="flex items-center gap-1.5 hover:text-white transition"
//               >
//                 <Phone size={13} />
//                 <span>Emergency: +91 98765 43210</span>
//               </a>

//               <div className="w-px h-3.5 bg-white/30" />

//               <button
//                 type="button"
//                 onClick={() => router.push("/auth/login")}
//                 className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-4 py-1.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-red-600"
//               >
//                 <LogIn size={14} />
//                 Login
//               </button>

//             </div>
//           </div>
//         </div>
//       </div>

//       {/* NAVBAR POSITION HOLDER */}
//       <div
//         ref={navbarRef}
//         style={{
//           height: isFixed ? "72px" : "auto",
//         }}
//       >

//         {/* MAIN NAVBAR */}
//         <motion.nav
//           initial={{ opacity: 0, y: -15 }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{ duration: 0.4 }}
//           className={`
//             z-[999]
//             w-full
//             border
//             rounded-2xl
//             transition-all
//             duration-500
//             ${
//               isFixed
//                 ? `
//                   fixed
//                   top-[10px]
//                   left-[10px]
//                   right-[10px]
//                   w-auto
//                   bg-gradient-to-r
//                   from-red-50
//                   via-rose-50
//                   to-rose-100
//                   border-rose-200
//                   shadow-[0_8px_30px_rgba(244,63,94,0.16)]
//                 `
//                 : `
//                   relative
//                   bg-white
//                   border-rose-100/70
//                   shadow-[0_4px_25px_rgba(244,63,94,0.06)]
//                 `
//             }
//           `}
//         >

//           {/* NAVBAR INNER */}
//           <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">

//             <div className="h-[70px] flex items-center justify-between">

//               {/* LOGO */}
//               <Link
//                 href="/"
//                 className="flex items-center gap-2.5 group"
//               >

//                 <motion.div
//                   whileHover={{ scale: 1.06, rotate: -6 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/25"
//                 >
//                   <Droplet
//                     size={24}
//                     className="text-white fill-white/20"
//                   />

//                   <span
//                     className={`
//                       absolute -top-0.5 -right-0.5
//                       w-3 h-3 rounded-full border-2
//                       ${
//                         isFixed
//                           ? "bg-green-500 border-rose-50"
//                           : "bg-green-500 border-white"
//                       }
//                     `}
//                   />
//                 </motion.div>

//                 <div>
//                   <h1
//                     className={`
//                       text-[22px] leading-none
//                       font-extrabold tracking-tight
//                       transition-colors duration-500
//                       ${
//                         isFixed
//                           ? "text-red-700"
//                           : "text-gray-900"
//                       }
//                     `}
//                   >
//                     Jabalpur{" "}
//                     <span className="text-red-600">
//                       BloodBank
//                     </span>
//                   </h1>

//                   <p
//                     className={`
//                       text-[9px] uppercase
//                       tracking-[1.8px]
//                       font-semibold mt-1
//                       transition-colors duration-500
//                       ${
//                         isFixed
//                           ? "text-rose-600"
//                           : "text-gray-500"
//                       }
//                     `}
//                   >
//                     Blood Bank & Donation
//                   </p>
//                 </div>

//               </Link>

//               {/* DESKTOP NAVIGATION */}
//               <div className="hidden xl:flex items-center gap-0.5">

//                 {navLinks.map((link, index) => {
//                   const active = isActive(link.href);

//                   return (
//                     <motion.div
//                       key={link.name}
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{
//                         duration: 0.4,
//                         delay: index * 0.06,
//                       }}
//                     >
//                       <Link
//                         href={link.href}
//                         className={`
//                           relative block px-3 py-2.5
//                           text-[12px] font-semibold
//                           rounded-lg
//                           transition-all duration-300
//                           ${
//                             isFixed
//                               ? active
//                                 ? "text-red-700 bg-white/70"
//                                 : "text-red-800 hover:bg-white/60 hover:text-red-600"
//                               : active
//                                 ? "text-red-600 bg-rose-50"
//                                 : "text-gray-600 hover:text-red-600 hover:bg-rose-50/70"
//                           }
//                         `}
//                       >
//                         {link.name}

//                         {active && (
//                           <motion.span
//                             layoutId="activeNavbar"
//                             className="absolute bottom-1 left-3 right-3 h-[2px] bg-gradient-to-r from-red-500 to-rose-500 rounded-full"
//                             transition={{
//                               type: "spring",
//                               stiffness: 380,
//                               damping: 30,
//                             }}
//                           />
//                         )}
//                       </Link>
//                     </motion.div>
//                   );
//                 })}

//               </div>

//               {/* DESKTOP DONATE BUTTON */}
//               <div className="hidden lg:flex items-center gap-2.5">

//                 <motion.div
//                   whileHover={{ y: -2 }}
//                   whileTap={{ scale: 0.97 }}
//                 >
//                   <Link
//                     href="/donate"
//                     className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-300"
//                   >

//                     <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
//                       <Heart size={14} />
//                     </div>

//                     <div>
//                       <p className="text-[12px] font-bold leading-none">
//                         Donate Blood
//                       </p>

//                       <p className="text-[8px] text-rose-100 mt-0.5">
//                         Save Someone's Life
//                       </p>
//                     </div>

//                     <ArrowUpRight
//                       size={14}
//                       className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
//                     />

//                   </Link>
//                 </motion.div>

//               </div>

//               {/* MOBILE MENU BUTTON */}
//               <motion.button
//                 whileTap={{ scale: 0.9 }}
//                 onClick={() => setMobileMenu(!mobileMenu)}
//                 className={`
//                   xl:hidden w-10 h-10
//                   flex items-center justify-center
//                   rounded-lg transition-all duration-300
//                   ${
//                     isFixed
//                       ? "bg-rose-100 text-red-600 hover:bg-rose-200"
//                       : "bg-rose-50 text-red-600 hover:bg-rose-100"
//                   }
//                 `}
//                 aria-label="Toggle navigation"
//                 aria-expanded={mobileMenu}
//               >
//                 <AnimatePresence mode="wait" initial={false}>
//                   <motion.div
//                     key={mobileMenu ? "close" : "menu"}
//                     initial={{
//                       opacity: 0,
//                       rotate: -90,
//                       scale: 0.7,
//                     }}
//                     animate={{
//                       opacity: 1,
//                       rotate: 0,
//                       scale: 1,
//                     }}
//                     exit={{
//                       opacity: 0,
//                       rotate: 90,
//                       scale: 0.7,
//                     }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     {mobileMenu ? (
//                       <X size={22} />
//                     ) : (
//                       <Menu size={22} />
//                     )}
//                   </motion.div>
//                 </AnimatePresence>
//               </motion.button>

//             </div>
//           </div>

//           {/* MOBILE NAVIGATION */}
//           <AnimatePresence initial={false}>
//             {mobileMenu && (
//               <motion.div
//                 variants={menuVariants}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className={`
//                   xl:hidden overflow-hidden
//                   rounded-b-2xl
//                   border-t border-rose-200
//                   ${
//                     isFixed
//                       ? "bg-gradient-to-r from-red-50 via-rose-50 to-rose-100"
//                       : "bg-white border-rose-100/70"
//                   }
//                 `}
//               >

//                 <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-4">

//                   {/* MOBILE HEADER */}
//                   <div className="flex items-center justify-between mb-3 px-2">

//                     <div>
//                       <p className="text-[13px] font-bold text-red-700">
//                         Explore LifeDrop
//                       </p>

//                       <p className="text-[11px] text-gray-500 mt-0.5">
//                         Every drop counts.
//                       </p>
//                     </div>

//                     <ShieldCheck
//                       className="text-red-500"
//                       size={20}
//                     />

//                   </div>

//                   {/* MOBILE LINKS */}
//                   <div className="space-y-0.5">

//                     {navLinks.map((link) => {
//                       const active = isActive(link.href);

//                       return (
//                         <motion.div
//                           key={link.name}
//                           variants={itemVariants}
//                         >
//                           <Link
//                             href={link.href}
//                             onClick={() => setMobileMenu(false)}
//                             className={`
//                               flex items-center justify-between
//                               px-3.5 py-2.5 rounded-lg
//                               font-semibold text-[13px]
//                               transition-all
//                               ${
//                                 active
//                                   ? "bg-rose-100 text-red-700"
//                                   : "text-gray-700 hover:bg-rose-100 hover:text-red-600"
//                               }
//                             `}
//                           >
//                             {link.name}
//                             <ChevronRight size={15} />
//                           </Link>
//                         </motion.div>
//                       );
//                     })}

//                   </div>

//                   {/* MOBILE DONATE CTA */}
//                   <motion.div
//                     variants={itemVariants}
//                     className="mt-3"
//                   >
//                     <Link
//                       href="/donate"
//                       onClick={() => setMobileMenu(false)}
//                       className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-[13px] shadow-md shadow-red-500/20"
//                     >
//                       <Heart size={16} />
//                       Become A Blood Donor
//                       <ArrowUpRight size={15} />
//                     </Link>
//                   </motion.div>

//                   {/* MOBILE EMERGENCY */}
//                   <motion.a
//                     variants={itemVariants}
//                     href="tel:+919876543210"
//                     className="flex items-center gap-3 mt-3 p-3 rounded-xl bg-rose-50 border border-rose-100"
//                   >
//                     <div className="w-9 h-9 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
//                       <Phone size={16} />
//                     </div>

//                     <div>
//                       <p className="text-[10px] text-gray-500">
//                         Emergency Helpline
//                       </p>

//                       <p className="text-[12px] font-bold text-gray-900">
//                         +91 98765 43210
//                       </p>
//                     </div>
//                   </motion.a>

//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//         </motion.nav>
//       </div>
//     </header>
//   );
// };

// export default Navbar;



// "use client";

// import React, { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Droplet,
//   Menu,
//   X,
//   Heart,
//   Phone,
//   ArrowUpRight,
//   ChevronRight,
//   Clock,
//   ShieldCheck,
//   LogIn,
// } from "lucide-react";
// import Image from "next/image";

// const Navbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [isFixed, setIsFixed] = useState(false);

//   const pathname = usePathname();
//   const router = useRouter();

//   const navbarWrapperRef = useRef(null);
//   const navbarTopRef = useRef(0);

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Donor Registration", href: "/donor-registration" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Blog", href: "/blog" },
//     { name: "Gallery", href: "/gallery" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   // Sticky Navbar Logic
//   useEffect(() => {
//     const calculateNavbarPosition = () => {
//       if (!navbarWrapperRef.current) return;

//       const rect = navbarWrapperRef.current.getBoundingClientRect();
//       navbarTopRef.current = rect.top + window.scrollY;
//     };

//     const handleScroll = () => {
//       const shouldFix = window.scrollY >= navbarTopRef.current;

//       setIsFixed((previous) =>
//         previous !== shouldFix ? shouldFix : previous
//       );
//     };

//     calculateNavbarPosition();

//     const handleResize = () => {
//       setIsFixed(false);

//       requestAnimationFrame(() => {
//         calculateNavbarPosition();
//         handleScroll();
//       });
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   const menuVariants = {
//     hidden: {
//       opacity: 0,
//       height: 0,
//     },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: {
//         duration: 0.35,
//         ease: "easeInOut",
//         staggerChildren: 0.06,
//       },
//     },
//     exit: {
//       opacity: 0,
//       height: 0,
//       transition: {
//         duration: 0.25,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: {
//       opacity: 0,
//       x: -15,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//     },
//   };

//   const isActive = (href) => {
//     if (href === "/") return pathname === "/";
//     return pathname === href || pathname.startsWith(`${href}/`);
//   };
  

//   return (
//     <header className="relative z-50 w-full">

//       {/* Top Information Bar */}
//       <div className="hidden md:block bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white">
//         <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
//           <div className="h-10 flex items-center justify-between">

//             <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide">
//               <Heart size={13} className="text-rose-100" />

//               <span>
//                 Every Blood Donor Is A{" "}
//                 <span className="font-bold">Lifesaver</span>
//               </span>
//             </div>

//             <div className="flex items-center gap-5 text-[11px] font-medium text-rose-50">

//               <div className="flex items-center gap-1.5">
//                 <Clock size={13} />
//                 <span>24/7 Blood Bank Services</span>
//               </div>

//               <div className="w-px h-3.5 bg-white/30" />

//               <a
//                 href="tel:+919876543210"
//                 className="flex items-center gap-1.5 hover:text-white transition"
//               >
//                 <Phone size={13} />
//                 <span>Emergency: +91 98765 43210</span>
//               </a>

//               <div className="w-px h-3.5 bg-white/30" />

//               {/* <button
//                 type="button"
//                 onClick={() => router.push("/auth/login")}
//                 className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-4 py-1.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-red-600 hover:shadow-md"
//               >
//                 <LogIn size={14} />
//                 Login
//               </button> */}

//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navbar Placeholder Wrapper */}
//       <div
//         ref={navbarWrapperRef}
//         style={{
//           height: isFixed ? "72px" : "auto",
//         }}
//       >

//         {/* Main Navbar */}
//         <motion.nav
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//           className={`
//             box-border w-full
//             transition-all duration-300 ease-in-out
//             ${
//               isFixed
//                 ? "fixed !top-[10px] !left-[10px] !right-[10px] !w-auto z-[1000] rounded-xl border border-white/20 bg-gradient-to-r from-red-600 via-rose-600 to-red-600 shadow-xl shadow-red-900/20"
//                 : "relative bg-white border-b border-rose-100/70 shadow-[0_4px_25px_rgba(244,63,94,0.06)]"
//             }
//           `}
//         >

//           <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">

//             <div className="h-[72px] flex items-center justify-between">

//               {/* Logo */}
//               <Link
//                 href="/"
//                 className="flex items-center gap-2.5 group shrink-0"
//               >
//                 {/* <motion.div
//                   whileHover={{ scale: 1.06, rotate: -6 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/25"
//                 >
//                   <Droplet
//                     size={24}
//                     className="text-white fill-white/20"
//                   />

//                   <span
//                     className={`absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 rounded-full ${
//                       isFixed ? "border-red-600" : "border-white"
//                     }`}
//                   />
//                 </motion.div> */}


//                   <motion.div
//                 whileHover={{ scale: 1.06, rotate: -6 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/25"
//               >
//                 <Image
//                   src="/images/logo.png"
//                   alt="Blood Bank Logo"
//                   width={32}
//                   height={32}
//                   className="w-9 h-9 object-contain"
//                 />

//                 {/* <span
//                   className={`absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 rounded-full ${
//                     isFixed ? "border-red-600" : "border-white"
//                   }`}
//                 /> */}
//               </motion.div>
//                 <div>
//                   <h1
//                     className={`text-[18px] leading-none font-extrabold tracking-tight transition-colors duration-300 ${
//                       isFixed ? "text-white" : "text-gray-900"
//                     }`}
//                   >
//                     Jabalpur{" "}
//                     <span className={isFixed ? "text-white" : "text-red-600"}>
//                       BloodBank
//                     </span>
//                   </h1>

//                   <p
//                     className={`text-[9px] uppercase tracking-[1.8px] font-semibold mt-1 transition-colors duration-300 ${
//                       isFixed ? "text-rose-100" : "text-gray-500"
//                     }`}
//                   >
//                     Blood Bank & Donation
//                   </p>
//                 </div>
//               </Link>

//               {/* Desktop Navigation */}
//               <div className="hidden xl:flex items-center gap-0.5">
//                 {navLinks.map((link, index) => {
//                   const active = isActive(link.href);

//                   return (
//                     <motion.div
//                       key={link.name}
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{
//                         duration: 0.4,
//                         delay: index * 0.06,
//                       }}
//                     >
//                       <Link
//                         href={link.href}
//                         className={`relative block px-3 py-2.5 text-[12px] font-semibold rounded-lg transition-all duration-300 ${
//                           isFixed
//                             ? active
//                               ? "text-white bg-white/20"
//                               : "text-white hover:text-white hover:bg-white/15"
//                             : active
//                               ? "text-red-600 bg-rose-50"
//                               : "text-gray-600 hover:text-red-600 hover:bg-rose-50/70"
//                               //  : "text-gray-600 hover:text-white hover:bg-red-600"
//                         }`}
//                       >
//                         {link.name}
//                       </Link>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               {/* Desktop Donate CTA */}
//               <div className="hidden lg:flex items-center gap-2.5">

//                 <motion.div
//                   whileHover={{ y: -2 }}
//                   whileTap={{ scale: 0.97 }}
//                 >
//                   <Link
//                     href="/donate"
//                     className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 ${
//                       isFixed
//                         ? "bg-white text-red-600 shadow-md hover:bg-rose-50"
//                         : "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/20 hover:shadow-red-500/30"
//                     }`}
//                   >
//                     <div
//                       className={`w-7 h-7 rounded-lg flex items-center justify-center ${
//                         isFixed ? "bg-red-50" : "bg-white/15"
//                       }`}
//                     >
//                       <Heart size={14} />
//                     </div>

//                     <div>
//                       <p className="text-[12px] font-bold leading-none">
//                         Donate Blood
//                       </p>

//                       <p
//                         className={`text-[8px] mt-0.5 ${
//                           isFixed ? "text-rose-500" : "text-rose-100"
//                         }`}
//                       >
//                         Save Someone's Life
//                       </p>
//                     </div>

//                     <ArrowUpRight
//                       size={14}
//                       className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
//                     />
//                   </Link>
//                 </motion.div>

//               </div>

//               {/* Mobile Menu Toggle */}
//               <motion.button
//                 whileTap={{ scale: 0.9 }}
//                 onClick={() => setMobileMenu(!mobileMenu)}
//                 className={`xl:hidden w-10 h-10 flex items-center justify-center rounded-lg transition ${
//                   isFixed
//                     ? "bg-white/15 text-white hover:bg-white/25"
//                     : "bg-rose-50 text-red-600 hover:bg-rose-100"
//                 }`}
//                 aria-label="Toggle navigation"
//                 aria-expanded={mobileMenu}
//               >
//                 <AnimatePresence mode="wait" initial={false}>
//                   <motion.div
//                     key={mobileMenu ? "close" : "menu"}
//                     initial={{
//                       opacity: 0,
//                       rotate: -90,
//                       scale: 0.7,
//                     }}
//                     animate={{
//                       opacity: 1,
//                       rotate: 0,
//                       scale: 1,
//                     }}
//                     exit={{
//                       opacity: 0,
//                       rotate: 90,
//                       scale: 0.7,
//                     }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     {mobileMenu ? <X size={22} /> : <Menu size={22} />}
//                   </motion.div>
//                 </AnimatePresence>
//               </motion.button>

//             </div>
//           </div>

//           {/* Mobile Navigation */}
//           <AnimatePresence initial={false}>
//             {mobileMenu && (
//               <motion.div
//                 variants={menuVariants}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className={`xl:hidden overflow-hidden border-t ${
//                   isFixed
//                     ? "bg-white border-rose-100"
//                     : "bg-white border-rose-100/70"
//                 }`}
//               >
//                 <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-4">

//                   {/* Mobile Header */}
//                   <div className="flex items-center justify-between mb-3 px-2">

//                     <div>
//                       <p className="text-[13px] font-bold text-gray-900">
//                         Explore LifeDrop
//                       </p>

//                       <p className="text-[11px] text-gray-500 mt-0.5">
//                         Every drop counts.
//                       </p>
//                     </div>

//                     <ShieldCheck
//                       className="text-red-500"
//                       size={20}
//                     />
//                   </div>

//                   {/* Mobile Links */}
//                   <div className="space-y-0.5">
//                     {navLinks.map((link) => {
//                       const active = isActive(link.href);

//                       return (
//                         <motion.div
//                           key={link.name}
//                           variants={itemVariants}
//                         >
//                           <Link
//                             href={link.href}
//                             onClick={() => setMobileMenu(false)}
//                             className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg font-semibold text-[13px] transition-all ${
//                               active
//                                 ? "bg-rose-50 text-red-600"
//                                 : "text-gray-700 hover:bg-rose-50 hover:text-red-600"
//                             }`}
//                           >
//                             {link.name}
//                             <ChevronRight size={15} />
//                           </Link>
//                         </motion.div>
//                       );
//                     })}
//                   </div>

//                   {/* Mobile Donate CTA */}
//                   <motion.div
//                     variants={itemVariants}
//                     className="mt-3"
//                   >
//                     <Link
//                       href="/donate"
//                       onClick={() => setMobileMenu(false)}
//                       className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-[13px] shadow-md shadow-red-500/20"
//                     >
//                       <Heart size={16} />
//                       Become A Blood Donor
//                       <ArrowUpRight size={15} />
//                     </Link>
//                   </motion.div>

//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//         </motion.nav>
//       </div>
//     </header>
//   );
// };

// export default Navbar;



// 12-12-2026


"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Heart,
  Phone,
  ArrowUpRight,
  ChevronRight,
  Clock,
  ShieldCheck,
  LogIn,
} from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const navbarWrapperRef = useRef(null);
  const navbarTopRef = useRef(0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Donor Registration", href: "/donor-registration" },
    { name: "Donation Camps", href: "/donation-camps" },
    { name: "Blog", href: "/blog" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  // Admin Authentication Check
  const handleAdminLogin = async () => {
    if (isCheckingAuth) return;

    try {
      setIsCheckingAuth(true);

      const response = await fetch("/api/auth/check", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (response.ok) {
        router.push("/admin/dashboard");
      } else {
        router.push("/auth/login");
      }
    } catch (error) {
      console.error("Authentication Error:", error);
      router.push("/auth/login");
    } finally {
      setIsCheckingAuth(false);
    }
  };

  // Sticky Navbar Logic
  useEffect(() => {
    const calculateNavbarPosition = () => {
      if (!navbarWrapperRef.current) return;

      const rect = navbarWrapperRef.current.getBoundingClientRect();
      navbarTopRef.current = rect.top + window.scrollY;
    };

    const handleScroll = () => {
      const shouldFix = window.scrollY >= navbarTopRef.current;

      setIsFixed((previous) =>
        previous !== shouldFix ? shouldFix : previous
      );
    };

    calculateNavbarPosition();

    const handleResize = () => {
      setIsFixed(false);

      requestAnimationFrame(() => {
        calculateNavbarPosition();
        handleScroll();
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const menuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.35,
        ease: "easeInOut",
        staggerChildren: 0.06,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: -15,
    },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="relative z-50 w-full">

      {/* Top Information Bar */}
      <div className="hidden md:block bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="h-10 flex items-center justify-between">

            <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide">
              <Heart size={13} className="text-rose-100" />

              <span>
                Every Blood Donor Is A{" "}
                <span className="font-bold">Lifesaver</span>
              </span>
            </div>

            <div className="flex items-center gap-5 text-[11px] font-medium text-rose-50">

              <div className="flex items-center gap-1.5">
                <Clock size={13} />
                <span>24/7 Blood Bank Services</span>
              </div>

              <div className="w-px h-3.5 bg-white/30" />

              <a
                href="tel:+919876543210"
                className="flex items-center gap-1.5 hover:text-white transition"
              >
                <Phone size={13} />
                <span>Emergency: +91 98765 43210</span>
              </a>

              <div className="w-px h-3.5 bg-white/30" />

              {/* Admin Login */}
              <button
                type="button"
                onClick={handleAdminLogin}
                disabled={isCheckingAuth}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-4 py-1.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-red-600 hover:shadow-md disabled:opacity-60"
              >
                <LogIn size={14} />
                {isCheckingAuth ? "Please wait..." : "Admin Login"}
              </button>

            </div>
          </div>
        </div>
      </div>

      {/* Navbar Placeholder Wrapper */}
      <div
        ref={navbarWrapperRef}
        style={{
          height: isFixed ? "72px" : "auto",
        }}
      >

        {/* Main Navbar */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`
            box-border w-full
            transition-all duration-300 ease-in-out
            ${
              isFixed
                ? "fixed !top-[10px] !left-[10px] !right-[10px] !w-auto z-[1000] rounded-xl border border-white/20 bg-gradient-to-r from-red-600 via-rose-600 to-red-600 shadow-xl shadow-red-900/20"
                : "relative bg-white border-b border-rose-100/70 shadow-[0_4px_25px_rgba(244,63,94,0.06)]"
            }
          `}
        >

          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">

            <div className="h-[72px] flex items-center justify-between">

              {/* Logo */}
              <Link
                href="/"
                className="flex items-center gap-2.5 group shrink-0"
              >

                <motion.div
                  whileHover={{ scale: 1.06, rotate: -6 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/25"
                >
                  <Image
                    src="/images/logo.png"
                    alt="Blood Bank Logo"
                    width={32}
                    height={32}
                    className="w-9 h-9 object-contain"
                  />
                </motion.div>

                <div>
                  <h1
                    className={`text-[18px] leading-none font-extrabold tracking-tight transition-colors duration-300 ${
                      isFixed ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Jabalpur{" "}
                    <span className={isFixed ? "text-white" : "text-red-600"}>
                      BloodBank
                    </span>
                  </h1>

                  <p
                    className={`text-[9px] uppercase tracking-[1.8px] font-semibold mt-1 transition-colors duration-300 ${
                      isFixed ? "text-rose-100" : "text-gray-500"
                    }`}
                  >
                    Blood Bank & Donation
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden xl:flex items-center gap-0.5">
                {navLinks.map((link, index) => {
                  const active = isActive(link.href);

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.06,
                      }}
                    >
                      <Link
                        href={link.href}
                        className={`relative block px-3 py-2.5 text-[12px] font-semibold rounded-lg transition-all duration-300 ${
                          isFixed
                            ? active
                              ? "text-white bg-white/20"
                              : "text-white hover:text-white hover:bg-white/15"
                            : active
                              ? "text-red-600 bg-rose-50"
                              : "text-gray-600 hover:text-red-600 hover:bg-rose-50/70"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Desktop Donate CTA */}
              <div className="hidden lg:flex items-center gap-2.5">

                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/donate"
                    className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                      isFixed
                        ? "bg-white text-red-600 shadow-md hover:bg-rose-50"
                        : "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/20 hover:shadow-red-500/30"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        isFixed ? "bg-red-50" : "bg-white/15"
                      }`}
                    >
                      <Heart size={14} />
                    </div>

                    <div>
                      <p className="text-[12px] font-bold leading-none">
                        Donate Blood
                      </p>

                      <p
                        className={`text-[8px] mt-0.5 ${
                          isFixed ? "text-rose-500" : "text-rose-100"
                        }`}
                      >
                        Save Someone's Life
                      </p>
                    </div>

                    <ArrowUpRight
                      size={14}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </Link>
                </motion.div>

              </div>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenu(!mobileMenu)}
                className={`xl:hidden w-10 h-10 flex items-center justify-center rounded-lg transition ${
                  isFixed
                    ? "bg-white/15 text-white hover:bg-white/25"
                    : "bg-rose-50 text-red-600 hover:bg-rose-100"
                }`}
                aria-label="Toggle navigation"
                aria-expanded={mobileMenu}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={mobileMenu ? "close" : "menu"}
                    initial={{
                      opacity: 0,
                      rotate: -90,
                      scale: 0.7,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: 90,
                      scale: 0.7,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {mobileMenu ? <X size={22} /> : <Menu size={22} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence initial={false}>
            {mobileMenu && (
              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={`xl:hidden overflow-hidden border-t ${
                  isFixed
                    ? "bg-white border-rose-100"
                    : "bg-white border-rose-100/70"
                }`}
              >
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-4">

                  {/* Mobile Header */}
                  <div className="flex items-center justify-between mb-3 px-2">

                    <div>
                      <p className="text-[13px] font-bold text-gray-900">
                        Explore LifeDrop
                      </p>

                      <p className="text-[11px] text-gray-500 mt-0.5">
                        Every drop counts.
                      </p>
                    </div>

                    <ShieldCheck
                      className="text-red-500"
                      size={20}
                    />
                  </div>

                  {/* Mobile Links */}
                  <div className="space-y-0.5">
                    {navLinks.map((link) => {
                      const active = isActive(link.href);

                      return (
                        <motion.div
                          key={link.name}
                          variants={itemVariants}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setMobileMenu(false)}
                            className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg font-semibold text-[13px] transition-all ${
                              active
                                ? "bg-rose-50 text-red-600"
                                : "text-gray-700 hover:bg-rose-50 hover:text-red-600"
                            }`}
                          >
                            {link.name}
                            <ChevronRight size={15} />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Mobile Donate CTA */}
                  <motion.div
                    variants={itemVariants}
                    className="mt-3"
                  >
                    <Link
                      href="/donate"
                      onClick={() => setMobileMenu(false)}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-[13px] shadow-md shadow-red-500/20"
                    >
                      <Heart size={16} />
                      Become A Blood Donor
                      <ArrowUpRight size={15} />
                    </Link>
                  </motion.div>

                  {/* Mobile Admin Login */}
                  <motion.div
                    variants={itemVariants}
                    className="mt-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenu(false);
                        handleAdminLogin();
                      }}
                      disabled={isCheckingAuth}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-rose-200 text-red-600 font-bold text-[13px] hover:bg-rose-50 transition disabled:opacity-60"
                    >
                      <LogIn size={16} />
                      {isCheckingAuth
                        ? "Please wait..."
                        : "Admin Login"}
                    </button>
                  </motion.div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.nav>
      </div>
    </header>
  );
};

export default Navbar;



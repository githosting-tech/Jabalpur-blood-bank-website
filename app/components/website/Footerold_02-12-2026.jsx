
// import React from "react";
// import Link from "next/link";

// import {
//   Droplet,
//   Phone,
//   Mail,
//   MapPin,
//   ArrowUpRight,
//   Heart,
//   Clock,
//   ShieldCheck,
// } from "lucide-react";

// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaYoutube,
//   FaXTwitter,
// } from "react-icons/fa6";
// import  CurrentYear from './../common/CurrentYear'

// const Footer = () => {
//   const quickLinks = [
//     ["Home", "/"],
//     ["About Us", "/about"],
//     ["Blood Availability", "/availability"],
//     ["Our Team", "/team"],
//     ["Contact Us", "/contact"],
//   ];

//   const services = [
//     ["Become a Donor", "/register"],
//     ["Request Blood", "/blood-request"],
//     ["Donation Camps", "/camps"],
//     ["Blood Donation Process", "/donation-process"],
//     ["FAQs", "/faq"],
//   ];

//   const socials = [
//     { Icon: FaFacebookF, href: "#", name: "Facebook" },
//     { Icon: FaInstagram, href: "#", name: "Instagram" },
//     { Icon: FaXTwitter, href: "#", name: "X" },
//     { Icon: FaLinkedinIn, href: "#", name: "LinkedIn" },
//     { Icon: FaYoutube, href: "#", name: "YouTube" },
//   ];

//   return (
//     <footer className="bg-[#101827] text-white">

//       {/* Emergency Strip */}
//       <div className="border-b border-white/10">
//         <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">

//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center">
//               <Heart size={20} fill="white" />
//             </div>

//             <div>
//               <h3 className="text-sm font-bold">
//                 Someone needs blood. You can help!
//               </h3>
//               <p className="text-[11px] text-gray-400 mt-1">
//                 Your one donation can save multiple lives.
//               </p>
//             </div>
//           </div>

//           <Link
//             href="/register"
//             className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2.5 rounded-lg text-xs font-bold transition"
//           >
//             Become a Donor
//             <ArrowUpRight size={15} />
//           </Link>

//         </div>
//       </div>

//       {/* Main Footer */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">

//           {/* Brand */}
//           <div className="lg:col-span-4">

//             <Link href="/" className="inline-flex items-center gap-3 mb-5">
//               <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center">
//                 <Droplet size={25} className="text-white fill-white/20" />
//               </div>

//               <div>
//                 <h2 className="text-2xl font-extrabold tracking-tight">
//                   Jabalpur<span className="text-red-500"> BloodBank</span>
//                 </h2>
//                 <p className="text-[9px] tracking-[3px] text-gray-400 uppercase">
//                   Blood Bank & Donation
//                 </p>
//               </div>
//             </Link>

//             <p className="text-xs text-gray-400 leading-7 max-w-sm">
//               Every drop matters. LifeDrop connects voluntary blood donors
//               with patients in need, helping build a healthier and safer
//               community.
//             </p>

//             <div className="flex items-center gap-2 mt-5">
//               <ShieldCheck size={16} className="text-red-500" />
//               <span className="text-[11px] text-gray-300">
//                 Safe Blood. Healthy Life.
//               </span>
//             </div>

//             {/* Social Icons */}
//             <div className="flex items-center gap-2 mt-6">
//               {socials.map(({ Icon, href, name }) => (
//                 <a
//                   key={name}
//                   href={href}
//                   aria-label={name}
//                   className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all"
//                 >
//                   <Icon size={14} />
//                 </a>
//               ))}
//             </div>

//           </div>

//           {/* Quick Links */}
//           <div className="lg:col-span-2">

//             <h3 className="text-sm font-bold mb-5">
//               Quick Links
//               <span className="block w-7 h-0.5 bg-red-500 mt-2" />
//             </h3>

//             <ul className="space-y-3">
//               {quickLinks.map(([name, href]) => (
//                 <li key={href}>
//                   <Link
//                     href={href}
//                     className="text-xs text-gray-400 hover:text-white hover:pl-1 transition-all"
//                   >
//                     {name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//           </div>

//           {/* Services */}
//           <div className="lg:col-span-2">

//             <h3 className="text-sm font-bold mb-5">
//               Our Services
//               <span className="block w-7 h-0.5 bg-red-500 mt-2" />
//             </h3>

//             <ul className="space-y-3">
//               {services.map(([name, href]) => (
//                 <li key={href}>
//                   <Link
//                     href={href}
//                     className="text-xs text-gray-400 hover:text-white hover:pl-1 transition-all"
//                   >
//                     {name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//           </div>

//           {/* Contact */}
//           <div className="lg:col-span-4">

//             <h3 className="text-sm font-bold mb-5">
//               Get In Touch
//               <span className="block w-7 h-0.5 bg-red-500 mt-2" />
//             </h3>

//             <div className="space-y-4">

//               <a
//                 href="tel:+919876543210"
//                 className="flex items-center gap-3 group"
//               >
//                 <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-red-500">
//                   <Phone size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-500">
//                     Emergency Helpline
//                   </p>
//                   <p className="text-sm font-bold text-white group-hover:text-red-400">
//                     +91 98765 43210
//                   </p>
//                 </div>
//               </a>

//               <a
//                 href="mailto:info@lifedrop.com"
//                 className="flex items-center gap-3 group"
//               >
//                 <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-red-500">
//                   <Mail size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-500">
//                     Email Address
//                   </p>
//                   <p className="text-xs font-semibold text-gray-300 group-hover:text-white">
//                     info@lifedrop.com
//                   </p>
//                 </div>
//               </a>

//               <div className="flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-red-500">
//                   <MapPin size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-500">
//                     Location
//                   </p>
//                   <p className="text-xs font-semibold text-gray-300">
//                     Jabalpur, Madhya Pradesh, India
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-red-500">
//                   <Clock size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-500">
//                     Availability
//                   </p>
//                   <p className="text-xs font-semibold text-gray-300">
//                     24/7 Emergency Support
//                   </p>
//                 </div>
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* Copyright */}
//       <div className="border-t border-white/10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">

//           <p className="text-[10px] text-gray-500 text-center">
//              © <CurrentYear /> Tech Global. All Rights Reserved.
//           </p>

//           <div className="flex items-center gap-5 text-[10px] text-gray-500">
//             <Link href="/privacy" className="hover:text-white transition">
//               Privacy Policy
//             </Link>

//             <Link href="/terms" className="hover:text-white transition">
//               Terms & Conditions
//             </Link>
//           </div>

//           <p className="text-[10px] text-gray-500">
//             Made with <Heart size={11} className="inline text-red-500" fill="currentColor" /> for Humanity
//           </p>

//         </div>
//       </div>

//     </footer>
//   );
// };

// export default Footer;


// import React from "react";
// import Link from "next/link";

// import {
//   Droplet,
//   Phone,
//   Mail,
//   MapPin,
//   ArrowUpRight,
//   Heart,
//   Clock,
//   ShieldCheck,
//   ChevronRight,
// } from "lucide-react";

// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaYoutube,
//   FaXTwitter,
// } from "react-icons/fa6";

// import CurrentYear from "./../common/CurrentYear";

// const Footer = () => {
//   const quickLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Blood Availability", href: "/blood-availability" },
//     { name: "Our Team", href: "/team" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   const services = [
//     { name: "Become a Donor", href: "/donor-registration" },
//     { name: "Request Blood", href: "/blood-request" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Blood Donation Process", href: "/donation-process" },
//     { name: "FAQs", href: "/faq" },
//   ];

//   const socials = [
//     { Icon: FaFacebookF, href: "#", name: "Facebook" },
//     { Icon: FaInstagram, href: "#", name: "Instagram" },
//     { Icon: FaXTwitter, href: "#", name: "X" },
//     { Icon: FaLinkedinIn, href: "#", name: "LinkedIn" },
//     { Icon: FaYoutube, href: "#", name: "YouTube" },
//   ];

//   return (
//     <footer className="bg-white text-gray-800 border-t border-rose-100">

//       {/* Emergency Banner */}
//       <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-600">
//         <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-4">

//           <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

//             <div className="flex items-center gap-3">

//               <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
//                 <Heart size={20} className="text-white" fill="white" />
//               </div>

//               <div>
//                 <h3 className="text-sm font-bold text-white">
//                   Someone Needs Blood. You Can Help!
//                 </h3>

//                 <p className="text-[11px] text-rose-100 mt-1">
//                   Your one donation can save multiple lives.
//                 </p>
//               </div>

//             </div>

//             <Link
//               href="/donor-registration"
//               className="flex items-center gap-2 bg-white text-red-600 hover:bg-rose-50 px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all"
//             >
//               Become a Donor
//               <ArrowUpRight size={15} />
//             </Link>

//           </div>
//         </div>
//       </div>

//       {/* Main Footer */}
//       <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-12">

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">

//           {/* Brand Section */}
//           <div className="lg:col-span-4">

//             <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">

//               <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform">
//                 <Droplet size={25} className="text-white fill-white/20" />

//                 <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
//               </div>

//               <div>
//                 <h2 className="text-[23px] leading-none font-extrabold tracking-tight text-gray-900">
//                   Life<span className="text-red-600">Drop</span>
//                 </h2>

//                 <p className="text-[9px] uppercase tracking-[1.8px] text-gray-500 font-semibold mt-1.5">
//                   Blood Bank & Donation
//                 </p>
//               </div>

//             </Link>

//             <p className="text-xs text-gray-500 leading-7 max-w-sm">
//               Every drop matters. LifeDrop connects voluntary blood donors
//               with patients in need, helping build a healthier and safer
//               community. Together, we can save lives.
//             </p>

//             <div className="flex items-center gap-2 mt-5 bg-rose-50 border border-rose-100 rounded-lg px-3 py-2 w-fit">
//               <ShieldCheck size={16} className="text-red-600" />

//               <span className="text-[11px] font-semibold text-gray-700">
//                 Safe Blood. Healthy Life.
//               </span>
//             </div>

//             {/* Social Media */}
//             <div className="flex items-center gap-2 mt-6">

//               {socials.map(({ Icon, href, name }) => (
//                 <a
//                   key={name}
//                   href={href}
//                   aria-label={name}
//                   title={name}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-gray-600 hover:bg-gradient-to-br hover:from-red-600 hover:to-rose-600 hover:text-white hover:border-transparent hover:-translate-y-1 transition-all duration-300"
//                 >
//                   <Icon size={15} />
//                 </a>
//               ))}

//             </div>

//           </div>

//           {/* Quick Links */}
//           <div className="lg:col-span-2">

//             <h3 className="text-sm font-bold text-gray-900 mb-5">
//               Quick Links

//               <span className="block w-8 h-0.5 bg-gradient-to-r from-red-500 to-rose-500 mt-2 rounded-full" />
//             </h3>

//             <ul className="space-y-3">

//               {quickLinks.map((link) => (
//                 <li key={link.href}>

//                   <Link
//                     href={link.href}
//                     className="group flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-all"
//                   >
//                     <ChevronRight
//                       size={13}
//                       className="text-red-500 group-hover:translate-x-1 transition-transform"
//                     />

//                     {link.name}
//                   </Link>

//                 </li>
//               ))}

//             </ul>

//           </div>

//           {/* Services */}
//           <div className="lg:col-span-2">

//             <h3 className="text-sm font-bold text-gray-900 mb-5">
//               Our Services

//               <span className="block w-8 h-0.5 bg-gradient-to-r from-red-500 to-rose-500 mt-2 rounded-full" />
//             </h3>

//             <ul className="space-y-3">

//               {services.map((service) => (
//                 <li key={service.href}>

//                   <Link
//                     href={service.href}
//                     className="group flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-all"
//                   >
//                     <ChevronRight
//                       size={13}
//                       className="text-red-500 group-hover:translate-x-1 transition-transform"
//                     />

//                     {service.name}
//                   </Link>

//                 </li>
//               ))}

//             </ul>

//           </div>

//           {/* Contact Information */}
//           <div className="lg:col-span-4">

//             <h3 className="text-sm font-bold text-gray-900 mb-5">
//               Get In Touch

//               <span className="block w-8 h-0.5 bg-gradient-to-r from-red-500 to-rose-500 mt-2 rounded-full" />
//             </h3>

//             <div className="space-y-4">

//               {/* Phone */}
//               <a
//                 href="tel:+919876543210"
//                 className="flex items-center gap-3 group"
//               >

//                 <div className="w-9 h-9 shrink-0 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
//                   <Phone size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-400 mb-1">
//                     Emergency Helpline
//                   </p>

//                   <p className="text-xs font-bold text-gray-800 group-hover:text-red-600 transition">
//                     +91 98765 43210
//                   </p>
//                 </div>

//               </a>

//               {/* Email */}
//               <a
//                 href="mailto:info@lifedrop.com"
//                 className="flex items-center gap-3 group"
//               >

//                 <div className="w-9 h-9 shrink-0 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
//                   <Mail size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-400 mb-1">
//                     Email Address
//                   </p>

//                   <p className="text-xs font-bold text-gray-800 group-hover:text-red-600 transition">
//                     info@lifedrop.com
//                   </p>
//                 </div>

//               </a>

//               {/* Location */}
//               <div className="flex items-center gap-3">

//                 <div className="w-9 h-9 shrink-0 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-red-600">
//                   <MapPin size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-400 mb-1">
//                     Our Location
//                   </p>

//                   <p className="text-xs font-bold text-gray-800">
//                     Jabalpur, Madhya Pradesh, India
//                   </p>
//                 </div>

//               </div>

//               {/* Availability */}
//               <div className="flex items-center gap-3">

//                 <div className="w-9 h-9 shrink-0 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-red-600">
//                   <Clock size={16} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] text-gray-400 mb-1">
//                     Availability
//                   </p>

//                   <p className="text-xs font-bold text-gray-800">
//                     24/7 Emergency Support
//                   </p>
//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* Bottom Footer */}
//       <div className="bg-rose-50/80 border-t border-rose-100">

//         <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-5">

//           <div className="flex flex-col md:flex-row items-center justify-between gap-3">

//             <p className="text-[10px] text-gray-500 text-center">
//               © <CurrentYear /> Tech Global. All Rights Reserved.
//             </p>

//             <div className="flex items-center gap-5 text-[10px] text-gray-500">

//               <Link
//                 href="/privacy"
//                 className="hover:text-red-600 transition"
//               >
//                 Privacy Policy
//               </Link>

//               <Link
//                 href="/terms"
//                 className="hover:text-red-600 transition"
//               >
//                 Terms & Conditions
//               </Link>

//             </div>

//             <p className="text-[10px] text-gray-500 flex items-center gap-1">
//               Made with
//               <Heart
//                 size={12}
//                 className="text-red-500"
//                 fill="currentColor"
//               />
//               for Humanity
//             </p>

//           </div>

//         </div>

//       </div>

//     </footer>
//   );
// };

// export default Footer;





// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";

// import {
//   Droplet,
//   Phone,
//   Mail,
//   MapPin,
//   Heart,
//   Clock,
//   ShieldCheck,
//   ChevronRight,
//   ArrowUpRight,
// } from "lucide-react";

// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaYoutube,
//   FaXTwitter,
// } from "react-icons/fa6";

// import CurrentYear from "./../common/CurrentYear";

// const Footer = () => {
//   const reduceMotion = useReducedMotion();

//   const quickLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Blood Availability", href: "/blood-availability" },
//     { name: "Our Team", href: "/team" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   const services = [
//     { name: "Become a Donor", href: "/donor-registration" },
//     { name: "Request Blood", href: "/blood-request" },
//     { name: "Donation Camps", href: "/donation-camps" },
//     { name: "Donation Process", href: "/donation-process" },
//     { name: "FAQs", href: "/faq" },
//   ];

//   const socials = [
//     { Icon: FaFacebookF, href: "#", name: "Facebook" },
//     { Icon: FaInstagram, href: "#", name: "Instagram" },
//     { Icon: FaXTwitter, href: "#", name: "X" },
//     { Icon: FaLinkedinIn, href: "#", name: "LinkedIn" },
//     { Icon: FaYoutube, href: "#", name: "YouTube" },
//   ];

//   const animation = {
//     hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: reduceMotion ? 0 : 0.55,
//         ease: "easeOut",
//       },
//     },
//   };

//   const linkClass =
//     "group flex items-center gap-2 text-[13px] text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-red-600";

//   return (
//     <footer className="relative overflow-hidden border-t border-rose-100 bg-white text-gray-800">

//       {/* Animated Gradient Line */}
//       <motion.div
//         className="h-1 w-full bg-gradient-to-r from-red-600 via-rose-400 to-red-600"
//         style={{ backgroundSize: "200% 100%" }}
//         animate={
//           reduceMotion
//             ? {}
//             : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
//         }
//         transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
//       />

//       {/* Soft Background */}
//       <div className="pointer-events-none absolute -left-24 top-20 h-56 w-56 rounded-full bg-rose-100/50 blur-[80px]" />
//       <div className="pointer-events-none absolute -right-24 bottom-10 h-56 w-56 rounded-full bg-red-100/40 blur-[80px]" />

//       {/* Emergency Banner */}
//       <div className="relative mx-auto max-w-[1320px] px-4 pt-8 sm:px-6 lg:px-10">

//         <motion.div
//           variants={animation}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 px-5 py-5 text-white shadow-lg shadow-red-100 sm:px-7"
//         >
//           <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />

//           <div className="relative flex flex-col items-center justify-between gap-4 sm:flex-row">

//             <div className="flex items-center gap-3">
//               <motion.div
//                 animate={reduceMotion ? {} : { scale: [1, 1.07, 1] }}
//                 transition={{ duration: 2.5, repeat: Infinity }}
//                 className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15"
//               >
//                 <Heart size={24} fill="white" />
//               </motion.div>

//               <div>
//                 <h2 className="text-lg font-bold sm:text-xl">
//                   Someone Needs Blood. You Can Help!
//                 </h2>
//                 <p className="mt-1 text-xs text-rose-100 sm:text-sm">
//                   Your one donation can save multiple lives.
//                 </p>
//               </div>
//             </div>

//             <Link
//               href="/donor-registration"
//               className="group flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-red-600 transition-all duration-300 hover:-translate-y-1 hover:bg-rose-50 hover:shadow-lg"
//             >
//               Become a Donor
//               <ArrowUpRight
//                 size={17}
//                 className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </Link>

//           </div>
//         </motion.div>
//       </div>

//       {/* Main Footer */}
//       <div className="relative mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-10">

//         <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

//           {/* Brand */}
//           <motion.div
//             variants={animation}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="lg:col-span-4"
//           >
//             <Link href="/" className="inline-flex items-center gap-2.5">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-md shadow-red-100">
//                 <Droplet size={25} fill="white" />
//               </div>

//               <div>
//                 <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
//                   Life<span className="text-red-600">Drop</span>
//                 </h2>
//                 <p className="text-[9px] font-bold uppercase tracking-[2px] text-gray-400">
//                   Blood Bank & Donation
//                 </p>
//               </div>
//             </Link>

//             <p className="mt-4 max-w-sm text-[13px] leading-6 text-gray-600">
//               Every drop matters. LifeDrop connects voluntary blood donors
//               with patients in need. Together, we can save lives.
//             </p>

//             <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2">
//               <ShieldCheck size={17} className="text-red-600" />
//               <span className="text-xs font-semibold text-gray-700">
//                 Safe Blood. Healthy Life.
//               </span>
//             </div>

//             {/* Social Icons */}
//             <div className="mt-5 flex items-center gap-2">
//               {socials.map(({ Icon, href, name }) => (
//                 <motion.a
//                   key={name}
//                   href={href}
//                   aria-label={name}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={reduceMotion ? {} : { y: -4, scale: 1.06 }}
//                   whileTap={reduceMotion ? {} : { scale: 0.93 }}
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-rose-100 bg-rose-50 text-gray-600 transition-colors duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
//                 >
//                   <Icon size={15} />
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div
//             variants={animation}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="lg:col-span-2"
//           >
//             <h3 className="mb-5 text-base font-bold text-gray-900">
//               Quick Links
//               <motion.span
//                 initial={{ width: 25 }}
//                 whileInView={{ width: 45 }}
//                 viewport={{ once: true }}
//                 className="mt-2 block h-[3px] rounded-full bg-gradient-to-r from-red-600 to-rose-400"
//               />
//             </h3>

//             <ul className="space-y-3.5">
//               {quickLinks.map((link) => (
//                 <li key={link.href}>
//                   <Link href={link.href} className={linkClass}>
//                     <ChevronRight size={15} className="text-red-500" />
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Services */}
//           <motion.div
//             variants={animation}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="lg:col-span-2"
//           >
//             <h3 className="mb-5 text-base font-bold text-gray-900">
//               Our Services
//               <motion.span
//                 initial={{ width: 25 }}
//                 whileInView={{ width: 45 }}
//                 viewport={{ once: true }}
//                 className="mt-2 block h-[3px] rounded-full bg-gradient-to-r from-red-600 to-rose-400"
//               />
//             </h3>

//             <ul className="space-y-3.5">
//               {services.map((service) => (
//                 <li key={service.href}>
//                   <Link href={service.href} className={linkClass}>
//                     <ChevronRight size={15} className="text-red-500" />
//                     {service.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Contact */}
//           <motion.div
//             variants={animation}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="lg:col-span-4"
//           >
//             <h3 className="mb-5 text-base font-bold text-gray-900">
//               Get In Touch
//               <motion.span
//                 initial={{ width: 25 }}
//                 whileInView={{ width: 45 }}
//                 viewport={{ once: true }}
//                 className="mt-2 block h-[3px] rounded-full bg-gradient-to-r from-red-600 to-rose-400"
//               />
//             </h3>

//             <div className="space-y-3">

//               <a
//                 href="tel:+919876543210"
//                 className="group flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition-all duration-300 hover:border-rose-200 hover:bg-rose-50/70"
//               >
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
//                   <Phone size={18} />
//                 </div>
//                 <div>
//                   <p className="text-[11px] text-gray-400">Emergency Helpline</p>
//                   <p className="mt-0.5 text-sm font-bold text-gray-800 group-hover:text-red-600">
//                     +91 98765 43210
//                   </p>
//                 </div>
//               </a>

//               <a
//                 href="mailto:info@lifedrop.com"
//                 className="group flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition-all duration-300 hover:border-rose-200 hover:bg-rose-50/70"
//               >
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
//                   <Mail size={18} />
//                 </div>
//                 <div className="min-w-0">
//                   <p className="text-[11px] text-gray-400">Email Address</p>
//                   <p className="mt-0.5 break-all text-sm font-bold text-gray-800 group-hover:text-red-600">
//                     info@lifedrop.com
//                   </p>
//                 </div>
//               </a>

//               <div className="flex items-center gap-3 rounded-xl border border-gray-100 p-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600">
//                   <MapPin size={18} />
//                 </div>
//                 <div>
//                   <p className="text-[11px] text-gray-400">Our Location</p>
//                   <p className="mt-0.5 text-sm font-bold text-gray-800">
//                     Jabalpur, Madhya Pradesh
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50/60 p-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-red-600">
//                   <Clock size={18} />
//                 </div>
//                 <div>
//                   <p className="text-[11px] text-gray-400">Availability</p>
//                   <div className="mt-0.5 flex items-center gap-2">
//                     <span className="relative flex h-2 w-2">
//                       <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
//                       <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
//                     </span>
//                     <p className="text-sm font-bold text-gray-800">
//                       24/7 Emergency Support
//                     </p>
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </motion.div>

//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="relative border-t border-rose-100 bg-rose-50/80">
//         <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:px-6 md:flex-row lg:px-10">

//           <p className="text-xs text-gray-500 sm:text-sm">
//             © <CurrentYear /> LifeDrop Blood Bank. All Rights Reserved.
//           </p>

//           <div className="flex items-center gap-5 text-xs text-gray-500 sm:text-sm">
//             <Link href="/privacy" className="transition-colors hover:text-red-600">
//               Privacy Policy
//             </Link>
//             <Link href="/terms" className="transition-colors hover:text-red-600">
//               Terms & Conditions
//             </Link>
//           </div>

//           <p className="flex items-center gap-1.5 text-xs text-gray-500 sm:text-sm">
//             Made with
//             <Heart size={14} fill="currentColor" className="text-red-600" />
//             for Humanity
//           </p>

//         </div>
//       </div>

//     </footer>
//   );
// };

// export default Footer;


// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";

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

// import CurrentYear from "./../common/CurrentYear";

// const Footer = () => {
//   const reduceMotion = useReducedMotion();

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

//   const containerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.12,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: {
//       opacity: 0,
//       y: 25,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.65,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   const animationProps = reduceMotion
//     ? {}
//     : {
//         initial: "hidden",
//         whileInView: "visible",
//         viewport: { once: true, amount: 0.15 },
//         variants: containerVariants,
//       };

//   return (
//     <footer className="relative overflow-hidden bg-[#101827] text-white">

//       {/* Background Decoration */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   x: [0, 35, 0],
//                   y: [0, -25, 0],
//                   scale: [1, 1.15, 1],
//                 }
//           }
//           transition={{
//             duration: 12,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -top-40 -right-32 w-96 h-96 rounded-full bg-red-600/10 blur-[100px]"
//         />

//         <motion.div
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   x: [0, -30, 0],
//                   y: [0, 25, 0],
//                 }
//           }
//           transition={{
//             duration: 15,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-red-500/10 blur-[100px]"
//         />
//       </div>

//       {/* Emergency Strip */}
//       <div className="relative border-b border-white/10 bg-white/[0.02]">
//         <motion.div
//           {...animationProps}
//           className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
//         >
//           <motion.div
//             variants={itemVariants}
//             className="flex items-center gap-3"
//           >
//             <motion.div
//               animate={
//                 reduceMotion
//                   ? {}
//                   : { scale: [1, 1.1, 1] }
//               }
//               transition={{
//                 duration: 1.8,
//                 repeat: Infinity,
//               }}
//               className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/20"
//             >
//               <Heart size={20} fill="white" />
//             </motion.div>

//             <div>
//               <h3 className="text-sm font-bold">
//                 Someone needs blood. You can help!
//               </h3>
//               <p className="text-[11px] text-gray-400 mt-1">
//                 Your one donation can save multiple lives.
//               </p>
//             </div>
//           </motion.div>

//           <motion.div variants={itemVariants}>
//             <Link
//               href="/register"
//               className="group flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 shadow-lg shadow-red-600/20 hover:shadow-red-600/40"
//             >
//               Become a Donor
//               <ArrowUpRight
//                 size={15}
//                 className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </Link>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Main Footer */}
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

//         <motion.div
//           {...animationProps}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8"
//         >

//           {/* Brand */}
//           <motion.div
//             variants={itemVariants}
//             className="lg:col-span-4"
//           >
//             <Link
//               href="/"
//               className="inline-flex items-center gap-3 mb-5 group"
//             >
//               <motion.div
//                 whileHover={reduceMotion ? {} : { rotate: 12, scale: 1.08 }}
//                 transition={{ type: "spring", stiffness: 300 }}
//                 className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg shadow-red-600/20"
//               >
//                 <Droplet
//                   size={25}
//                   className="text-white fill-white/20"
//                 />
//               </motion.div>

//               <div>
//                 <h2 className="text-2xl font-extrabold tracking-tight">
//                   Jabalpur
//                   <span className="text-red-500"> BloodBank</span>
//                 </h2>
//                 <p className="text-[9px] tracking-[3px] text-gray-400 uppercase">
//                   Blood Bank & Donation
//                 </p>
//               </div>
//             </Link>

//             <p className="text-xs text-gray-400 leading-7 max-w-sm">
//               Every drop matters. Jabalpur BloodBank connects
//               voluntary blood donors with patients in need,
//               helping build a healthier and safer community.
//             </p>

//             <div className="flex items-center gap-2 mt-5">
//               <ShieldCheck size={16} className="text-red-500" />
//               <span className="text-[11px] text-gray-300">
//                 Safe Blood. Healthy Life.
//               </span>
//             </div>

//             {/* Social Icons */}
//             <div className="flex items-center gap-2 mt-6">
//               {socials.map(({ Icon, href, name }, index) => (
//                 <motion.a
//                   key={name}
//                   href={href}
//                   aria-label={name}
//                   initial={reduceMotion ? false : { opacity: 0, y: 12 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: index * 0.08, duration: 0.4 }}
//                   whileHover={
//                     reduceMotion
//                       ? {}
//                       : { y: -5, scale: 1.08 }
//                   }
//                   whileTap={reduceMotion ? {} : { scale: 0.92 }}
//                   className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors duration-300"
//                 >
//                   <Icon size={14} />
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div
//             variants={itemVariants}
//             className="lg:col-span-2"
//           >
//             <h3 className="text-sm font-bold mb-5">
//               Quick Links
//               <span className="block w-7 h-0.5 bg-red-500 mt-2 rounded-full" />
//             </h3>

//             <ul className="space-y-3">
//               {quickLinks.map(([name, href]) => (
//                 <li key={href}>
//                   <Link
//                     href={href}
//                     className="group flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors duration-300"
//                   >
//                     <span className="w-0 h-px bg-red-500 group-hover:w-3 transition-all duration-300" />
//                     {name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Services */}
//           <motion.div
//             variants={itemVariants}
//             className="lg:col-span-2"
//           >
//             <h3 className="text-sm font-bold mb-5">
//               Our Services
//               <span className="block w-7 h-0.5 bg-red-500 mt-2 rounded-full" />
//             </h3>

//             <ul className="space-y-3">
//               {services.map(([name, href]) => (
//                 <li key={href}>
//                   <Link
//                     href={href}
//                     className="group flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors duration-300"
//                   >
//                     <span className="w-0 h-px bg-red-500 group-hover:w-3 transition-all duration-300" />
//                     {name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Contact */}
//           <motion.div
//             variants={itemVariants}
//             className="lg:col-span-4"
//           >
//             <h3 className="text-sm font-bold mb-5">
//               Get In Touch
//               <span className="block w-7 h-0.5 bg-red-500 mt-2 rounded-full" />
//             </h3>

//             <div className="space-y-4">

//               {[
//                 {
//                   Icon: Phone,
//                   label: "Emergency Helpline",
//                   value: "+91 98765 43210",
//                   href: "tel:+919876543210",
//                 },
//                 {
//                   Icon: Mail,
//                   label: "Email Address",
//                   value: "info@lifedrop.com",
//                   href: "mailto:info@lifedrop.com",
//                 },
//               ].map(({ Icon, label, value, href }) => (
//                 <motion.a
//                   key={label}
//                   href={href}
//                   whileHover={reduceMotion ? {} : { x: 5 }}
//                   className="flex items-center gap-3 group"
//                 >
//                   <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
//                     <Icon size={16} />
//                   </div>

//                   <div>
//                     <p className="text-[10px] text-gray-500">
//                       {label}
//                     </p>
//                     <p className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">
//                       {value}
//                     </p>
//                   </div>
//                 </motion.a>
//               ))}

//               <motion.div
//                 whileHover={reduceMotion ? {} : { x: 5 }}
//                 className="flex items-center gap-3 group"
//               >
//                 <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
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
//               </motion.div>

//               <motion.div
//                 whileHover={reduceMotion ? {} : { x: 5 }}
//                 className="flex items-center gap-3 group"
//               >
//                 <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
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
//               </motion.div>

//             </div>
//           </motion.div>

//         </motion.div>
//       </div>

//       {/* Copyright */}
//       <div className="relative border-t border-white/10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">

//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             className="text-[10px] text-gray-500 text-center"
//           >
//             © <CurrentYear /> Tech Global. All Rights Reserved.
//           </motion.p>

//           <div className="flex items-center gap-5 text-[10px] text-gray-500">
//             <Link
//               href="/privacy"
//               className="hover:text-white transition-colors"
//             >
//               Privacy Policy
//             </Link>

//             <Link
//               href="/terms"
//               className="hover:text-white transition-colors"
//             >
//               Terms & Conditions
//             </Link>
//           </div>

//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             className="text-[10px] text-gray-500"
//           >
//             Made with{" "}
//             <motion.span
//               animate={reduceMotion ? {} : { scale: [1, 1.3, 1] }}
//               transition={{
//                 duration: 1.2,
//                 repeat: Infinity,
//               }}
//               className="inline-flex text-red-500"
//             >
//               <Heart size={11} fill="currentColor" />
//             </motion.span>{" "}
//             for Humanity
//           </motion.p>

//         </div>
//       </div>

//     </footer>
//   );
// };

// export default Footer;



"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  Droplet,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Heart,
  Clock,
  ShieldCheck,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

import CurrentYear from "./../common/CurrentYear";

const Footer = () => {
  const reduceMotion = useReducedMotion();

  const quickLinks = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Blood Availability", "/availability"],
    ["Our Team", "/team"],
    ["Contact Us", "/contact"],
  ];

  const services = [
    ["Become a Donor", "/register"],
    ["Request Blood", "/blood-request"],
    ["Donation Camps", "/camps"],
    ["Blood Donation Process", "/donation-process"],
    ["FAQs", "/faq"],
  ];

  const socials = [
    { Icon: FaFacebookF, href: "#", name: "Facebook" },
    { Icon: FaInstagram, href: "#", name: "Instagram" },
    { Icon: FaXTwitter, href: "#", name: "X" },
    { Icon: FaLinkedinIn, href: "#", name: "LinkedIn" },
    { Icon: FaYoutube, href: "#", name: "YouTube" },
  ];

  const contactDetails = [
    {
      Icon: Phone,
      label: "Emergency Helpline",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      Icon: Mail,
      label: "Email Address",
      value: "info@lifedrop.com",
      href: "mailto:info@lifedrop.com",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const animationProps = reduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.12 },
        variants: containerVariants,
      };

  return (
    <footer className="relative overflow-hidden bg-[#0B1F3A] text-white">

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 35, 0],
                  y: [0, -20, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-red-600/10 blur-[100px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -30, 0],
                  y: [0, 25, 0],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px]"
        />

      </div>

      {/* Emergency Strip */}
      <div className="relative border-b border-white/[0.08] bg-[#102D4D]/50">

        <motion.div
          {...animationProps}
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8"
        >

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3"
          >

            <motion.div
              animate={
                reduceMotion ? {} : { scale: [1, 1.1, 1] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-600/25"
            >
              <Heart size={20} fill="white" />
            </motion.div>

            <div>
              <h3 className="text-sm font-bold text-white">
                Someone needs blood. You can help!
              </h3>

              <p className="mt-1 text-[11px] text-slate-400">
                Your one donation can save multiple lives.
              </p>
            </div>

          </motion.div>

          <motion.div variants={itemVariants}>
            <Link
              href="/register"
              className="group flex items-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-red-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-600/20 transition-all duration-300 hover:from-red-700 hover:to-red-600 hover:shadow-red-600/40"
            >
              Become a Donor

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

        </motion.div>
      </div>

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <motion.div
          {...animationProps}
          className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8"
        >

          {/* Brand */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-4"
          >

            <Link
              href="/"
              className="group mb-5 inline-flex items-center gap-3"
            >

              <motion.div
                whileHover={
                  reduceMotion ? {} : { rotate: 12, scale: 1.08 }
                }
                transition={{ type: "spring", stiffness: 300 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-600/20"
              >
                <Droplet
                  size={25}
                  className="fill-white/20 text-white"
                />
              </motion.div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Jabalpur
                  <span className="text-red-500"> BloodBank</span>
                </h2>

                <p className="text-[9px] uppercase tracking-[3px] text-slate-400">
                  Blood Bank & Donation
                </p>
              </div>

            </Link>

            <p className="max-w-sm text-xs leading-7 text-slate-400">
              Every drop matters. Jabalpur BloodBank connects
              voluntary blood donors with patients in need,
              helping build a healthier and safer community.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <ShieldCheck size={16} className="text-red-500" />

              <span className="text-[11px] text-slate-300">
                Safe Blood. Healthy Life.
              </span>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2">

              {socials.map(({ Icon, href, name }, index) => (
                <motion.a
                  key={name}
                  href={href}
                  aria-label={name}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={
                    reduceMotion ? {} : { y: -5, scale: 1.08 }
                  }
                  whileTap={{ scale: 0.92 }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-400 transition-all duration-300 hover:border-red-500 hover:bg-red-600 hover:text-white"
                >
                  <Icon size={14} />
                </motion.a>
              ))}

            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2"
          >

            <h3 className="mb-5 text-sm font-bold text-white">
              Quick Links
              <span className="mt-2 block h-0.5 w-8 rounded-full bg-red-500" />
            </h3>

            <ul className="space-y-3">
              {quickLinks.map(([name, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-2 text-xs text-slate-400 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-3" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

          </motion.div>

          {/* Services */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2"
          >

            <h3 className="mb-5 text-sm font-bold text-white">
              Our Services
              <span className="mt-2 block h-0.5 w-8 rounded-full bg-red-500" />
            </h3>

            <ul className="space-y-3">
              {services.map(([name, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-2 text-xs text-slate-400 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-3" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

          </motion.div>

          {/* Contact */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-4"
          >

            <h3 className="mb-5 text-sm font-bold text-white">
              Get In Touch
              <span className="mt-2 block h-0.5 w-8 rounded-full bg-red-500" />
            </h3>

            <div className="space-y-4">

              {contactDetails.map(({ Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={reduceMotion ? {} : { x: 5 }}
                  className="group flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.05] text-red-500 transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-600 group-hover:text-white">
                    <Icon size={16} />
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-500">
                      {label}
                    </p>

                    <p className="text-xs font-semibold text-slate-300 transition-colors group-hover:text-white">
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}

              {/* Location */}
              <motion.div
                whileHover={reduceMotion ? {} : { x: 5 }}
                className="group flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.05] text-red-500 transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-600 group-hover:text-white">
                  <MapPin size={16} />
                </div>

                <div>
                  <p className="text-[10px] text-slate-500">
                    Location
                  </p>

                  <p className="text-xs font-semibold text-slate-300">
                    Jabalpur, Madhya Pradesh, India
                  </p>
                </div>
              </motion.div>

              {/* Availability */}
              <motion.div
                whileHover={reduceMotion ? {} : { x: 5 }}
                className="group flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.05] text-red-500 transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-600 group-hover:text-white">
                  <Clock size={16} />
                </div>

                <div>
                  <p className="text-[10px] text-slate-500">
                    Availability
                  </p>

                  <p className="text-xs font-semibold text-slate-300">
                    24/7 Emergency Support
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* Integrated Bottom Wave */}
      <div className="relative">

        {/* Wave Design */}
        <svg
          className="absolute bottom-0 left-0 h-[105px] w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >

          <path
            d="M0 40 C100 80 160 5 260 28 C350 48 400 0 490 20 C590 45 640 72 740 40 C840 8 910 12 1000 38 C1100 68 1160 0 1250 22 C1340 45 1390 10 1440 28 L1440 120 L0 120 Z"
            fill="#7F1D1D"
            opacity="0.55"
          />

          <path
            d="M0 58 C100 90 170 25 270 42 C370 60 410 12 500 32 C600 52 660 80 760 50 C860 20 920 22 1010 48 C1110 78 1170 15 1260 36 C1350 58 1400 24 1440 42 L1440 120 L0 120 Z"
            fill="#DC2626"
            opacity="0.65"
          />

          <path
            d="M0 75 C110 100 180 48 280 58 C380 70 430 28 520 45 C620 65 680 88 780 65 C880 40 950 40 1040 62 C1140 88 1200 38 1290 52 C1370 65 1410 42 1440 54 L1440 120 L0 120 Z"
            fill="#DC2626"
          />

        </svg>

        {/* Bottom Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-5 pt-[65px] sm:px-6 lg:px-8">

          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">

            {/* Copyright */}
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center text-[10px] tracking-wide text-slate-400"
            >
              © <CurrentYear /> Tech Global. All Rights Reserved.
            </motion.p>

            {/* Policies */}
            <div className="flex items-center gap-4 text-[10px] text-slate-400">

              <Link
                href="/privacy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="transition-colors hover:text-white"
              >
                Terms & Conditions
              </Link>

            </div>

            {/* Made with Love */}
            <p className="flex items-center gap-1 text-[10px] text-slate-400">
              Made with
              <Heart
                size={11}
                className="fill-red-500 text-red-500"
              />
              for Humanity
            </p>

          </div>
        </div>

      </div>


{/* Animated Blood Drops */}
<div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

  {[
    { left: "8%", top: "18%", size: 24, duration: 5, delay: 0 },
    { left: "22%", top: "65%", size: 17, duration: 7, delay: 1 },
    { left: "42%", top: "25%", size: 30, duration: 6, delay: 2 },
    { left: "60%", top: "70%", size: 20, duration: 8, delay: 0.5 },
    { left: "76%", top: "20%", size: 26, duration: 6, delay: 1.5 },
    { left: "91%", top: "60%", size: 18, duration: 7, delay: 2.5 },
  ].map((drop, index) => (
    <motion.div
      key={index}
      className="absolute text-red-500/20"
      style={{
        left: drop.left,
        top: drop.top,
      }}
      animate={
        reduceMotion
          ? {}
          : {
              y: [0, -25, 10, 0],
              x: [0, 8, -5, 0],
              opacity: [0.15, 0.5, 0.25, 0.15],
              scale: [1, 1.2, 0.9, 1],
              rotate: [0, 12, -8, 0],
            }
      }
      transition={{
        duration: drop.duration,
        delay: drop.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Droplet
        size={drop.size}
        fill="currentColor"
        strokeWidth={1}
      />
    </motion.div>
  ))}

</div>


    </footer>
  );
};

export default Footer;

// "use client";

// import React from "react";
// import {
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaClock,
//   FaPaperPlane,
//   FaHeart,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaArrowRight,
//   FaHeadset,
//   FaCheckCircle,
// } from "react-icons/fa";

// const Contactpage = () => {
//   const contactItems = [
//     {
//       icon: FaPhoneAlt,
//       title: "Call Us Anytime",
//       value: "+91 98765 43210",
//       sub: "Our support team is available",
//       link: "tel:+919876543210",
//     },
//     {
//       icon: FaEnvelope,
//       title: "Email Address",
//       value: "info@bloodbank.com",
//       sub: "Send us your queries",
//       link: "mailto:info@bloodbank.com",
//     },
//     {
//       icon: FaMapMarkerAlt,
//       title: "Visit Our Center",
//       value: "Jabalpur, Madhya Pradesh",
//       sub: "India",
//       link: "https://maps.google.com/?q=Jabalpur",
//     },
//   ];

//   return (
//     <main className="overflow-hidden bg-white text-slate-800">

//       {/* HERO SECTION */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600">

//         <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-red-400/20 blur-3xl" />
//         <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-rose-300/20 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">

//           <div className="max-w-2xl">

//             <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white">
//               <FaHeart className="text-red-200" />
//               WE ARE HERE TO HELP
//             </span>

//             <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
//               Let's Connect &
//               <span className="block text-red-200">
//                 Save More Lives.
//               </span>
//             </h1>

//             <p className="mt-5 max-w-xl text-sm leading-7 text-red-100 md:text-base">
//               Have a question, need blood assistance or want to become
//               a donor? Connect with our team. Every conversation can
//               make a difference.
//             </p>

//             <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-white">
//               <div className="flex items-center gap-2">
//                 <FaCheckCircle className="text-red-200" />
//                 Quick Support
//               </div>
//               <div className="flex items-center gap-2">
//                 <FaCheckCircle className="text-red-200" />
//                 Donor Assistance
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* CONTACT CARDS */}
//       <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 md:px-8">

//         <div className="grid gap-4 md:grid-cols-3">

//           {contactItems.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <a
//                 href={item.link}
//                 target={index === 2 ? "_blank" : undefined}
//                 rel={index === 2 ? "noreferrer" : undefined}
//                 key={index}
//                 className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-2 hover:border-red-200 hover:shadow-xl"
//               >

//                 <div className="flex items-center justify-between">

//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
//                     <Icon size={21} />
//                   </div>

//                   <FaArrowRight className="text-sm text-slate-300 transition group-hover:translate-x-1 group-hover:text-red-600" />

//                 </div>

//                 <h3 className="mt-5 text-base font-bold text-slate-800">
//                   {item.title}
//                 </h3>

//                 <p className="mt-2 text-sm font-semibold text-red-600">
//                   {item.value}
//                 </p>

//                 <p className="mt-1 text-xs text-slate-400">
//                   {item.sub}
//                 </p>

//               </a>
//             );
//           })}

//         </div>
//       </section>

//       {/* MAIN CONTACT SECTION */}
//       <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">

//         <div className="grid items-start gap-12 lg:grid-cols-12">

//           {/* LEFT CONTENT */}
//           <div className="lg:col-span-5">

//             <span className="inline-block rounded-full bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600">
//               Get In Touch
//             </span>

//             <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
//               We're Always
//               <span className="text-red-600"> Ready To Help.</span>
//             </h2>

//             <p className="mt-5 text-sm leading-7 text-slate-500">
//               Our dedicated team is here to answer your questions and
//               assist you with blood donation, donor registration and
//               blood availability.
//             </p>

//             {/* EMERGENCY CARD */}
//             <div className="relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-red-700 to-rose-600 p-7 text-white shadow-xl shadow-red-200">

//               <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />

//               <div className="relative">

//                 <div className="flex items-center gap-3">

//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
//                     <FaHeadset size={23} />
//                   </div>

//                   <div>
//                     <p className="text-xs font-medium text-red-100">
//                       Emergency Assistance
//                     </p>
//                     <h3 className="text-lg font-bold">
//                       Need Blood Urgently?
//                     </h3>
//                   </div>

//                 </div>

//                 <p className="mt-5 text-sm leading-6 text-red-100">
//                   Contact our blood bank team for blood availability
//                   and emergency support.
//                 </p>

//                 <a
//                   href="tel:+919876543210"
//                   className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
//                 >
//                   <FaPhoneAlt size={14} />
//                   +91 98765 43210
//                   <FaArrowRight size={13} />
//                 </a>

//               </div>
//             </div>

//             {/* SOCIAL */}
//             <div className="mt-8 flex items-center gap-4">

//               <span className="text-sm font-semibold text-slate-700">
//                 Follow Us
//               </span>

//               {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
//                 <a
//                   href="#"
//                   key={i}
//                   aria-label={["Facebook", "Instagram", "LinkedIn"][i]}
//                   className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
//                 >
//                   <Icon size={16} />
//                 </a>
//               ))}

//             </div>

//           </div>

//           {/* RIGHT FORM */}
//           <div className="lg:col-span-7">

//             <div className="rounded-3xl border border-red-100 bg-white p-6 shadow-xl shadow-red-100/40 md:p-9">

//               <div className="mb-8 flex items-start justify-between gap-3">

//                 <div>
//                   <span className="text-xs font-bold uppercase tracking-widest text-red-600">
//                     Contact Form
//                   </span>

//                   <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
//                     Send Us a Message
//                   </h3>

//                   <p className="mt-2 text-xs leading-6 text-slate-500">
//                     Fill in your details and we'll get back to you.
//                   </p>
//                 </div>

//                 <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 sm:flex">
//                   <FaEnvelope size={25} />
//                 </div>

//               </div>

//               <form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   alert("Connect this form with your backend API.");
//                 }}
//                 className="space-y-5"
//               >

//                 {/* NAME + PHONE */}
//                 <div className="grid gap-5 sm:grid-cols-2">

//                   <div>
//                     <label className="mb-2 block text-xs font-bold text-slate-700">
//                       Full Name <span className="text-red-600">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       required
//                       placeholder="Your full name"
//                       className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-bold text-slate-700">
//                       Phone Number <span className="text-red-600">*</span>
//                     </label>

//                     <input
//                       type="tel"
//                       required
//                       placeholder="+91 XXXXX XXXXX"
//                       className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                     />
//                   </div>

//                 </div>

//                 {/* EMAIL */}
//                 <div>
//                   <label className="mb-2 block text-xs font-bold text-slate-700">
//                     Email Address <span className="text-red-600">*</span>
//                   </label>

//                   <input
//                     type="email"
//                     required
//                     placeholder="example@gmail.com"
//                     className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />
//                 </div>

//                 {/* SUBJECT */}
//                 <div>
//                   <label className="mb-2 block text-xs font-bold text-slate-700">
//                     How Can We Help You?
//                   </label>

//                   <select
//                     required
//                     defaultValue=""
//                     className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm text-slate-600 outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   >
//                     <option value="" disabled>Select your enquiry</option>
//                     <option>Blood Donation</option>
//                     <option>Blood Requirement</option>
//                     <option>Donor Registration</option>
//                     <option>Hospital Partnership</option>
//                     <option>General Enquiry</option>
//                   </select>
//                 </div>

//                 {/* MESSAGE */}
//                 <div>
//                   <label className="mb-2 block text-xs font-bold text-slate-700">
//                     Your Message
//                   </label>

//                   <textarea
//                     rows="4"
//                     required
//                     placeholder="Write your message here..."
//                     className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />
//                 </div>

//                 {/* SUBMIT */}
//                 <button
//                   type="submit"
//                   className="group flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-red-300"
//                 >
//                   Send Message
//                   <FaPaperPlane className="transition group-hover:translate-x-1" />
//                 </button>

//                 <p className="text-center text-xs text-slate-400">
//                   <FaHeart className="mr-1 inline text-red-500" />
//                   We care about every life and every message.
//                 </p>

//               </form>
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* MAP SECTION */}
//       <section className="bg-red-50/50 py-16">

//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           <div className="mb-8 text-center">
//             <span className="text-xs font-bold uppercase tracking-widest text-red-600">
//               Our Location
//             </span>

//             <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
//               Find Our Blood Bank
//             </h2>

//             <p className="mt-2 text-sm text-slate-500">
//               Visit us for blood donation and assistance.
//             </p>
//           </div>

//           <div className="overflow-hidden rounded-3xl border-4 border-white shadow-xl">
//             <iframe
//               title="Blood Bank Location"
//               src="https://maps.google.com/maps?q=Jabalpur%20Madhya%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
//               width="100%"
//               height="350"
//               loading="lazy"
//               className="block border-0"
//             />
//           </div>

//         </div>
//       </section>

//     </main>
//   );
// };

// export default Contactpage;




// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import HeroSection from "../../components/website/common/HeroSection";

// import {
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaPaperPlane,
//   FaHeart,
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaArrowRight,
//   FaHeadset,
// } from "react-icons/fa";

// const Contactpage = () => {
//   const contactItems = [
//     {
//       icon: FaPhoneAlt,
//       title: "Call Us Anytime",
//       value: "+91 98765 43210",
//       sub: "Our support team is available",
//       link: "tel:+919876543210",
//     },
//     {
//       icon: FaEnvelope,
//       title: "Email Address",
//       value: "info@bloodbank.com",
//       sub: "Send us your queries",
//       link: "mailto:info@bloodbank.com",
//     },
//     {
//       icon: FaMapMarkerAlt,
//       title: "Visit Our Center",
//       value: "Jabalpur, Madhya Pradesh",
//       sub: "India",
//       link: "https://maps.google.com/?q=Jabalpur",
//     },
//   ];

//   const cardVariants = {
//     hidden: { opacity: 0, y: 18 },
//     visible: (index) => ({
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.5,
//         delay: index * 0.1,
//         ease: "easeOut",
//       },
//     }),
//   };

//   return (
//     <main className="overflow-hidden bg-white text-slate-800">

//       {/* HERO SECTION */}
//       <HeroSection
//         breadcrumb="Contact Us"
//         title="Let's Connect &"
//         highlight="Save More Lives."
//         description="Have a question, need blood assistance or want to become a donor? Connect with our team. Every conversation can make a difference."
//       />

//       {/* COMPACT CONTACT CARDS */}
//       <section className="relative z-10 mx-auto -mt-5 max-w-6xl px-5 md:px-8">
//         <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

//           {contactItems.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <motion.a
//                 href={item.link}
//                 target={index === 2 ? "_blank" : undefined}
//                 rel={index === 2 ? "noreferrer" : undefined}
//                 key={item.title}
//                 custom={index}
//                 variants={cardVariants}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.2 }}
//                 whileHover={{ y: -3 }}
//                 className="group relative isolate overflow-hidden rounded-xl border border-rose-100 bg-gradient-to-br from-white via-rose-50 to-red-100/70 p-4 shadow-sm transition-shadow duration-300 hover:shadow-md hover:shadow-rose-100"
//               >
//                 {/* WATERMARK ICON */}
//                 <Icon className="pointer-events-none absolute -right-2 -bottom-3 -z-10 rotate-[-15deg] text-[76px] text-red-600/[0.07] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-0" />

//                 <div className="flex items-center gap-3">

//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-sm shadow-red-200 transition-transform duration-300 group-hover:scale-105">
//                     <Icon size={15} />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="text-xs font-bold text-slate-800">
//                       {item.title}
//                     </h3>

//                     <p className="mt-1 truncate text-[13px] font-bold text-red-700">
//                       {item.value}
//                     </p>

//                     <p className="mt-0.5 text-[10px] text-slate-500">
//                       {item.sub}
//                     </p>
//                   </div>

//                   <FaArrowRight className="shrink-0 text-xs text-red-400 transition-transform duration-300 group-hover:translate-x-1" />

//                 </div>
//               </motion.a>
//             );
//           })}

//         </div>
//       </section>

//       {/* MAIN CONTACT SECTION */}
//       <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
//         <div className="grid items-start gap-9 lg:grid-cols-12">

//           {/* LEFT CONTENT */}
//           <motion.div
//             className="lg:col-span-5"
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.55 }}
//           >
//             <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-red-600">
//               <FaHeart />
//               Get In Touch
//             </span>

//             <h2 className="mt-4 text-2xl font-extrabold leading-tight text-slate-900 md:text-3xl">
//               We're Always
//               <span className="block bg-gradient-to-r from-red-700 to-rose-500 bg-clip-text text-transparent">
//                 Ready To Help.
//               </span>
//             </h2>

//             <p className="mt-4 max-w-md text-sm leading-7 text-slate-500">
//               Our dedicated team is here to answer your questions and assist
//               you with blood donation, donor registration and blood availability.
//             </p>

//             {/* EMERGENCY CARD */}
//             <div className="relative mt-7 overflow-hidden rounded-xl bg-gradient-to-br from-red-700 via-red-600 to-rose-500 p-5 text-white shadow-lg shadow-red-100">

//               <FaHeadset className="absolute -right-3 -bottom-5 text-[105px] text-white/[0.09]" />

//               <div className="relative">
//                 <div className="flex items-center gap-3">

//                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15">
//                     <FaHeadset size={19} />
//                   </div>

//                   <div>
//                     <p className="text-[11px] font-medium text-red-100">
//                       Emergency Assistance
//                     </p>

//                     <h3 className="text-base font-bold">
//                       Need Blood Urgently?
//                     </h3>
//                   </div>

//                 </div>

//                 <p className="mt-4 text-xs leading-6 text-red-50">
//                   Contact our blood bank team for blood availability and
//                   emergency support.
//                 </p>

//                 <a
//                   href="tel:+919876543210"
//                   className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
//                 >
//                   <FaPhoneAlt size={12} />
//                   +91 98765 43210
//                   <FaArrowRight size={11} />
//                 </a>
//               </div>
//             </div>

//             {/* SOCIAL LINKS */}
//             <div className="mt-7 flex items-center gap-3">

//               <span className="mr-1 text-xs font-bold text-slate-700">
//                 Follow Us
//               </span>

//               {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
//                 <a
//                   href="#"
//                   key={i}
//                   aria-label={["Facebook", "Instagram", "LinkedIn"][i]}
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition duration-300 hover:-translate-y-1 hover:border-red-600 hover:bg-red-600 hover:text-white"
//                 >
//                   <Icon size={14} />
//                 </a>
//               ))}

//             </div>
//           </motion.div>

//           {/* RIGHT CONTACT FORM */}
//           <motion.div
//             className="lg:col-span-7"
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.55 }}
//           >
//             <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-lg shadow-rose-100/30 md:p-7">

//               {/* FORM HEADER */}
//               <div className="mb-6 flex items-start justify-between gap-3">

//                 <div>
//                   <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
//                     Contact Form
//                   </span>

//                   <h3 className="mt-1.5 text-xl font-extrabold text-slate-900">
//                     Send Us a Message
//                   </h3>

//                   <p className="mt-1.5 text-xs text-slate-500">
//                     Fill in your details and we'll get back to you.
//                   </p>
//                 </div>

//                 <div className="hidden h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 sm:flex">
//                   <FaEnvelope size={19} />
//                 </div>

//               </div>

//               <form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   alert("Connect this form with your backend API.");
//                 }}
//                 className="space-y-4"
//               >

//                 {/* NAME + PHONE */}
//                 <div className="grid gap-4 sm:grid-cols-2">

//                   <div>
//                     <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                       Full Name <span className="text-red-600">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       required
//                       placeholder="Your full name"
//                       className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                       Phone Number <span className="text-red-600">*</span>
//                     </label>

//                     <input
//                       type="tel"
//                       required
//                       placeholder="+91 XXXXX XXXXX"
//                       className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                     />
//                   </div>

//                 </div>

//                 {/* EMAIL */}
//                 <div>
//                   <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                     Email Address <span className="text-red-600">*</span>
//                   </label>

//                   <input
//                     type="email"
//                     required
//                     placeholder="example@gmail.com"
//                     className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />
//                 </div>

//                 {/* SUBJECT */}
//                 <div>
//                   <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                     How Can We Help You?
//                   </label>

//                   <select
//                     required
//                     defaultValue=""
//                     className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm text-slate-600 outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   >
//                     <option value="" disabled>
//                       Select your enquiry
//                     </option>
//                     <option>Blood Donation</option>
//                     <option>Blood Requirement</option>
//                     <option>Donor Registration</option>
//                     <option>Hospital Partnership</option>
//                     <option>General Enquiry</option>
//                   </select>
//                 </div>

//                 {/* MESSAGE */}
//                 <div>
//                   <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                     Your Message
//                   </label>

//                   <textarea
//                     rows="4"
//                     required
//                     placeholder="Write your message here..."
//                     className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-50"
//                   />
//                 </div>

//                 {/* SUBMIT */}
//                 <button
//                   type="submit"
//                   className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-red-700 to-rose-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-red-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
//                 >
//                   Send Message
//                   <FaPaperPlane className="transition group-hover:translate-x-1" />
//                 </button>

//                 <p className="text-center text-[11px] text-slate-400">
//                   <FaHeart className="mr-1 inline text-red-500" />
//                   We care about every life and every message.
//                 </p>

//               </form>
//             </div>
//           </motion.div>

//         </div>
//       </section>

//       {/* MAP SECTION */}
//       {/* <section className="bg-gradient-to-br from-rose-50/70 to-red-50/40 py-12">

//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           <motion.div
//             className="mb-7 text-center"
//             initial={{ opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//           >
//             <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
//               Our Location
//             </span>

//             <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
//               Find Our Blood Bank
//             </h2>

//             <p className="mt-2 text-xs text-slate-500">
//               Visit us for blood donation and assistance.
//             </p>
//           </motion.div>

//           <motion.div
//             className="overflow-hidden rounded-2xl border-4 border-white shadow-lg"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//           >
//             <iframe
//               title="Blood Bank Location"
//               src="https://maps.google.com/maps?q=Jabalpur%20Madhya%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
//               width="100%"
//               height="320"
//               loading="lazy"
//               className="block border-0"
//             />
//           </motion.div>

//         </div>
//       </section> */}


// {/* JABALPUR BLOOD BANK LOCATION */}
// <section className="bg-gradient-to-br from-rose-50/70 to-red-50/40 py-12">
//   <div className="mx-auto max-w-7xl px-5 md:px-8">

//     <motion.div
//       className="mb-7 text-center"
//       initial={{ opacity: 0, y: 15 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5 }}
//     >
//       <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
//         Our Location
//       </span>

//       <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
//         Visit Jabalpur Blood Bank
//       </h2>

//       <p className="mt-2 text-xs text-slate-500">
//         Find us in Wright Town, Jabalpur, Madhya Pradesh.
//       </p>
//     </motion.div>

//     <motion.div
//       className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg"
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.6 }}
//     >
//       <iframe
//         title="Jabalpur Blood Bank Location"
//         src="https://maps.google.com/maps?q=Jabalpur%20Blood%20Bank%2C%20Wright%20Town%2C%20Jabalpur%2C%20Madhya%20Pradesh&t=&z=17&ie=UTF8&iwloc=&output=embed"
//         width="100%"
//         height="350"
//         loading="lazy"
//         referrerPolicy="no-referrer-when-downgrade"
//         className="block border-0"
//       />
//     </motion.div>

//     {/* ADDRESS DETAILS */}
//     <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-rose-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">

//       <div className="flex items-start gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-rose-500 text-white">
//           <FaMapMarkerAlt />
//         </div>

//         <div>
//           <h3 className="text-sm font-bold text-slate-800">
//             Jabalpur Blood Bank
//           </h3>

//           <p className="mt-1 text-xs leading-5 text-slate-500">
//             1495/1, First Floor, Opposite Dena Bank,
//             Wright Town, Jabalpur, Madhya Pradesh 482002
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-wrap gap-2">
//         <a
//           href="tel:+919575300394"
//           className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-rose-500 px-4 py-2.5 text-xs font-bold text-white transition hover:shadow-md"
//         >
//           <FaPhoneAlt />
//           Call Now
//         </a>

//         <a
//           href="https://www.google.com/maps/search/?api=1&query=Jabalpur+Blood+Bank+Wright+Town+Jabalpur"
//           target="_blank"
//           rel="noreferrer"
//           className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-rose-100"
//         >
//           <FaMapMarkerAlt />
//           Get Directions
//         </a>
//       </div>

//     </div>

//   </div>
// </section>


//     </main>
//   );
// };

// export default Contactpage;




"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import HeroSection from "../../components/website/common/HeroSection";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaHeart,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaArrowRight,
  FaHeadset,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

const Contactpage = () => {
  const contactItems = [
    {
      icon: FaPhoneAlt,
      title: "Call Our Team",
      value: "+91 98765 43210",
      sub: "We're ready to assist you",
      link: "tel:+919876543210",
      color: "from-red-600 to-rose-500",
    },
    {
      icon: FaEnvelope,
      title: "Email Support",
      value: "info@bloodbank.com",
      sub: "We'd love to hear from you",
      link: "mailto:info@bloodbank.com",
      color: "from-rose-600 to-pink-500",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Visit Our Center",
      value: "Jabalpur, Madhya Pradesh",
      sub: "Find us in Wright Town",
      link: "https://maps.google.com/?q=Jabalpur+Blood+Bank",
      color: "from-red-700 to-orange-500",
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 25 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: i * 0.12 },
    }),
  };

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <HeroSection
        breadcrumb="Contact Us"
        title="Let's Connect &"
        highlight="Save More Lives."
        description="Have a question, need blood assistance or want to become a donor? Connect with our team. Every conversation can make a difference."
        image="/images/contact-image03.png"
      />

      {/* CONTACT CARDS */}
      <section className="relative z-20 mx-auto -mt-8 max-w-7xl px-5 md:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {contactItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.link}
                target={index === 2 ? "_blank" : undefined}
                rel={index === 2 ? "noreferrer" : undefined}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="group relative isolate overflow-hidden rounded-2xl border border-rose-100 bg-white/90 p-5 shadow-[0_8px_30px_rgba(190,18,60,0.07)] backdrop-blur-xl transition-all hover:border-red-200 hover:shadow-[0_15px_35px_rgba(190,18,60,0.13)]"
              >
                <Icon className="absolute -right-3 -bottom-5 -z-10 rotate-[-15deg] text-[105px] text-red-600/[0.055] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110" />

                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg shadow-red-200/60`}>
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-extrabold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 truncate text-sm font-bold text-red-600">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {item.sub}
                    </p>
                  </div>

                  <FaArrowRight className="text-sm text-red-400 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.a>
            );
          })}

        </div>
      </section>

      {/* MAIN CONTACT AREA */}
      <section className="relative overflow-hidden px-5 py-16 md:px-8 lg:py-20">

        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-rose-100/70 blur-[100px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-red-100/60 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12">

          {/* LEFT CONTENT */}
          <motion.div
            className="lg:col-span-5"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-rose-50 px-4 py-2 text-[11px] font-extrabold uppercase tracking-widest text-red-600">
              <FaHeart />
              We're Here For You
            </div>

            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-4xl">
              Every Question
              <span className="block bg-gradient-to-r from-red-700 via-red-500 to-rose-400 bg-clip-text text-transparent">
                Deserves An Answer.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
              Whether you want to donate blood, register as a donor or
              need urgent blood assistance, our team is always ready
              to guide you.
            </p>

            {/* SUPPORT FEATURES */}
            <div className="mt-7 space-y-4">

              {[
                "Quick assistance for blood requirements",
                "Easy donor registration support",
                "Dedicated team for your enquiries",
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <FaCheckCircle size={14} />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {text}
                  </span>
                </div>
              ))}

            </div>

            {/* EMERGENCY CARD */}
            <div className="group relative mt-9 overflow-hidden rounded-2xl bg-gradient-to-br from-[#9F0712] via-red-600 to-rose-500 p-6 text-white shadow-xl shadow-red-200/60">

              <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full border-[25px] border-white/[0.07]" />
              <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/[0.07] blur-xl" />

              <FaHeadset className="absolute -right-3 bottom-0 text-[115px] text-white/[0.09] transition-transform duration-700 group-hover:scale-110" />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/15 backdrop-blur-md">
                    <FaHeadset size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-red-100">
                      Emergency Assistance
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold">
                      Need Blood Urgently?
                    </h3>
                  </div>
                </div>

                <p className="mt-5 max-w-sm text-xs leading-6 text-red-50">
                  Reach out to our blood bank team for information
                  about availability and emergency assistance.
                </p>

                <a
                  href="tel:+919876543210"
                  className="mt-5 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-red-700 shadow-lg transition hover:-translate-y-1 hover:bg-rose-50"
                >
                  <FaPhoneAlt />
                  +91 98765 43210
                  <FaArrowRight />
                </a>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="mt-8 flex items-center gap-3">
              <span className="mr-2 text-xs font-extrabold text-slate-700">
                Follow Us
              </span>

              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a
                  href="#"
                  key={i}
                  aria-label={["Facebook", "Instagram", "LinkedIn"][i]}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-100 bg-white text-red-600 shadow-sm transition-all hover:-translate-y-1 hover:bg-red-600 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            className="lg:col-span-7"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-rose-100 bg-white p-6 shadow-[0_15px_60px_rgba(190,18,60,0.09)] sm:p-9">

              <div className="absolute right-0 top-0 h-36 w-36 rounded-bl-full bg-gradient-to-bl from-rose-100/70 to-transparent" />

              <div className="relative mb-8 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">
                    Contact Form
                  </span>
                  <h3 className="mt-2 text-2xl font-black text-slate-900">
                    Send Us a Message
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Share your enquiry with us. Our team will be
                    happy to assist you.
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-rose-400 text-white shadow-lg shadow-red-200">
                  <FaPaperPlane size={19} />
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Connect this form with your backend API.");
                }}
                className="relative space-y-5"
              >

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                    />
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="example@gmail.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    How Can We Help You?
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-600 outline-none transition-all focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                  >
                    <option value="" disabled>Select your enquiry</option>
                    <option>Blood Donation</option>
                    <option>Blood Requirement</option>
                    <option>Donor Registration</option>
                    <option>Hospital Partnership</option>
                    <option>General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-500 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-red-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-200"
                >
                  Send Your Message
                  <FaPaperPlane className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>

                <p className="text-center text-[10px] text-slate-400">
                  <FaHeart className="mr-1 inline text-red-500" />
                  Every message matters. Every life counts.
                </p>

              </form>
            </div>
          </motion.div>

        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-red-50/70 px-5 py-16 md:px-8">

        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mb-9 text-center"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">
              Find Our Location
            </span>

            <h2 className="mt-3 text-3xl font-black text-slate-900">
              Visit Our Blood Bank
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
              We're here to make blood donation and assistance
              easier and more accessible.
            </p>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border-[5px] border-white bg-white shadow-[0_15px_50px_rgba(190,18,60,0.12)]"
          >
            <iframe
              title="Jabalpur Blood Bank Location"
              src="https://maps.google.com/maps?q=Jabalpur%20Blood%20Bank%2C%20Wright%20Town%2C%20Jabalpur%2C%20Madhya%20Pradesh&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="360"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0"
            />
          </motion.div>

          <div className="mt-5 flex flex-col justify-between gap-5 rounded-2xl border border-rose-100 bg-white p-5 shadow-sm md:flex-row md:items-center">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-md shadow-red-100">
                <FaMapMarkerAlt size={18} />
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-800">
                  Jabalpur Blood Bank
                </h3>
                <p className="mt-1 max-w-xl text-xs leading-6 text-slate-500">
                  1495/1, First Floor, Opposite Dena Bank,
                  Wright Town, Jabalpur, Madhya Pradesh 482002
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+919575300394"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 px-5 py-3 text-xs font-bold text-white shadow-md shadow-red-100 transition hover:-translate-y-1"
              >
                <FaPhoneAlt />
                Call Now
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Jabalpur+Blood+Bank+Wright+Town+Jabalpur"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-xs font-bold text-red-600 transition hover:bg-rose-100"
              >
                <FaMapMarkerAlt />
                Get Directions
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Contactpage;



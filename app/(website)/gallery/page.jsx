
// "use client";

// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import HeroSection from "../../components/website/common/HeroSection";

// import {
//   FaHeart,
//   FaTint,
//   FaUsers,
//   FaHospital,
//   FaCamera,
//   FaTimes,
//   FaExpand,
//   FaArrowRight,
//   FaImages,
// } from "react-icons/fa";
// import Link from "next/link";
// import DonorCTA from "../../components/website/components/DonorCTA";


// // =====================================
// // GALLERY JSON DATA
// // =====================================

// const galleryData = [
//   {
//     id: 1,
//     title: "Blood Donation Camp",
//     category: "Donation Camps",
//     description: "A moment of kindness that can save lives.",
//     image:
//       "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
//     size: "large",
//   },
//   {
//     id: 2,
//     title: "Medical Care Team",
//     category: "Medical Team",
//     description: "Dedicated professionals caring for every donor.",
//     image:
//       "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85",
//     size: "normal",
//   },
//   {
//     id: 3,
//     title: "Save Lives Together",
//     category: "Donor Stories",
//     description: "Every donation brings new hope.",
//     image:
//       "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=85",
//     size: "normal",
//   },
//   {
//     id: 4,
//     title: "Healthcare Awareness",
//     category: "Awareness",
//     description: "Spreading awareness about the importance of blood donation.",
//     image:
//       "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=85",
//     size: "large",
//   },
//   {
//     id: 5,
//     title: "Our Healthcare Heroes",
//     category: "Medical Team",
//     description: "Our team works every day to make a difference.",
//     image:
//       "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
//     size: "normal",
//   },
//   {
//     id: 6,
//     title: "Community Blood Drive",
//     category: "Donation Camps",
//     description: "Together we create a healthier community.",
//     image:
//       "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
//     size: "normal",
//   },
//   {
//     id: 7,
//     title: "Care and Compassion",
//     category: "Donor Stories",
//     description: "Small acts of kindness make a big difference.",
//     image:
//       "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
//     size: "large",
//   },
//   {
//     id: 8,
//     title: "Healthy Community",
//     category: "Awareness",
//     description: "Encouraging people to become voluntary donors.",
//     image:
//       "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
//     size: "normal",
//   },
//   {
//     id: 9,
//     title: "Hospital Blood Services",
//     category: "Medical Team",
//     description: "Safe and reliable healthcare services.",
//     image:
//       "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=85",
//     size: "normal",
//   },
//   {
//     id: 10,
//     title: "Be A Lifesaver",
//     category: "Donation Camps",
//     description: "Donate blood and make someone's life brighter.",
//     image:
//       "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85",
//     size: "large",
//   },
//   {
//     id: 11,
//     title: "Medical Professionals",
//     category: "Medical Team",
//     description: "Committed to quality care and patient safety.",
//     image:
//       "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
//     size: "normal",
//   },
//   {
//     id: 12,
//     title: "Together For Humanity",
//     category: "Donor Stories",
//     description: "One donation, countless possibilities.",
//     image:
//       "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
//     size: "large",
//   },
// ];

// const categories = [
//   "All Photos",
//   "Donation Camps",
//   "Donor Stories",
//   "Medical Team",
//   "Awareness",
// ];

// // =====================================
// // MAIN COMPONENT
// // =====================================

// export default function Gallerypage() {
//   const [activeCategory, setActiveCategory] = useState("All Photos");
//   const [selectedImage, setSelectedImage] = useState(null);

//   const filteredImages =
//     activeCategory === "All Photos"
//       ? galleryData
//       : galleryData.filter(
//           (item) => item.category === activeCategory
//         );

//   return (
//     <main className="overflow-hidden bg-white">

//       {/* HERO SECTION */}
//       <HeroSection
//         breadcrumb="Gallery"
//         title="Our Moments"
//         highlight="Of Humanity"
//         description="Explore the moments, memories and stories of compassion that inspire us to save lives through blood donation."
//         image="./images/gallery-image.png"
//      />

//       {/* GALLERY INTRO */}
    

//       <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 lg:px-8">

//   {/* Background Glow */}
//   <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-red-100/60 blur-[90px]" />
//   <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-rose-100/60 blur-[90px]" />

//   <div className="relative mx-auto max-w-7xl">

//     {/* Heading */}
//     <motion.div
//       initial={{ opacity: 0, y: 25 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5 }}
//       className="mx-auto max-w-2xl text-center"
//     >
//       <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-gradient-to-r from-red-50 to-rose-100 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-red-600">
//         <FaCamera />
//         Our Memories
//       </span>

//       <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
//         Moments That
//         <span className="bg-gradient-to-r from-red-700 via-red-600 to-rose-500 bg-clip-text text-transparent">
//           {" "}Make A Difference
//         </span>
//       </h2>

//       <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
//         Every photograph tells a story of humanity, kindness,
//         care and the beautiful spirit of blood donation.
//       </p>
//     </motion.div>

//     {/* Statistics */}
//     <div className="mx-auto mt-7 grid max-w-3xl grid-cols-3 gap-2.5 sm:gap-3">

//       {[
//         {
//           icon: FaImages,
//           value: `${galleryData.length}+`,
//           label: "Memories",
//           gradient: "from-red-50 via-rose-50 to-red-100",
//           iconGradient: "from-red-700 to-red-500",
//         },
//         {
//           icon: FaHeart,
//           value: "100%",
//           label: "Humanity",
//           gradient: "from-rose-50 via-red-50 to-rose-100",
//           iconGradient: "from-rose-600 to-pink-500",
//         },
//         {
//           icon: FaUsers,
//           value: "Together",
//           label: "Community",
//           gradient: "from-red-50 via-orange-50 to-rose-100",
//           iconGradient: "from-red-600 to-orange-500",
//         },
//       ].map((item, index) => {
//         const Icon = item.icon;

//         return (
//           <motion.div
//             key={item.label}
//             initial={{ opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: index * 0.1, duration: 0.4 }}
//             whileHover={{ y: -4, scale: 1.02 }}
//             className={`group relative overflow-hidden rounded-xl border border-red-100 bg-gradient-to-br ${item.gradient} p-3 text-center shadow-[0_5px_20px_rgba(185,28,28,0.07)] transition-shadow duration-300 hover:shadow-lg hover:shadow-red-100 sm:p-4`}
//           >

//             {/* Watermark */}
//             <Icon className="pointer-events-none absolute -bottom-3 -right-2 rotate-[-15deg] text-[65px] text-red-500/10 transition-transform duration-500 group-hover:scale-110" />

//             {/* Icon */}
//             <div className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${item.iconGradient} text-white shadow-md`}>
//               <Icon size={15} />
//             </div>

//             {/* Value */}
//             <h3 className="relative mt-2 text-sm font-black text-red-800 sm:text-base">
//               {item.value}
//             </h3>

//             {/* Label */}
//             <p className="relative mt-0.5 text-[9px] font-bold uppercase tracking-wider text-red-700/70 sm:text-[10px]">
//               {item.label}
//             </p>

//             {/* Bottom Line */}
//             <div className="relative mx-auto mt-2 h-1 w-7 rounded-full bg-gradient-to-r from-red-600 to-rose-400" />

//           </motion.div>
//         );
//       })}

//     </div>

//   </div>
// </section>

      

//       {/* GALLERY SECTION */}
//       <section className="relative px-4 py-10 sm:px-6 lg:px-8 lg:py-5">

//         <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-red-100/50 blur-[100px]" />

//         <div className="relative mx-auto max-w-7xl">

//           {/* FILTER BUTTONS */}
//           <div className="mb-8 flex flex-wrap items-center justify-center gap-2">

//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setActiveCategory(category)}
//                 className={`rounded-full border px-4 py-2 text-[10px] font-bold transition-all duration-300 sm:text-xs ${
//                   activeCategory === category
//                     ? "border-red-600 bg-gradient-to-r from-red-700 to-rose-500 text-white shadow-md shadow-red-200"
//                     : "border-red-100 bg-white text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}

//           </div>

//           {/* IMAGE COUNT */}
//           <div className="mb-5 flex items-center justify-between">

//             <div>
//               <h3 className="text-sm font-black text-slate-900 sm:text-base">
//                 {activeCategory === "All Photos"
//                   ? "All Gallery Photos"
//                   : activeCategory}
//               </h3>

//               <p className="mt-1 text-[10px] text-slate-400">
//                 Explore our beautiful collection of memories.
//               </p>
//             </div>

//             <span className="rounded-lg bg-red-50 px-3 py-2 text-[10px] font-black text-red-600">
//               {filteredImages.length} PHOTOS
//             </span>

//           </div>

//           {/* MASONRY GALLERY */}
//           <motion.div
//             layout
//             className="columns-1 gap-4 sm:columns-2 lg:columns-3"
//           >

//             <AnimatePresence mode="popLayout">
//               {filteredImages.map((item, index) => (
//                 <motion.div
//                   layout
//                   key={item.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{
//                     duration: 0.35,
//                     delay: index * 0.04,
//                   }}
//                   className="group relative mb-4 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-red-100 bg-white shadow-[0_8px_30px_-18px_rgba(185,28,28,0.3)]"
//                   onClick={() => setSelectedImage(item)}
//                 >

//                   {/* IMAGE */}
//                   <div className={`relative overflow-hidden ${
//                     item.size === "large"
//                       ? "h-72 sm:h-80"
//                       : "h-56 sm:h-64"
//                   }`}>

//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//                     />

//                     {/* Gradient Overlay */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-[#3b080e]/90 via-transparent to-black/10 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

//                     {/* Category */}
//                     <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-[9px] font-black text-red-700 shadow-sm backdrop-blur-md">
//                       {item.category}
//                     </span>

//                     {/* Zoom Icon */}
//                     <div className="absolute right-3 top-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
//                       <FaExpand className="text-xs" />
//                     </div>

//                     {/* Content */}
//                     <div className="absolute bottom-0 left-0 right-0 p-4">

//                       <h3 className="text-base font-black text-white sm:text-lg">
//                         {item.title}
//                       </h3>

//                       <p className="mt-1 text-[10px] leading-5 text-white/80">
//                         {item.description}
//                       </p>

//                       <div className="mt-3 flex items-center gap-2 text-[9px] font-bold text-rose-200">
//                         <FaHeart />
//                         Every Drop Makes A Difference
//                       </div>

//                     </div>

//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>

//           </motion.div>

//           {/* EMPTY STATE */}
//           {filteredImages.length === 0 && (
//             <div className="py-16 text-center">
//               <FaImages className="mx-auto text-4xl text-red-200" />
//               <p className="mt-3 text-sm font-bold text-slate-500">
//                 No images found.
//               </p>
//             </div>
//           )}

//         </div>
//       </section>

//       {/* IMAGE LIGHTBOX */}
//       <AnimatePresence>
//         {selectedImage && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSelectedImage(null)}
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
//           >

//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.3 }}
//               onClick={(e) => e.stopPropagation()}
//               className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#1a080b] shadow-2xl"
//             >

//               {/* Close Button */}
//               <button
//                 onClick={() => setSelectedImage(null)}
//                 className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-red-600"
//                 aria-label="Close image preview"
//               >
//                 <FaTimes />
//               </button>

//               {/* Preview Image */}
//               <div className="flex max-h-[75vh] items-center justify-center bg-black">
//                 <img
//                   src={selectedImage.image}
//                   alt={selectedImage.title}
//                   className="max-h-[75vh] w-full object-contain"
//                 />
//               </div>

//               {/* Image Details */}
//               <div className="flex items-center justify-between gap-3 p-4 sm:p-5">

//                 <div>
//                   <span className="text-[9px] font-bold uppercase tracking-widest text-rose-400">
//                     {selectedImage.category}
//                   </span>

//                   <h3 className="mt-1 text-base font-black text-white">
//                     {selectedImage.title}
//                   </h3>

//                   <p className="mt-1 text-[10px] text-white/60">
//                     {selectedImage.description}
//                   </p>
//                 </div>

//                 <FaHeart className="shrink-0 text-2xl text-red-500" />

//               </div>

//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* BOTTOM CTA */}


//         <DonorCTA/>

//     </main>
//   );
// }




"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "../../components/website/common/HeroSection";
import DonorCTA from "../../components/website/components/DonorCTA";

import {
  FaHeart,
  FaUsers,
  FaCamera,
  FaTimes,
  FaExpand,
  FaImages,
  FaArrowRight,
} from "react-icons/fa";

// =====================================
// GALLERY JSON DATA
// =====================================

const galleryData = [
  {
    id: 1,
    title: "Blood Donation Camp",
    category: "Donation Camps",
    description: "A moment of kindness that can save lives.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "Medical Care Team",
    category: "Medical Team",
    description: "Dedicated professionals caring for every donor.",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85",
    size: "normal",
  },
  {
    id: 3,
    title: "Save Lives Together",
    category: "Donor Stories",
    description: "Every donation brings new hope.",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=85",
    size: "normal",
  },
  {
    id: 4,
    title: "Healthcare Awareness",
    category: "Awareness",
    description: "Spreading awareness about the importance of blood donation.",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=85",
    size: "large",
  },
  {
    id: 5,
    title: "Our Healthcare Heroes",
    category: "Medical Team",
    description: "Our team works every day to make a difference.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    size: "normal",
  },
  {
    id: 6,
    title: "Community Blood Drive",
    category: "Donation Camps",
    description: "Together we create a healthier community.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
    size: "normal",
  },
  {
    id: 7,
    title: "Care and Compassion",
    category: "Donor Stories",
    description: "Small acts of kindness make a big difference.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
    size: "large",
  },
  {
    id: 8,
    title: "Healthy Community",
    category: "Awareness",
    description: "Encouraging people to become voluntary donors.",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
    size: "normal",
  },
  {
    id: 9,
    title: "Hospital Blood Services",
    category: "Medical Team",
    description: "Safe and reliable healthcare services.",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=85",
    size: "normal",
  },
  {
    id: 10,
    title: "Be A Lifesaver",
    category: "Donation Camps",
    description: "Donate blood and make someone's life brighter.",
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85",
    size: "large",
  },
  {
    id: 11,
    title: "Medical Professionals",
    category: "Medical Team",
    description: "Committed to quality care and patient safety.",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    size: "normal",
  },
  {
    id: 12,
    title: "Together For Humanity",
    category: "Donor Stories",
    description: "One donation, countless possibilities.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
    size: "large",
  },
];

const categories = [
  "All Photos",
  "Donation Camps",
  "Donor Stories",
  "Medical Team",
  "Awareness",
];

// =====================================
// MAIN COMPONENT
// =====================================

export default function Gallerypage() {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All Photos"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  // Close lightbox with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scrolling when lightbox is open
  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <HeroSection
        breadcrumb="Gallery"
        title="Our Moments"
        highlight="Of Humanity"
        description="Explore the moments, memories and stories of compassion that inspire us to save lives through blood donation."
        image="/images/gallery-image01.png"
      />

      {/* =====================================
          GALLERY INTRO + STATISTICS
      ===================================== */}

      <section className="relative overflow-hidden px-4 pb-7 pt-9 sm:px-6 lg:px-8">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-red-100/60 blur-[90px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-rose-100/60 blur-[90px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-gradient-to-r from-red-50 to-rose-100 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-red-600 shadow-sm">
              <FaCamera />
              Our Memories
            </span>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Moments That{" "}
              <span className="bg-gradient-to-r from-red-700 via-red-600 to-rose-500 bg-clip-text text-transparent">
                Make A Difference
              </span>
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-[11px] leading-5 text-slate-500 sm:text-sm sm:leading-6">
              Every photograph tells a story of humanity, kindness, care and
              the beautiful spirit of blood donation.
            </p>
          </motion.div>

          {/* MODERN COMPACT STATISTICS */}
          <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">

            {[
              {
                icon: FaImages,
                value: `${galleryData.length}+`,
                label: "Memories",
                color: "from-red-600 to-rose-500",
              },
              {
                icon: FaHeart,
                value: "100%",
                label: "Humanity",
                color: "from-rose-600 to-red-500",
              },
              {
                icon: FaUsers,
                value: "Together",
                label: "Community",
                color: "from-red-700 to-orange-500",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="group relative overflow-hidden rounded-xl border border-red-100/80 bg-white/85 p-2.5 text-center shadow-[0_5px_18px_rgba(153,27,27,0.07)] backdrop-blur-md transition-all duration-300 hover:border-red-300 hover:shadow-[0_10px_25px_rgba(185,28,28,0.13)] sm:p-3"
                >
                  {/* Top Gradient */}
                  <div className={`absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r ${item.color}`} />

                  {/* Background Glow */}
                  <div className="absolute -right-5 -top-5 h-16 w-16 rounded-full bg-red-100/70 blur-2xl transition-all duration-500 group-hover:bg-rose-200" />

                  {/* Watermark */}
                  <Icon className="absolute -bottom-2 -right-2 rotate-[-15deg] text-[45px] text-red-500/[0.07] transition-transform duration-500 group-hover:scale-125" />

                  {/* Icon */}
                  <div className={`relative mx-auto flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${item.color} text-white shadow-md shadow-red-200/60 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                    <Icon size={13} />
                  </div>

                  {/* Value */}
                  <h3 className="relative mt-1.5 text-xs font-black tracking-tight text-slate-900 sm:text-sm">
                    {item.value}
                  </h3>

                  {/* Label */}
                  <p className="relative mt-0.5 text-[8px] font-extrabold uppercase tracking-[0.1em] text-red-600 sm:text-[9px]">
                    {item.label}
                  </p>

                  {/* Bottom Accent */}
                  <div className={`relative mx-auto mt-1.5 h-[2px] w-5 rounded-full bg-gradient-to-r ${item.color} transition-all duration-300 group-hover:w-9`} />
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =====================================
          GALLERY SECTION
      ===================================== */}

      <section className="relative px-4 pb-10 pt-5 sm:px-6 lg:px-8">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-red-100/50 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* FILTER BUTTONS */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">

            {categories.map((category, index) => (
              <motion.button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                whileTap={{ scale: 0.95 }}
                className={`rounded-full border px-3.5 py-2 text-[9px] font-bold transition-all duration-300 sm:px-4 sm:text-xs ${
                  activeCategory === category
                    ? "border-red-600 bg-gradient-to-r from-red-700 via-red-600 to-rose-500 text-white shadow-md shadow-red-200"
                    : "border-red-100 bg-white text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                {category}
              </motion.button>
            ))}

          </div>

          {/* IMAGE COUNT */}
          <div className="mb-4 flex items-center justify-between gap-3">

            <div>
              <h3 className="text-sm font-black text-slate-900 sm:text-base">
                {activeCategory === "All Photos"
                  ? "All Gallery Photos"
                  : activeCategory}
              </h3>

              <p className="mt-0.5 text-[9px] text-slate-400 sm:text-[10px]">
                Explore our beautiful collection of memories.
              </p>
            </div>

            <span className="shrink-0 rounded-lg border border-red-100 bg-gradient-to-r from-red-50 to-rose-100 px-3 py-2 text-[9px] font-black text-red-600">
              {filteredImages.length} PHOTOS
            </span>

          </div>

          {/* MASONRY GALLERY */}
          <motion.div
            layout
            className="columns-1 gap-3 sm:columns-2 lg:columns-3"
          >
            <AnimatePresence mode="popLayout">

              {filteredImages.map((item, index) => (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                  }}
                  onClick={() => setSelectedImage(item)}
                  aria-label={`View ${item.title}`}
                  className="group relative mb-3 block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-xl border border-red-100 bg-white text-left shadow-[0_7px_25px_-16px_rgba(185,28,28,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-100/70"
                >

                  {/* IMAGE */}
                  <div className={`relative overflow-hidden ${
                    item.size === "large"
                      ? "h-64 sm:h-72"
                      : "h-48 sm:h-56"
                  }`}>

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#35070d]/95 via-[#35070d]/10 to-black/10 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Category */}
                    <span className="absolute left-2.5 top-2.5 rounded-full border border-white/40 bg-white/90 px-2.5 py-1 text-[8px] font-black text-red-700 shadow-sm backdrop-blur-md">
                      {item.category}
                    </span>

                    {/* Zoom Icon */}
                    <div className="absolute right-2.5 top-2.5 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <FaExpand className="text-[10px]" />
                    </div>

                    {/* Image Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-3.5">

                      <h3 className="text-sm font-black text-white sm:text-base">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-[9px] leading-4 text-white/75 sm:text-[10px]">
                        {item.description}
                      </p>

                      <div className="mt-2 flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-wider text-rose-200">
                        <FaHeart />
                        Every Drop Makes A Difference
                      </div>

                    </div>
                  </div>
                </motion.button>
              ))}

            </AnimatePresence>
          </motion.div>

          {/* EMPTY STATE */}
          {filteredImages.length === 0 && (
            <div className="py-16 text-center">
              <FaImages className="mx-auto text-4xl text-red-200" />
              <p className="mt-3 text-sm font-bold text-slate-500">
                No images found.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* =====================================
          IMAGE LIGHTBOX
      ===================================== */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-5"
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#1a080b] shadow-2xl"
            >

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-all duration-300 hover:rotate-90 hover:bg-red-600"
                aria-label="Close image preview"
              >
                <FaTimes />
              </button>

              {/* Preview Image */}
              <div className="flex max-h-[72vh] items-center justify-center bg-black">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              {/* Image Details */}
              <div className="flex items-center justify-between gap-3 p-3 sm:p-5">

                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-rose-400">
                    {selectedImage.category}
                  </span>

                  <h3 className="mt-1 text-sm font-black text-white sm:text-base">
                    {selectedImage.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-white/60">
                    {selectedImage.description}
                  </p>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-lg text-red-500">
                  <FaHeart />
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================
          BOTTOM CTA
      ===================================== */}

      <DonorCTA />

    </main>
  );
}

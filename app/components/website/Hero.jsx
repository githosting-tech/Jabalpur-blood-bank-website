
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
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// // BLOOD BANK HERO SLIDES
// const heroSlides = [
//   {
//     id: 1,
//     image: "/images/donation-camp01.png",
//     badge: "Be a Life Saver",
//     title: "Donate Blood.",
//     highlight: "Save Lives.",
//     description:
//       "Your one blood donation can bring new hope to someone in need. Step forward and become a life saver.",
//     cardTitle: "Every Drop Matters",
//     cardText:
//       "Your blood donation can give someone another chance at life.",
//   },
//   {
//     id: 2,
//     image: "/images/heropage.png",
//     badge: "Safe & Quality Blood",
//     title: "Safe Blood.",
//     highlight: "Healthy Lives.",
//     description:
//       "We are committed to providing safe, tested and quality blood through responsible blood banking services.",
//     cardTitle: "Quality Blood Care",
//     cardText:
//       "Safe blood collection, testing and responsible storage.",
//   },
//   {
//     id: 3,
//     image: "/images/donor-reg.png",
//     badge: "Join Our Donor Community",
//     title: "Be Someone's",
//     highlight: "Reason to Live.",
//     description:
//       "Become a voluntary blood donor and join a community dedicated to helping patients during critical moments.",
//     cardTitle: "Become a Donor",
//     cardText:
//       "Join hands with us and make a difference in someone's life.",
//   },
//   {
//     id: 4,
//     image: "/images/emergency-blood.jpg",
//     badge: "24×7 Emergency Support",
//     title: "Blood Support.",
//     highlight: "Whenever Needed.",
//     description:
//       "Timely blood support can make a life-changing difference. We are dedicated to helping patients when every moment matters.",
//     cardTitle: "Emergency Blood Support",
//     cardText:
//       "Dedicated blood bank assistance for patients in need.",
//   },
// ];

// // HERO FEATURES
// const features = [
//   {
//     icon: ShieldCheck,
//     title: "Safe & Quality",
//     sub: "Blood",
//   },
//   {
//     icon: Clock3,
//     title: "24×7",
//     sub: "Service",
//   },
//   {
//     icon: HeartHandshake,
//     title: "Dedicated",
//     sub: "Medical Team",
//   },
// ];

// const Hero = () => {
//   const reduceMotion = useReducedMotion();
//   const [activeSlide, setActiveSlide] = useState(0);

//   const currentSlide = heroSlides[activeSlide];

//   // AUTOMATIC SLIDER
//   useEffect(() => {
//     if (reduceMotion) return;

//     const interval = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [reduceMotion]);

//   // NEXT SLIDE
//   const nextSlide = () => {
//     setActiveSlide((prev) => (prev + 1) % heroSlides.length);
//   };

//   // PREVIOUS SLIDE
//   const prevSlide = () => {
//     setActiveSlide(
//       (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
//     );
//   };

//   return (
//     <section className="relative isolate overflow-hidden bg-[#fff5f7]">

//       {/* BACKGROUND DECORATION */}
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />

//         <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-red-100/40 blur-3xl" />
//       </div>

//       {/* MAIN HERO */}
//       <div className="relative mx-auto grid min-h-[540px] max-w-[1600px] items-center pb-20 lg:min-h-[540px] lg:grid-cols-[46%_54%]">

//         {/* LEFT CONTENT */}
//         <div className="relative z-20 px-5 pb-8 pt-10 sm:px-10 lg:py-10 lg:pl-16 lg:pr-4">

//           {/* DYNAMIC BADGE */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={currentSlide.badge}
//               initial={reduceMotion ? false : { opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -8 }}
//               transition={{ duration: 0.35 }}
//               className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/80 px-3.5 py-2 shadow-sm"
//             >
//               <span className="flex h-2 w-2 rounded-full bg-red-600" />

//               <span className="text-[11px] font-bold tracking-wide text-red-700 sm:text-xs">
//                 {currentSlide.badge}
//               </span>
//             </motion.div>
//           </AnimatePresence>

//           {/* DYNAMIC HEADING */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={currentSlide.title}
//               initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -12 }}
//               transition={{ duration: 0.45 }}
//             >
//               <h1 className="text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-[44px] xl:text-[54px]">
//                 {currentSlide.title}

//                 <span className="block text-red-600">
//                   {currentSlide.highlight}
//                 </span>
//               </h1>

//               {/* DESCRIPTION */}
//               <p className="mt-4 max-w-lg text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
//                 {currentSlide.description}
//               </p>
//             </motion.div>
//           </AnimatePresence>

//           {/* ACTION BUTTONS */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.25 }}
//             className="mt-6 flex flex-wrap gap-3"
//           >
//             <Link
//               href="/donor-registration"
//               className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
//             >
//               <Droplet size={18} fill="white" />

//               Donate Now

//               <ArrowRight
//                 size={17}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//           </motion.div>

//           {/* FEATURES */}
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//             className="relative z-20 mt-7 grid max-w-[440px] grid-cols-3 pb-3"
//           >
//             {features.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.title}
//                   className={`flex flex-col items-center px-2 text-center ${
//                     index !== 0 ? "border-l border-rose-200" : ""
//                   }`}
//                 >
//                   <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-red-600 sm:h-11 sm:w-11">
//                     <Icon size={21} strokeWidth={2.2} />
//                   </div>

//                   <h3 className="text-[11px] font-bold text-slate-900 sm:text-xs">
//                     {item.title}
//                   </h3>

//                   <p className="text-[11px] text-slate-600 sm:text-xs">
//                     {item.sub}
//                   </p>
//                 </div>
//               );
//             })}
//           </motion.div>
//         </div>

//         {/* DESKTOP IMAGE SLIDER */}
//         <div className="absolute inset-y-0 right-0 hidden w-[59%] overflow-hidden lg:block">

//           <AnimatePresence mode="sync">
//             <motion.img
//               key={currentSlide.image}
//               src={currentSlide.image}
//               alt={currentSlide.cardTitle}
//               initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.8 }}
//               className="absolute inset-0 h-full w-full object-cover object-center"
//             />
//           </AnimatePresence>

//           {/* IMAGE BLEND */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/35 to-transparent" />

//           {/* SLIDE INFORMATION CARD */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={currentSlide.cardTitle}
//               initial={
//                 reduceMotion
//                   ? false
//                   : { opacity: 0, y: 15, scale: 0.97 }
//               }
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 10 }}
//               transition={{ duration: 0.4 }}
//               className="absolute bottom-24 right-12 z-20 max-w-[270px] overflow-hidden rounded-xl border border-red-200/70 bg-gradient-to-br from-red-400 via-red-500 to-rose-400 p-4 shadow-lg shadow-rose-200/50"
//             >
//               {/* WATERMARK */}
//               <Droplet
//                 size={100}
//                 fill="currentColor"
//                 className="pointer-events-none absolute -right-5 -top-6 rotate-12 text-white/15"
//               />

//               <div className="relative z-10">
//                 <div className="mb-2 flex items-center gap-2">
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white">
//                     <Droplet size={18} fill="currentColor" />
//                   </div>

//                   <h3 className="text-sm font-extrabold text-white">
//                     {currentSlide.cardTitle}
//                   </h3>
//                 </div>

//                 <p className="text-xs leading-5 text-white/95">
//                   {currentSlide.cardText}
//                 </p>
//               </div>
//             </motion.div>
//           </AnimatePresence>

//           {/* SLIDER CONTROLS */}
//           <div className="absolute bottom-7 right-10 z-30 flex items-center gap-2">

//             <button
//               onClick={prevSlide}
//               aria-label="Previous slide"
//               className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-red-600 hover:text-white"
//             >
//               <ChevronLeft size={18} />
//             </button>

//             {heroSlides.map((slide, index) => (
//               <button
//                 key={slide.id}
//                 onClick={() => setActiveSlide(index)}
//                 aria-label={`Show slide ${index + 1}`}
//                 className={`h-2 rounded-full transition-all duration-300 ${
//                   activeSlide === index
//                     ? "w-7 bg-red-600"
//                     : "w-2 bg-white shadow hover:bg-rose-400"
//                 }`}
//               />
//             ))}

//             <button
//               onClick={nextSlide}
//               aria-label="Next slide"
//               className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-red-600 hover:text-white"
//             >
//               <ChevronRight size={18} />
//             </button>
//           </div>
//         </div>

//         {/* MOBILE IMAGE SLIDER */}
//         <div className="relative z-10 mx-5 mb-24 overflow-hidden rounded-2xl shadow-lg lg:hidden">

//           <div className="relative h-[210px] overflow-hidden sm:h-[270px]">

//             <AnimatePresence mode="sync">
//               <motion.img
//                 key={currentSlide.image}
//                 src={currentSlide.image}
//                 alt={currentSlide.cardTitle}
//                 initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="absolute inset-0 h-full w-full object-cover"
//               />
//             </AnimatePresence>

//             {/* MOBILE CARD */}
//             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 to-transparent px-4 pb-9 pt-12">
//               <h3 className="text-sm font-bold text-white">
//                 {currentSlide.cardTitle}
//               </h3>

//               <p className="mt-1 text-xs text-white/85">
//                 {currentSlide.cardText}
//               </p>
//             </div>

//             {/* MOBILE PREVIOUS */}
//             <button
//               onClick={prevSlide}
//               aria-label="Previous slide"
//               className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-red-600 shadow"
//             >
//               <ChevronLeft size={18} />
//             </button>

//             {/* MOBILE NEXT */}
//             <button
//               onClick={nextSlide}
//               aria-label="Next slide"
//               className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-red-600 shadow"
//             >
//               <ChevronRight size={18} />
//             </button>

//             {/* MOBILE INDICATORS */}
//             <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
//               {heroSlides.map((slide, index) => (
//                 <button
//                   key={slide.id}
//                   onClick={() => setActiveSlide(index)}
//                   aria-label={`Show slide ${index + 1}`}
//                   className={`h-2 rounded-full transition-all duration-300 ${
//                     activeSlide === index
//                       ? "w-7 bg-red-500"
//                       : "w-2 bg-white"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM ROSE WAVE */}
//       <div className="pointer-events-none absolute bottom-0 left-0 z-0 w-full">
//         <svg
//           className="absolute bottom-0 left-0 h-[65px] w-full sm:h-[80px] lg:h-[90px]"
//           viewBox="0 0 1440 120"
//           preserveAspectRatio="none"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             d="M0 40 C100 80 160 5 260 28 C350 48 400 0 490 20 C590 45 640 72 740 40 C840 8 910 12 1000 38 C1100 68 1160 0 1250 22 C1340 45 1390 10 1440 28 L1440 120 L0 120 Z"
//             fill="#FBCFE8"
//             opacity="0.55"
//           />

//           <path
//             d="M0 58 C100 90 170 25 270 42 C370 60 410 12 500 32 C600 52 660 80 760 50 C860 20 920 22 1010 48 C1110 78 1170 15 1260 36 C1350 58 1400 24 1440 42 L1440 120 L0 120 Z"
//             fill="#FDA4AF"
//             opacity="0.65"
//           />

//           <path
//             d="M0 75 C110 100 180 48 280 58 C380 70 430 28 520 45 C620 65 680 88 780 65 C880 40 950 40 1040 62 C1140 88 1200 38 1290 52 C1370 65 1410 42 1440 54 L1440 120 L0 120 Z"
//             fill="#FB7185"
//             opacity="0.8"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default Hero;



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

// HERO FEATURES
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

  // NEXT SLIDE
  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  // PREVIOUS SLIDE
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
      <div className="relative mx-auto grid min-h-[490px] max-w-[1600px] items-center pb-16 lg:min-h-[490px] lg:grid-cols-[46%_54%]">

        {/* LEFT CONTENT */}
        <div className="relative z-20 px-5 pb-6 pt-8 sm:px-10 lg:py-8 lg:pl-16 lg:pr-4">

          {/* DYNAMIC BADGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.badge}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/80 px-3.5 py-2 shadow-sm"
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
              <h1 className="text-[32px] font-black leading-[1.1] tracking-tight text-slate-950 sm:text-[42px] xl:text-[50px]">
                {currentSlide.title}

                <span className="block text-red-600">
                  {currentSlide.highlight}
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* ACTION BUTTONS */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-5 flex flex-wrap gap-3"
          >
            <Link
              href="/donor-registration"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Droplet size={18} fill="white" />

              Donate Now

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* FEATURES */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative z-20 mt-5 grid max-w-[440px] grid-cols-3 pb-2"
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
                  <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-red-600 sm:h-10 sm:w-10">
                    <Icon size={20} strokeWidth={2.2} />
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
              initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>

          {/* IMAGE BLEND */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f7] via-[#fff5f7]/35 to-transparent" />

          {/* SLIDE INFORMATION CARD */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.cardTitle}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 15, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-24 right-12 z-20 max-w-[270px] overflow-hidden rounded-xl border border-red-200/70 bg-gradient-to-br from-red-400 via-red-500 to-rose-400 p-4 shadow-lg shadow-rose-200/50"
            >
              {/* WATERMARK */}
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
        <div className="relative z-10 mx-5 mb-20 overflow-hidden rounded-2xl shadow-lg lg:hidden">

          <div className="relative h-[200px] overflow-hidden sm:h-[250px]">

            <AnimatePresence mode="sync">
              <motion.img
                key={currentSlide.image}
                src={currentSlide.image}
                alt={currentSlide.cardTitle}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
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

            {/* MOBILE PREVIOUS */}
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-red-600 shadow"
            >
              <ChevronLeft size={18} />
            </button>

            {/* MOBILE NEXT */}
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
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 w-full">
        <svg
          className="absolute bottom-0 left-0 h-[55px] w-full sm:h-[65px] lg:h-[75px]"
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


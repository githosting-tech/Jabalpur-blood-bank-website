// "use client";

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { HeartHandshake, ExternalLink } from "lucide-react";

// const sponsors = [
//   {
//     id: 1,
//     name: "Metro Hospital",
//     image: "/images/sponsors/metro-hospital.png",
//     website: "https://www.google.com",
//     description: "Healthcare Partner",
//   },
//   {
//     id: 2,
//     name: "Global Hospital",
//     image: "/images/sponsors/global-hospital.png",
//     website: "https://www.google.com",
//     description: "Healthcare Partner",
//   },
//   {
//     id: 3,
//     name: "Apollo JBP",
//     image: "/images/sponsors/apollo-jbp.png",
//     website: "https://www.google.com",
//     description: "Medical Support Partner",
//   },
//   {
//     id: 4,
//     name: "Golden Heart",
//     image: "/images/sponsors/golden-heart.png",
//     website: "https://www.google.com",
//     description: "Blood Donation Support Partner",
//   },
// ];

// const SponsorsSection = () => {
//   return (
//     <section className="bg-gradient-to-b from-white to-rose-50/60 py-12 sm:py-14">
//       <div className="mx-auto max-w-7xl px-5 sm:px-8">

//         {/* SECTION HEADING */}
//         <motion.div
//           initial={{ opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mb-9 text-center"
//         >
//           <span className="inline-flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-bold text-red-600">
//             <HeartHandshake size={15} />
//             Our Trusted Partners
//           </span>

//           <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//             Our <span className="text-red-600">Sponsors</span>
//           </h2>

//           <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
//             We are grateful to our trusted sponsors for supporting our
//             mission of saving lives through blood donation.
//           </p>
//         </motion.div>

//         {/* SPONSOR CARDS */}
//         <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {sponsors.map((sponsor, index) => (
//             <motion.div
//               key={sponsor.id}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.45, delay: index * 0.1 }}
//             >
//               <Link
//                 href={sponsor.website}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group flex h-full flex-col items-center rounded-xl border border-rose-100 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg sm:p-5"
//               >
//                 {/* LOGO */}
//                 <div className="relative flex h-24 w-full items-center justify-center sm:h-28">
//                   <Image
//                     src={sponsor.image}
//                     alt={sponsor.name}
//                     fill
//                     sizes="(max-width: 640px) 45vw, 220px"
//                     className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
//                   />
//                 </div>

//                 {/* NAME */}
//                 <h3 className="mt-2 text-sm font-bold text-slate-900 sm:text-base">
//                   {sponsor.name}
//                 </h3>

//                 <p className="mt-1 text-xs text-slate-500">
//                   {sponsor.description}
//                 </p>

//                 <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-600 transition-colors group-hover:text-red-700">
//                   Visit Website
//                   <ExternalLink size={13} />
//                 </span>
//               </Link>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default SponsorsSection;




// "use client";

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowUpRight, HeartHandshake, Sparkles } from "lucide-react";

// const sponsors = [
//   {
//     id: 1,
//     name: "Baderia Metroprime Multi Speciality Hospital Jabalpur",
//     image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Healthcare with compassion",
//   },
//   {
//     id: 2,
//     name: "Global Engineering College",
//     image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Committed to better health",
//   },
//   {
//     id: 3,
//     name: "Apollo JBP Hospital Jabalpur",
//     image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Excellence in healthcare",
//   },
//   {
//     id: 4,
//     name: "Golden Heart Jabalpur",
//     image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Together for a healthier life",
//   },
// ];

// const SponsorsSection = () => {
//   const reduceMotion = useReducedMotion();

//   const marqueeSponsors = [...sponsors, ...sponsors, ...sponsors];

//   return (
//     <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-rose-50/60 to-white py-14 sm:py-16">

//       <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-rose-200/40 blur-[100px]" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-red-200/30 blur-[100px]" />

//       <div className="mx-auto max-w-7xl px-5 sm:px-7">

//         {/* Heading */}
//         <div className="mb-9 text-center">
//           <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white px-4 py-2 shadow-sm">
//             <Sparkles size={14} className="text-rose-600" />
//             <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600">
//               Our Trusted Partners
//             </span>
//           </div>

//           <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//             Our Healthcare{" "}
//             <span className="bg-gradient-to-r from-rose-600 to-red-500 bg-clip-text text-transparent">
//               Partners
//             </span>
//           </h2>

         
//         </div>

//         {/* Marquee - 3 visible cards */}
//         <div className="relative">

//           <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-rose-50 to-transparent sm:w-20" />
//           <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20" />

//           <div className="overflow-hidden py-5">
//             <motion.div
//               className="flex w-max gap-5"
//               animate={
//                 reduceMotion
//                   ? {}
//                   : { x: ["0%", "-33.3333%"] }
//               }
//               transition={{
//                 duration: 30,
//                 ease: "linear",
//                 repeat: Infinity,
//               }}
//             >
//               {marqueeSponsors.map((sponsor, index) => (
//                 <motion.div
//                   key={`${sponsor.id}-${index}`}
//                   className="w-[calc((100vw-64px)/1.5)] max-w-[340px] shrink-0 sm:w-[calc((100vw-100px)/3)] sm:max-w-[360px]"
//                   animate={
//                     reduceMotion
//                       ? {}
//                       : {
//                           y: [0, index % 2 === 0 ? -10 : 10, 0],
//                         }
//                   }
//                   transition={{
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                     delay: (index % 3) * 0.3,
//                   }}
//                 >
//                   <Link
//                     href={sponsor.website}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="group relative block overflow-hidden rounded-2xl border border-rose-100 bg-white p-2 shadow-[0_8px_30px_rgba(159,18,57,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-rose-300 hover:shadow-[0_18px_45px_rgba(225,29,72,0.16)]"
//                   >
//                     {/* Image */}
//                     <div className="relative h-40 overflow-hidden rounded-xl bg-rose-50 sm:h-44">
//                       <Image
//                         src={sponsor.image}
//                         alt={sponsor.name}
//                         fill
//                         unoptimized
//                         sizes="(max-width: 640px) 70vw, 33vw"
//                         className="object-cover transition-transform duration-700 group-hover:scale-110"
//                       />

//                       <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

//                       <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-rose-600 backdrop-blur-md">
//                         Official Partner
//                       </span>

//                       <span className="absolute bottom-3 left-3 right-3 text-left text-lg font-bold text-white">
//                         {sponsor.name}
//                       </span>

//                       <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-rose-600 shadow-lg transition-all group-hover:bg-rose-600 group-hover:text-white">
//                         <ArrowUpRight size={16} />
//                       </span>
//                     </div>

//                     {/* Details */}
//                     <div className="flex items-center justify-between gap-2 px-3 py-3">
//                       <p className="text-xs font-medium text-slate-500">
//                         {sponsor.description}
//                       </p>
//                       <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
//                     </div>
//                   </Link>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @media (prefers-reduced-motion: reduce) {
//           * {
//             animation: none !important;
//             transition: none !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default SponsorsSection;




// "use client";

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowUpRight, Sparkles } from "lucide-react";

// const sponsors = [
//   {
//     id: 1,
//     name: "Baderia Metroprime Multi Speciality Hospital Jabalpur",
//     image:
//       "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Healthcare with compassion",
//   },
//   {
//     id: 2,
//     name: "Global Engineering College",
//     image:
//       "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Committed to better health",
//   },
//   {
//     id: 3,
//     name: "Apollo JBP Hospital Jabalpur",
//     image:
//       "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Excellence in healthcare",
//   },
//   {
//     id: 4,
//     name: "Golden Heart Jabalpur",
//     image:
//       "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80",
//     website: "https://www.google.com",
//     description: "Together for a healthier life",
//   },
// ];

// const SponsorsSection = () => {
//   const reduceMotion = useReducedMotion();
//   const marqueeSponsors = [...sponsors, ...sponsors, ...sponsors];

//   return (
//     <section className="relative isolate overflow-hidden bg-gradient-to-br from-red-50 via-rose-100 to-pink-50 py-12 sm:py-16">

//       {/* Background Effects */}
//       <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-red-300/40 blur-[110px]" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-rose-400/30 blur-[120px]" />
//       <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/40 blur-[100px]" />

//       <div className="mx-auto max-w-7xl px-5 sm:px-7">

//         {/* Heading */}
//         <div className="mb-9 text-center">

//           <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
//             <Sparkles size={14} className="text-red-600" />
//             <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-600">
//               Our Trusted Partners
//             </span>
//           </div>

//           <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//             Our Healthcare{" "}
//             <span className="bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 bg-clip-text text-transparent">
//               Partners
//             </span>
//           </h2>

//           <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
//             Together building a healthier community through care and collaboration.
//           </p>
//         </div>

//         {/* Sponsors Marquee */}
//         <div className="relative">

//           {/* Side Fade */}
//           <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-rose-100 to-transparent sm:w-20" />
//           <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-pink-50 to-transparent sm:w-20" />

//           <div className="overflow-hidden py-5">

//             <motion.div
//               className="flex w-max gap-5"
//               animate={
//                 reduceMotion ? {} : { x: ["0%", "-33.3333%"] }
//               }
//               transition={{
//                 duration: 30,
//                 ease: "linear",
//                 repeat: Infinity,
//               }}
//             >
//               {marqueeSponsors.map((sponsor, index) => (
//                 <motion.div
//                   key={`${sponsor.id}-${index}`}
//                   className="w-[calc((100vw-64px)/1.5)] max-w-[340px] shrink-0 sm:w-[calc((100vw-100px)/3)] sm:max-w-[360px]"
//                   animate={
//                     reduceMotion
//                       ? {}
//                       : { y: [0, index % 2 === 0 ? -8 : 8, 0] }
//                   }
//                   transition={{
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                     delay: (index % 3) * 0.3,
//                   }}
//                 >
//                   <Link
//                     href={sponsor.website}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="group relative block overflow-hidden rounded-2xl border border-rose-200/80 bg-white/95 p-2 shadow-[0_10px_35px_rgba(190,18,60,0.10)] backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-red-300 hover:shadow-[0_20px_45px_rgba(225,29,72,0.20)]"
//                   >
//                     {/* Image */}
//                     <div className="relative h-40 overflow-hidden rounded-xl bg-rose-100 sm:h-44">

//                       <Image
//                         src={sponsor.image}
//                         alt={sponsor.name}
//                         fill
//                         unoptimized
//                         sizes="(max-width: 640px) 70vw, 33vw"
//                         className="object-cover transition-transform duration-700 group-hover:scale-110"
//                       />

//                       <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-slate-900/10 to-transparent" />

//                       <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-red-600 shadow-sm backdrop-blur">
//                         Official Partner
//                       </span>

//                       <span className="absolute bottom-3 left-3 right-12 text-left text-base font-bold leading-snug text-white sm:text-lg">
//                         {sponsor.name}
//                       </span>

//                       <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
//                         <ArrowUpRight size={16} />
//                       </span>
//                     </div>

//                     {/* Details */}
//                     <div className="flex items-center justify-between gap-2 px-3 py-3">
//                       <p className="text-xs font-medium text-slate-600">
//                         {sponsor.description}
//                       </p>

//                       <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-red-500 to-rose-500" />
//                     </div>

//                   </Link>
//                 </motion.div>
//               ))}
//             </motion.div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SponsorsSection;




"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const sponsors = [
  {
    id: 1,
    name: "Baderia Metroprime Multi Speciality Hospital Jabalpur",
    image: "./images/HospitalLogo.png",
    website: "https://www.baderiametroprime.com/",
    description: "Healthcare with compassion",
  },
  {
    id: 2,
    name: "Global Engineering College",
    image: "./images/Global-logo.png",
    website: "https://www.globalengineeringcollege.com/",
    description: "Committed to better health",
  },
  {
    id: 3,
    name: "Apollo JBP Hospital Jabalpur",
    image: "./images/apollo-logo.png",
    website: "https://apollojbphospitals.com/",
    description: "Excellence in healthcare",
  },
  {
    id: 4,
    name: "Golden Heart Jabalpur",
    image: "./images/golden-heart-hospital01.png",
    website: "https://www.goldenheart.org.in/",
    description: "Together for a healthier life",
  },
];

const SponsorsSection = () => {
  const reduceMotion = useReducedMotion();
  const marqueeSponsors = [...sponsors, ...sponsors, ...sponsors];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-red-50 via-rose-100 to-pink-50 py-8 sm:py-10">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-24 top-0 -z-10 h-52 w-52 rounded-full bg-red-300/30 blur-[80px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-56 w-56 rounded-full bg-rose-400/25 blur-[90px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Heading */}
        <div className="mb-5 text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/80 px-3 py-1.5">
            <Sparkles size={12} className="text-red-600" />
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-red-600">
              Our Trusted Partners
            </span>
          </div>

          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Our Healthcare{" "}
            <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              Partners
            </span>
          </h2>
        </div>

        {/* Marquee */}
        <div className="relative">

          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-rose-100 to-transparent sm:w-14" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-pink-50 to-transparent sm:w-14" />

          <div className="overflow-hidden py-3">
            <motion.div
              className="flex w-max gap-3"
              animate={reduceMotion ? {} : { x: ["0%", "-33.3333%"] }}
              transition={{
                duration: 28,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {marqueeSponsors.map((sponsor, index) => (
                <motion.div
                  key={`${sponsor.id}-${index}`}
                  className="w-[220px] shrink-0 sm:w-[250px] lg:w-[270px]"
                  animate={
                    reduceMotion
                      ? {}
                      : { y: [0, index % 2 === 0 ? -4 : 4, 0] }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (index % 3) * 0.3,
                  }}
                >
                  <Link
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-xl border border-rose-200 bg-white p-1.5 shadow-[0_5px_20px_rgba(190,18,60,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg"
                  >
                    {/* Image */}
                    <div className="relative h-28 overflow-hidden rounded-lg bg-rose-100 sm:h-32">

                      <Image
                        src={sponsor.image}
                        alt={sponsor.name}
                        fill
                        unoptimized
                        sizes="270px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-transparent to-transparent" />

                      <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-red-600">
                        Official Partner
                      </span>

                      <span className="absolute bottom-2 left-2 right-9 text-left text-sm font-bold leading-tight text-white">
                        {sponsor.name}
                      </span>

                      <span className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
                        <ArrowUpRight size={13} />
                      </span>
                    </div>

                    {/* Details */}
                    {/* <div className="flex items-center justify-between gap-2 px-2 py-2">
                      <p className="text-[10px] font-medium text-slate-500">
                        {sponsor.description}
                      </p>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    </div> */}

                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;



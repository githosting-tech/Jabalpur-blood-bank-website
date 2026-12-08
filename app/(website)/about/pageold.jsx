
// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Heart,
//   Droplet,
//   ShieldCheck,
//   Users,
//   Activity,
//   Clock,
//   Target,
//   Eye,
//   ArrowRight,
//   CheckCircle2,
//   Hospital,
//   HandHeart,
// } from "lucide-react";

// const Aboutpage = () => {
//   const reduceMotion = useReducedMotion();

//   const fadeUp = {
//     hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6 },
//     },
//   };

//   const stats = [
//     { number: "10K+", label: "Registered Donors", icon: Users },
//     { number: "25K+", label: "Lives Supported", icon: Heart },
//     { number: "50+", label: "Hospital Partners", icon: Hospital },
//     { number: "24/7", label: "Emergency Support", icon: Clock },
//   ];

//   const features = [
//     {
//       icon: ShieldCheck,
//       title: "Safe Blood Supply",
//       description:
//         "Every donation follows proper screening, testing and safety procedures.",
//     },
//     {
//       icon: Clock,
//       title: "24/7 Availability",
//       description:
//         "We work to support hospitals and patients with emergency blood requirements.",
//     },
//     {
//       icon: Heart,
//       title: "Save Lives",
//       description:
//         "Every blood donation can make a meaningful difference in someone's life.",
//     },
//     {
//       icon: Activity,
//       title: "Quality Testing",
//       description:
//         "Blood components are carefully tested and processed before distribution.",
//     },
//   ];

//   const process = [
//     {
//       number: "01",
//       title: "Register",
//       description: "Register as a blood donor with your basic information.",
//     },
//     {
//       number: "02",
//       title: "Health Check",
//       description: "Complete the required health screening before donation.",
//     },
//     {
//       number: "03",
//       title: "Donate Blood",
//       description: "Donate blood safely with assistance from trained staff.",
//     },
//     {
//       number: "04",
//       title: "Save Lives",
//       description: "Your donation can help patients who need blood.",
//     },
//   ];

//   return (
//     <main className="overflow-hidden bg-white text-slate-800">

//       {/* HERO SECTION */}
//       <section className="relative isolate overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600">
//         <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-400/20 blur-3xl" />
//         <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-rose-300/20 blur-3xl" />

//         <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-24">

//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//           >
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-red-100">
//               <Heart size={15} />
//               ABOUT OUR BLOOD BANK
//             </span>

//             <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
//               Every Drop of Blood
//               <span className="block text-red-200">
//                 Can Save a Life.
//               </span>
//             </h1>

//             <p className="mt-5 max-w-xl text-sm leading-7 text-red-100 md:text-base">
//               We are committed to connecting blood donors with patients in
//               need. Our mission is to make safe blood accessible, available
//               and affordable for everyone.
//             </p>

//             <div className="mt-8 flex flex-wrap gap-3">
//               <Link
//                 href="/donate-blood"
//                 className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-red-700 shadow-lg transition hover:-translate-y-1 hover:bg-red-50"
//               >
//                 Become a Donor <ArrowRight size={17} />
//               </Link>

//               <Link
//                 href="/contact"
//                 className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
//               >
//                 Contact Us
//               </Link>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8 }}
//             className="relative mx-auto w-full max-w-md"
//           >
//             <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-md">
//               <div className="rounded-2xl bg-white p-7 text-center">
//                 <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
//                   <Droplet size={58} className="fill-red-600 text-red-600" />
//                 </div>

//                 <h2 className="mt-6 text-2xl font-extrabold text-slate-800">
//                   Donate Blood
//                 </h2>

//                 <p className="mt-2 text-sm leading-6 text-slate-500">
//                   Be someone's reason to smile. Your little contribution
//                   can make a big difference.
//                 </p>

//                 <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
//                   <Heart size={17} className="fill-red-600" />
//                   Give Blood. Give Life.
//                 </div>
//               </div>
//             </div>

//             <div className="absolute -bottom-5 -left-5 rounded-xl bg-white px-5 py-3 shadow-xl">
//               <p className="text-xs font-medium text-slate-500">
//                 Together We Can
//               </p>
//               <p className="text-lg font-extrabold text-red-600">
//                 Save Lives ❤️
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 md:px-8">
//         <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl md:grid-cols-4">
//           {stats.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <div
//                 key={index}
//                 className="border-b border-r border-slate-100 p-5 text-center transition hover:bg-red-50/50 md:border-b-0"
//               >
//                 <Icon className="mx-auto text-red-600" size={25} />
//                 <h3 className="mt-2 text-2xl font-extrabold text-slate-800">
//                   {item.number}
//                 </h3>
//                 <p className="mt-1 text-xs font-medium text-slate-500">
//                   {item.label}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* OUR STORY */}
//       <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8">

//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           variants={fadeUp}
//           className="relative"
//         >
//           <div className="overflow-hidden rounded-3xl bg-red-50 p-4">
//             <img
//               src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900"
//               alt="Blood donation"
//               className="h-80 w-full rounded-2xl object-cover md:h-96"
//             />
//           </div>

//           <div className="absolute -bottom-5 -right-3 rounded-2xl bg-red-600 p-5 text-white shadow-xl md:right-0">
//             <Heart size={27} />
//             <p className="mt-2 text-lg font-extrabold">One Donation</p>
//             <p className="text-xs text-red-100">Can Help Save Lives</p>
//           </div>
//         </motion.div>

//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           variants={fadeUp}
//         >
//           <span className="text-xs font-bold uppercase tracking-[3px] text-red-600">
//             Who We Are
//           </span>

//           <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
//             Working Together to
//             <span className="text-red-600"> Save Lives</span>
//           </h2>

//           <p className="mt-5 text-sm leading-7 text-slate-500">
//             Our blood bank is dedicated to providing a reliable and safe
//             blood supply to patients during medical emergencies, surgeries
//             and other critical treatments.
//           </p>

//           <p className="mt-4 text-sm leading-7 text-slate-500">
//             We believe that every donor is a hero. By building a strong
//             network of voluntary blood donors and healthcare partners,
//             we aim to make blood donation simple, accessible and impactful.
//           </p>

//           <div className="mt-7 space-y-4">
//             {[
//               "Voluntary blood donation awareness",
//               "Safe blood collection and testing",
//               "Reliable hospital coordination",
//               "Dedicated emergency support",
//             ].map((item, index) => (
//               <div key={index} className="flex items-center gap-3">
//                 <CheckCircle2
//                   size={19}
//                   className="shrink-0 text-red-600"
//                 />
//                 <span className="text-sm font-semibold text-slate-700">
//                   {item}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       {/* MISSION VISION */}
//       <section className="bg-slate-50 py-20">
//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           <div className="mx-auto mb-12 max-w-2xl text-center">
//             <span className="text-xs font-bold uppercase tracking-[3px] text-red-600">
//               Our Purpose
//             </span>
//             <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
//               Mission & Vision
//             </h2>
//             <p className="mt-3 text-sm leading-6 text-slate-500">
//               Our commitment is driven by compassion, trust and the
//               belief that every life matters.
//             </p>
//           </div>

//           <div className="grid gap-6 md:grid-cols-2">
//             <div className="group rounded-2xl border border-red-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
//                 <Target size={28} />
//               </div>

//               <h3 className="mt-6 text-xl font-extrabold text-slate-800">
//                 Our Mission
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-slate-500">
//                 To ensure safe and timely access to quality blood and
//                 blood components through voluntary donation, proper
//                 testing and efficient healthcare coordination.
//               </p>
//             </div>

//             <div className="group rounded-2xl border border-red-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
//                 <Eye size={28} />
//               </div>

//               <h3 className="mt-6 text-xl font-extrabold text-slate-800">
//                 Our Vision
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-slate-500">
//                 To create a community where no patient suffers due to
//                 a shortage of blood and every eligible donor is
//                 encouraged to contribute.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* WHY CHOOSE US */}
//       <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
//         <div className="mb-12 text-center">
//           <span className="text-xs font-bold uppercase tracking-[3px] text-red-600">
//             Why Choose Us
//           </span>

//           <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
//             Our Commitment to You
//           </h2>

//           <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
//             We focus on quality, safety and compassionate service
//             at every step.
//           </p>
//         </div>

//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {features.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <motion.div
//                 key={index}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 variants={fadeUp}
//                 className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:border-red-200 hover:shadow-xl"
//               >
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
//                   <Icon size={24} />
//                 </div>

//                 <h3 className="mt-5 text-base font-extrabold text-slate-800">
//                   {item.title}
//                 </h3>

//                 <p className="mt-3 text-xs leading-6 text-slate-500">
//                   {item.description}
//                 </p>
//               </motion.div>
//             );
//           })}
//         </div>
//       </section>

//       {/* DONATION PROCESS */}
//       <section className="bg-gradient-to-br from-red-950 via-red-900 to-red-700 py-20 text-white">
//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           <div className="mb-12 text-center">
//             <span className="text-xs font-bold uppercase tracking-[3px] text-red-200">
//               Simple Process
//             </span>

//             <h2 className="mt-3 text-3xl font-extrabold">
//               How Blood Donation Works
//             </h2>

//             <p className="mt-3 text-sm text-red-100">
//               Four simple steps towards making a difference.
//             </p>
//           </div>

//           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//             {process.map((item, index) => (
//               <div key={index} className="relative text-center">
//                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-extrabold text-white">
//                   {item.number}
//                 </div>

//                 <h3 className="mt-5 text-lg font-bold">
//                   {item.title}
//                 </h3>

//                 <p className="mt-2 text-xs leading-6 text-red-100">
//                   {item.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="px-5 py-20">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl bg-red-50 p-8 text-center md:flex-row md:px-14 md:py-12 md:text-left">
//           <div>
//             <div className="flex items-center justify-center gap-2 text-red-600 md:justify-start">
//               <HandHeart size={22} />
//               <span className="text-xs font-bold uppercase tracking-widest">
//                 Be a Hero
//               </span>
//             </div>

//             <h2 className="mt-3 text-2xl font-extrabold text-slate-900 md:text-3xl">
//               Your Blood Can Give Someone a Future.
//             </h2>

//             <p className="mt-3 text-sm text-slate-500">
//               Become a voluntary blood donor and help save lives.
//             </p>
//           </div>

//           <Link
//             href="/donate-blood"
//             className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:-translate-y-1 hover:bg-red-700"
//           >
//             Donate Blood Now <ArrowRight size={18} />
//           </Link>
//         </div>
//       </section>

//     </main>
//   );
// };

// export default Aboutpage;




"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Droplet,
  ShieldCheck,
  Users,
  Target,
  Eye,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const Aboutpage = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "Safe Blood",
      desc: "Proper screening and testing for safe blood supply.",
    },
    {
      icon: Heart,
      title: "Save Lives",
      desc: "Every donation can make a difference in someone's life.",
    },
    {
      icon: Users,
      title: "Trusted Donors",
      desc: "Connecting voluntary donors with people in need.",
    },
  ];

  return (
    <main className="bg-white text-slate-800">

      {/* HERO */}
      <section className="bg-gradient-to-r from-red-50 to-rose-100">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <span className="rounded-full bg-red-100 px-4 py-2 text-xs font-bold text-red-600">
              ABOUT OUR BLOOD BANK
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Donate Blood,
              <span className="block text-red-600">
                Save Someone's Life.
              </span>
            </h1>

            <p className="mt-5 text-sm leading-7 text-slate-600 md:text-base">
              We are dedicated to providing safe and reliable blood
              services. Our mission is to connect blood donors with
              patients and help save precious lives.
            </p>

            <Link
              href="/donate-blood"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-700"
            >
              Become a Donor <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900"
            alt="Blood donation"
            className="h-72 w-full rounded-2xl object-cover shadow-lg md:h-96"
          />

          <div className="absolute -bottom-5 right-4 rounded-xl bg-red-600 px-5 py-4 text-white shadow-lg">
            <Heart size={24} />
            <p className="mt-1 text-lg font-bold">Give Blood</p>
            <p className="text-xs text-red-100">Give Life</p>
          </div>
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-red-600">
            Who We Are
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Making Every Drop
            <span className="text-red-600"> Count</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            Our blood bank is committed to helping patients by
            maintaining a safe and dependable blood supply.
            We work with voluntary donors, hospitals and healthcare
            professionals to make blood available when it is needed.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            We believe that blood donation is one of the simplest
            ways to make a meaningful difference in someone's life.
          </p>

          <div className="mt-6 space-y-3">
            {[
              "Safe blood collection and testing",
              "Dedicated donor support",
              "Hospital coordination",
              "Emergency blood assistance",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="shrink-0 text-red-600" />
                <span className="text-sm font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-red-50/70 py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              Our Purpose
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Mission & Vision
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-red-100 bg-white p-7 transition hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <Target size={25} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Our Mission
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                To provide safe, quality and timely blood services
                while encouraging voluntary blood donation and
                supporting patients in need.
              </p>
            </div>

            <div className="rounded-2xl border border-red-100 bg-white p-7 transition hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <Eye size={25} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                To build a community where safe blood is accessible
                to everyone and no patient suffers due to a shortage
                of blood.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">

        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-red-600">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Our Commitment
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-100 bg-white p-6 text-center transition hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <Icon size={26} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl bg-red-600 px-7 py-10 text-center md:flex-row md:px-12 md:text-left">

          <div>
            <h2 className="text-2xl font-bold text-white">
              Be a Hero. Donate Blood.
            </h2>
            <p className="mt-2 text-sm text-red-100">
              Your one donation can help save someone's life.
            </p>
          </div>

          <Link
            href="/donate-blood"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
          >
            Donate Now <ArrowRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default Aboutpage;


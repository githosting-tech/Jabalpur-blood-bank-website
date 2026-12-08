
// "use client";

// import React from "react";
// import Link from "next/link";
// import {
//   Droplet,
//   Heart,
//   HeartPulse,
//   Users,
//   Hospital,
//   Activity,
//   Search,
//   FileText,
//   ArrowRight,
//   Menu,
//   UserRound,
//   ShieldCheck,
//   HandHeart,
//   Info,
//   ChevronDown,
// } from "lucide-react";

// const Homepage = () => {
//   const stats = [
//     { icon: Users, number: "10,000+", label: "Registered Donors" },
//     { icon: Droplet, number: "50,000+", label: "Units Collected" },
//     { icon: HeartPulse, number: "25,000+", label: "Patients Helped" },
//     { icon: Hospital, number: "100+", label: "Partner Hospitals" },
//   ];

//   const services = [
//     {
//       icon: Droplet,
//       title: "Blood Donation",
//       description: "Donate blood and become a hero.",
//       color: "bg-red-500",
//       image: "/images/donation.jpg",
//       link: "/donate",
//     },
//     {
//       icon: Search,
//       title: "Find Blood",
//       description: "Search for blood near you.",
//       color: "bg-blue-500",
//       image: "/images/find-blood.jpg",
//       link: "/find-blood",
//     },
//     {
//       icon: HeartPulse,
//       title: "Blood Request",
//       description: "Request blood for your loved ones.",
//       color: "bg-emerald-500",
//       image: "/images/request.jpg",
//       link: "/blood-request",
//     },
//     {
//       icon: FileText,
//       title: "View Reports",
//       description: "Check donation and request reports.",
//       color: "bg-violet-500",
//       image: "/images/reports.jpg",
//       link: "/reports",
//     },
//   ];

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#f7f8ff] text-[#101d43]">

//       {/* Navbar */}
//       <nav className="relative z-20 flex items-center justify-between bg-white px-5 py-4 shadow-sm md:px-10 lg:px-16">

//         <Link href="/" className="flex items-center gap-3">
//           <div className="relative flex h-14 w-14 items-center justify-center rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-gradient-to-br from-red-400 to-red-700 text-white shadow-lg shadow-red-200">
//             <Droplet size={32} fill="white" />
//             <span className="absolute text-2xl font-black">+</span>
//           </div>

//           <div>
//             <h2 className="text-2xl font-extrabold leading-6">
//               <span className="text-red-600">Blood Bank</span>
//             </h2>
//             <p className="mt-1 text-xs text-slate-500">
//               Donate Blood... Save Lives.
//             </p>
//           </div>
//         </Link>

//         <div className="hidden items-center gap-7 lg:flex">
//           <Link href="/" className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white">
//             Home
//           </Link>
//           <Link href="/about" className="flex items-center gap-2 text-sm font-semibold hover:text-red-600">
//             <Info size={16} /> About Us
//           </Link>
//           <Link href="/services" className="flex items-center gap-2 text-sm font-semibold hover:text-red-600">
//             <Droplet size={16} /> Services <ChevronDown size={14} />
//           </Link>
//           <Link href="/donors" className="flex items-center gap-2 text-sm font-semibold hover:text-red-600">
//             <Users size={16} /> Donors
//           </Link>
//           <Link href="/reports" className="flex items-center gap-2 text-sm font-semibold hover:text-red-600">
//             <Activity size={16} /> Reports
//           </Link>
//           <Link href="/contact" className="text-sm font-semibold hover:text-red-600">
//             Contact Us
//           </Link>
//         </div>

//         <div className="flex items-center gap-3">
//           <Link href="/login" className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 sm:flex">
//             <UserRound size={18} /> Login
//           </Link>

//           <button className="rounded-xl bg-red-50 p-3 text-red-600 lg:hidden" aria-label="Menu">
//             <Menu size={23} />
//           </button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="relative grid items-center gap-10 bg-gradient-to-br from-white via-[#f4f6ff] to-blue-100 px-6 py-16 md:px-12 lg:min-h-[540px] lg:grid-cols-2 lg:px-20">

//         <div className="relative z-10">
//           <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-600">
//             <Heart size={16} fill="currentColor" />
//             Every Drop Counts
//           </div>

//           <h1 className="text-5xl font-black leading-[1.1] tracking-tight md:text-7xl">
//             Give Blood
//             <span className="block text-red-600">Save Lives</span>
//           </h1>

//           <div className="mt-5 h-1.5 w-48 -rotate-2 rounded-full bg-red-600" />

//           <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 md:text-lg">
//             A small act of kindness can make a big difference.
//             Your one donation can save someone's life.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-4">
//             <Link href="/donate" className="flex items-center gap-3 rounded-full bg-gradient-to-r from-red-500 to-red-700 px-7 py-4 font-bold text-white shadow-xl shadow-red-200 transition hover:-translate-y-1">
//               <Droplet size={20} fill="white" />
//               Donate Now
//               <ArrowRight size={18} />
//             </Link>

//             <Link href="/about" className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 font-bold text-slate-800 transition hover:border-red-500 hover:text-red-600">
//               <Info size={18} />
//               Learn More
//             </Link>
//           </div>

//           <div className="mt-7 flex items-center gap-2 text-sm text-slate-500">
//             <ShieldCheck size={19} className="text-emerald-500" />
//             Safe Donation • Trusted Healthcare
//           </div>
//         </div>

//         {/* 3D Blood Illustration */}
//         <div className="relative mx-auto flex h-[400px] w-full max-w-xl items-center justify-center md:h-[470px]">

//           <div className="absolute h-72 w-72 rounded-full bg-red-200/50 blur-3xl" />

//           {/* Blood Drop */}
//           <div className="absolute left-[5%] top-[22%] flex h-56 w-48 items-center justify-center rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-gradient-to-br from-red-400 via-red-600 to-red-900 shadow-[inset_-15px_-15px_30px_#800014,inset_10px_10px_25px_#ffffff80,15px_25px_35px_#b9002845] transition hover:scale-105">
//             <span className="absolute left-8 top-10 h-20 w-5 rotate-12 rounded-full bg-white/40 blur-sm" />
//             <span className="text-7xl font-black text-white drop-shadow-lg">+</span>
//           </div>

//           {/* Blood Bag */}
//           <div className="absolute right-[15%] top-[15%] h-[285px] w-40 rotate-3 rounded-[25px_25px_30px_30px] border-4 border-white bg-gradient-to-br from-white/90 to-blue-100/60 shadow-[15px_20px_35px_#1e386e30]">
//             <div className="absolute -top-7 left-14 h-8 w-8 rounded-t-lg border-4 border-white bg-blue-100" />
//             <div className="absolute -top-12 left-[68px] h-10 w-3 rounded-t-full border-4 border-red-500" />

//             <div className="absolute bottom-2 left-2 right-2 h-[68%] rounded-xl bg-gradient-to-br from-red-400 via-red-600 to-red-900 shadow-inner">
//               <div className="absolute left-3 top-5 h-16 w-3 rounded-full bg-white/30 blur-sm" />
//             </div>

//             <div className="absolute left-3 right-3 top-[90px] rounded-lg bg-white p-3 text-center shadow-lg">
//               <h2 className="text-5xl font-black text-slate-900">A+</h2>
//               <p className="text-sm font-bold">Blood Type</p>
//               <p className="mt-1 text-[8px] text-slate-400">BLOOD BANK</p>
//             </div>
//           </div>

//           {/* Floating Heart */}
//           <div className="absolute bottom-[12%] right-[2%] animate-bounce text-red-600 drop-shadow-xl">
//             <Heart size={90} fill="currentColor" />
//             <span className="absolute inset-0 flex items-center justify-center text-4xl font-black text-white">+</span>
//           </div>

//           <div className="absolute bottom-[7%] left-[17%] flex rotate-[-5deg] items-center gap-2 rounded-xl bg-white px-5 py-4 text-sm font-bold shadow-xl">
//             <Heart size={20} fill="#e90016" className="text-red-600" />
//             Be a Blood Donor
//           </div>

//           <div className="absolute right-0 top-0 text-center font-serif text-xl italic text-[#101d43] md:text-2xl">
//             Together We Can
//             <strong className="block text-red-600">Save Lives!</strong>
//             <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-red-500" />
//           </div>
//         </div>
//       </section>

//       {/* Statistics */}
//       <section className="relative z-10 mx-5 -mt-5 grid grid-cols-2 gap-5 rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/70 md:mx-10 md:grid-cols-4 md:px-8 lg:mx-16">

//         {stats.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <div key={index} className="flex items-center justify-center gap-3 border-slate-100 md:border-r last:border-none">
//               <Icon size={35} className="shrink-0 text-red-600" />
//               <div>
//                 <h3 className="text-xl font-extrabold text-red-600 md:text-2xl">{item.number}</h3>
//                 <p className="text-xs text-slate-500 md:text-sm">{item.label}</p>
//               </div>
//             </div>
//           );
//         })}
//       </section>

//       {/* Services */}
//       <section className="px-5 py-20 md:px-12 lg:px-20">

//         <div className="mb-12 text-center">
//           <span className="text-xs font-extrabold tracking-[3px] text-red-600">
//             OUR SERVICES
//           </span>
//           <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
//             How Can We Help You?
//           </h2>
//           <p className="mt-3 text-sm text-slate-500">
//             Making blood donation and blood availability easier for everyone.
//           </p>
//         </div>

//         <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
//           {services.map((service, index) => {
//             const Icon = service.icon;

//             return (
//               <div key={index} className="group relative min-h-[210px] overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

//                 <div className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full ${service.color} text-white shadow-lg`}>
//                   <Icon size={24} />
//                 </div>

//                 <div className="relative z-10 mt-5 max-w-[70%]">
//                   <h3 className="text-lg font-extrabold">{service.title}</h3>
//                   <p className="mt-2 text-sm leading-6 text-slate-500">
//                     {service.description}
//                   </p>
//                   <Link href={service.link} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-red-600">
//                     Explore <ArrowRight size={16} className="transition group-hover:translate-x-1" />
//                   </Link>
//                 </div>

//                 <div className="absolute bottom-0 right-0 h-full w-[45%]">
//                   <img
//                     src={service.image}
//                     alt={service.title}
//                     className="h-full w-full object-cover opacity-30 transition duration-500 group-hover:scale-110 group-hover:opacity-50"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-r from-white via-white/30 to-transparent" />
//                 </div>

//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* About Banner */}
//       <section className="mx-5 mb-16 flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-r from-red-50 to-blue-50 p-8 md:mx-12 md:flex-row md:p-12 lg:mx-20">

//         <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white text-red-600 shadow-lg">
//           <HandHeart size={55} />
//         </div>

//         <div className="flex-1 text-center md:text-left">
//           <span className="text-xs font-extrabold tracking-widest text-red-600">
//             BE A LIFESAVER
//           </span>
//           <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
//             Your Blood Can Give Someone Another Tomorrow.
//           </h2>
//           <p className="mt-3 text-sm leading-6 text-slate-500">
//             Join our blood donor community and help patients get
//             the blood they need at the right time.
//           </p>
//         </div>

//         <Link href="/donate" className="flex shrink-0 items-center gap-2 rounded-full bg-red-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700">
//           Become a Donor <ArrowRight size={18} />
//         </Link>
//       </section>

//       {/* Footer */}
//       <footer className="bg-[#101d43] px-6 py-10 text-center text-white">
//         <div className="flex items-center justify-center gap-2 text-xl font-extrabold">
//           <Droplet size={28} fill="#ef3340" className="text-red-500" />
//           Blood Bank
//         </div>

//         <p className="mt-3 text-sm text-slate-300">
//           Donate Blood. Save Lives. Make a Difference.
//         </p>

//         <div className="mt-7 border-t border-white/10 pt-5 text-xs text-slate-400">
//           © 2026 Blood Bank. All Rights Reserved.
//         </div>
//       </footer>

//     </main>
//   );
// };

// export default Homepage;

import React from 'react'
import Navbar from './../../components/Navbar'
import Hero from './../../components/website/Hero'


const Homepage = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>

    </div>
  )
}

export default Homepage

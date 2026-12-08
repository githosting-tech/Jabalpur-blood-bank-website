
// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

// const campaigns = [
//   {
//     title: "Community Blood Donation Camp",
//     date: "15 December 2026",
//     location: "Jabalpur, Madhya Pradesh",
//     image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900&q=85",
//     tag: "Upcoming",
//   },
//   {
//     title: "Donate Blood, Save Lives",
//     date: "22 December 2026",
//     location: "Community Health Centre",
//     image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85",
//     tag: "Registration Open",
//   },
// ];

// export default function DonationCampaign() {
//   return (
//     <section className="bg-white py-14 sm:py-16">
//       <div className="mx-auto max-w-7xl px-4">
//         <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
//           <div>
//             <span className="text-xs font-bold uppercase tracking-widest text-red-600">Our Events</span>
//             <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Donation Campaigns</h2>
//             <p className="mt-2 text-sm text-slate-500">Join our upcoming blood donation drives.</p>
//           </div>
//           <a href="/campaigns" className="flex items-center gap-2 text-sm font-semibold text-red-600">
//             All Campaigns <ArrowRight size={16} />
//           </a>
//         </div>

//         <div className="grid gap-5 md:grid-cols-2">
//           {campaigns.map((item, i) => (
//             <motion.div
//               key={item.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
//             >
//               <div className="relative h-52 overflow-hidden">
//                 <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
//                 <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">{item.tag}</span>
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
//                 <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
//                   <span className="flex items-center gap-2"><CalendarDays size={15} className="text-red-600" />{item.date}</span>
//                   <span className="flex items-center gap-2"><MapPin size={15} className="text-red-600" />{item.location}</span>
//                 </div>
//                 <a href="/campaigns" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-600">
//                   Join Campaign <ArrowRight size={16} />
//                 </a>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Microscope, Clock, HeartPulse, ArrowRight } from "lucide-react";

// ==========================================
// 1. WHY CHOOSE US COMPONENT
// ==========================================
const features = [
  { icon: ShieldCheck, title: "Safe & Quality", desc: "Blood" },
  { icon: Microscope, title: "Advanced", desc: "Testing" },
  { icon: Clock, title: "24x7", desc: "Service" },
  { icon: HeartPulse, title: "Dedicated", desc: "Medical Team" },
];

function WhyChooseUs() {
  return (
    <section className="bg-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          
          {/* Left Side: Features Grid (6 cols equivalent) */}
          <div className="w-full lg:w-1/2">
            {/* Heading */}
            <div className="mb-8 flex items-center justify-center gap-4 lg:justify-start">
              <div className="hidden h-[2px] w-12 bg-red-200 lg:block"></div>
              <h2 className="text-2xl font-bold text-red-600 sm:text-3xl">Why Choose Us?</h2>
              <div className="hidden h-[2px] w-12 bg-red-200 lg:block"></div>
            </div>

            {/* 4 Icons Grid */}
            <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-4">
              {features.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-[#FDECEE] text-red-600 shadow-sm">
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-slate-900 sm:text-base leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-800">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Image (6 cols equivalent) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="relative h-[250px] w-full overflow-hidden rounded-2xl shadow-md sm:h-[300px]">
              <img
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=900&q=85"
                alt="Lab Technician"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// ==========================================
// 2. BLOOD DONATION CAMPAIGN BANNER COMPONENT
// ==========================================
function DonationCampaignBanner() {
  return (
    <section className="bg-white pb-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* 6x6 Grid Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 overflow-hidden rounded-2xl shadow-sm md:grid-cols-12"
        >
          {/* Left Side: Image (6 Columns) */}
          <div className="relative h-64 w-full md:col-span-6 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900&q=85"
              alt="Blood Donation Camp"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Side: Content (6 Columns) */}
          <div className="relative flex w-full flex-col justify-center bg-[#FCE8EB] p-8 md:col-span-6 md:p-12 lg:p-16">
            
            {/* Heart & ECG Line SVG */}
            <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 opacity-50 lg:block">
              <svg width="180" height="100" viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 50H40L50 20L65 80L80 40L95 50H120" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M130 60C130 60 160 40 160 25C160 15 150 5 140 5C135 5 132 8 130 10C128 8 125 5 120 5C110 5 100 15 100 25C100 40 130 60 130 60Z" stroke="#dc2626" strokeWidth="3" fill="none"/>
              </svg>
            </div>

            {/* Text Content */}
            <div className="relative z-10 max-w-md">
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl lg:text-4xl">
                Blood Donation <span className="text-red-600">Campaign</span>
              </h2>
              <p className="mt-4 text-sm font-semibold text-slate-800 sm:text-base leading-relaxed">
                Join our donation drive and <br className="hidden sm:block" />
                be a hero in someone's life.
              </p>
              
              <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-3 text-sm font-bold text-white shadow-md transition hover:bg-red-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2">
                Join Campaign
                <ArrowRight size={18} />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// 3. MAIN PAGE / PARENT COMPONENT
// ==========================================
export default function CombinedSections() {
  return (
    <main className="min-h-screen bg-white">
      <WhyChooseUs />
      <DonationCampaignBanner />
    </main>
  );
}
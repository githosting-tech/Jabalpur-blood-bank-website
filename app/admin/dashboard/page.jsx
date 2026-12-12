
// "use client";

// import React from "react";
// import {
//   Users,
//   Droplet,
//   CalendarDays,
//   Images,
//   TrendingUp,
//   TrendingDown,
//   ArrowUpRight,
//   Clock,
//   MapPin,
//   HeartPulse,
//   Activity,
//   Plus,
//   Eye,
// } from "lucide-react";

// import Link from "next/link";

// const Dashboardpage = () => {
//   // DASHBOARD STATISTICS
//   const stats = [
//     {
//       title: "Total Donors",
//       value: "1,250",
//       change: "+12.5%",
//       positive: true,
//       description: "Compared to last month",
//       icon: Users,
//       color: "red",
//       link: "/admin/donors",
//     },
//     {
//       title: "Blood Units",
//       value: "486",
//       change: "+8.2%",
//       positive: true,
//       description: "Available blood units",
//       icon: Droplet,
//       color: "rose",
//       link: "/admin/blood-availability",
//     },
//     {
//       title: "Donation Camps",
//       value: "24",
//       change: "+4.3%",
//       positive: true,
//       description: "Total organized camps",
//       icon: CalendarDays,
//       color: "orange",
//       link: "/admin/donation-camps",
//     },
//     {
//       title: "Gallery Images",
//       value: "156",
//       change: "+6.8%",
//       positive: true,
//       description: "Published gallery images",
//       icon: Images,
//       color: "purple",
//       link: "/admin/gallery",
//     },
//   ];

//   // BLOOD GROUP DATA
//   const bloodGroups = [
//     { group: "A+", units: 24, status: "Available" },
//     { group: "A-", units: 8, status: "Low Stock" },
//     { group: "B+", units: 32, status: "Available" },
//     { group: "B-", units: 5, status: "Critical" },
//     { group: "AB+", units: 18, status: "Available" },
//     { group: "AB-", units: 3, status: "Critical" },
//     { group: "O+", units: 42, status: "Available" },
//     { group: "O-", units: 12, status: "Low Stock" },
//   ];

//   // RECENT DONORS
//   const recentDonors = [
//     {
//       id: 1,
//       name: "Amit Verma",
//       blood: "A+",
//       city: "Jabalpur",
//       date: "10 Dec 2026",
//       status: "Verified",
//     },
//     {
//       id: 2,
//       name: "Rahul Sharma",
//       blood: "O+",
//       city: "Jabalpur",
//       date: "09 Dec 2026",
//       status: "Pending",
//     },
//     {
//       id: 3,
//       name: "Priya Patel",
//       blood: "B+",
//       city: "Jabalpur",
//       date: "08 Dec 2026",
//       status: "Verified",
//     },
//     {
//       id: 4,
//       name: "Ankit Singh",
//       blood: "AB+",
//       city: "Jabalpur",
//       date: "07 Dec 2026",
//       status: "Verified",
//     },
//   ];

//   // UPCOMING CAMPS
//   const upcomingCamps = [
//     {
//       id: 1,
//       title: "Mega Blood Donation Camp",
//       location: "Civil Lines, Jabalpur",
//       date: "15 Dec 2026",
//       time: "10:00 AM",
//       donors: 100,
//     },
//     {
//       id: 2,
//       title: "Community Blood Donation",
//       location: "Vijay Nagar, Jabalpur",
//       date: "20 Dec 2026",
//       time: "11:00 AM",
//       donors: 75,
//     },
//   ];

//   const getBloodStatus = (status) => {
//     if (status === "Available") {
//       return "bg-green-50 text-green-600";
//     }

//     if (status === "Low Stock") {
//       return "bg-orange-50 text-orange-600";
//     }

//     return "bg-red-50 text-red-600";
//   };

//   const getStockWidth = (units) => {
//     return `${Math.min((units / 50) * 100, 100)}%`;
//   };

//   return (
//     <div className="min-h-screen space-y-6 bg-gray-50/70 p-2 sm:p-6">

//       {/* HEADER */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
//             Dashboard Overview
//           </h1>
//           <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//             Welcome back! Here is your blood bank overview.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <Link
//             href="/admin/donors"
//             className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
//           >
//             <Users size={16} />
//             View Donors
//           </Link>

//           <Link
//             href="/admin/donation-camps"
//             className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5"
//           >
//             <Plus size={16} />
//             Add Camp
//           </Link>
//         </div>
//       </div>

//       {/* WELCOME BANNER */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 p-5 text-white shadow-lg shadow-red-100 sm:p-7">
//         <div className="relative z-10 max-w-xl">
//           <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[10px] font-semibold">
//             <HeartPulse size={13} />
//             JABALPUR BLOOD BANK
//           </div>

//           <h2 className="text-xl font-bold sm:text-2xl">
//             Every Drop Can Save a Life!
//           </h2>

//           <p className="mt-2 text-xs leading-6 text-red-50 sm:text-sm">
//             Manage donors, monitor blood availability and organize
//             donation campaigns from one place.
//           </p>

//           <Link
//             href="/admin/donors"
//             className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50"
//           >
//             Manage Donors
//             <ArrowUpRight size={15} />
//           </Link>
//         </div>

//         <Droplet
//           size={170}
//           className="absolute -right-5 -top-8 rotate-12 text-white/10"
//         />
//         <HeartPulse
//           size={100}
//           className="absolute bottom-0 right-32 text-white/10"
//         />
//       </div>

//       {/* STATISTICS */}
//       <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
//         {stats.map((item) => {
//           const Icon = item.icon;

//           return (
//             <Link
//               href={item.link}
//               key={item.title}
//               className="group rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-md sm:p-5"
//             >
//               <div className="flex items-center justify-between">
//                 <div
//                   className={`flex h-10 w-10 items-center justify-center rounded-xl ${
//                     item.color === "red"
//                       ? "bg-red-50 text-red-600"
//                       : item.color === "rose"
//                       ? "bg-rose-50 text-rose-600"
//                       : item.color === "orange"
//                       ? "bg-orange-50 text-orange-600"
//                       : "bg-purple-50 text-purple-600"
//                   }`}
//                 >
//                   <Icon size={20} />
//                 </div>

//                 <ArrowUpRight
//                   size={17}
//                   className="text-gray-300 transition group-hover:text-red-500"
//                 />
//               </div>

//               <p className="mt-4 text-xs font-medium text-gray-500">
//                 {item.title}
//               </p>

//               <div className="mt-1 flex flex-wrap items-center gap-2">
//                 <h3 className="text-2xl font-bold text-gray-800">
//                   {item.value}
//                 </h3>

//                 <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
//                   <TrendingUp size={12} />
//                   {item.change}
//                 </span>
//               </div>

//               <p className="mt-2 text-[10px] text-gray-400">
//                 {item.description}
//               </p>
//             </Link>
//           );
//         })}
//       </div>

//       {/* BLOOD STOCK + QUICK SUMMARY */}
//       <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

//         {/* BLOOD AVAILABILITY */}
//         <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5 xl:col-span-2">
//           <div className="mb-5 flex items-center justify-between">
//             <div>
//               <h2 className="text-base font-bold text-gray-800">
//                 Blood Group Availability
//               </h2>
//               <p className="mt-1 text-xs text-gray-400">
//                 Current available blood stock
//               </p>
//             </div>

//             <Link
//               href="/admin/blood-availability"
//               className="text-xs font-bold text-red-600 hover:text-red-700"
//             >
//               View All
//             </Link>
//           </div>

//           <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//             {bloodGroups.map((blood) => (
//               <div
//                 key={blood.group}
//                 className="rounded-xl border border-gray-100 bg-gray-50/70 p-3 transition hover:border-red-200 hover:bg-red-50/40"
//               >
//                 <div className="flex items-center justify-between">
//                   <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-sm font-bold text-red-600">
//                     {blood.group}
//                   </span>

//                   <Droplet
//                     size={17}
//                     className="text-red-400"
//                   />
//                 </div>

//                 <h3 className="mt-3 text-xl font-bold text-gray-800">
//                   {blood.units}
//                   <span className="ml-1 text-[10px] font-medium text-gray-400">
//                     Units
//                   </span>
//                 </h3>

//                 <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-200">
//                   <div
//                     className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-500"
//                     style={{ width: getStockWidth(blood.units) }}
//                   />
//                 </div>

//                 <span
//                   className={`mt-2 inline-flex rounded-full px-2 py-1 text-[9px] font-bold ${getBloodStatus(
//                     blood.status
//                   )}`}
//                 >
//                   {blood.status}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* QUICK SUMMARY */}
//         <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
//           <h2 className="text-base font-bold text-gray-800">
//             Quick Summary
//           </h2>

//           <p className="mt-1 text-xs text-gray-400">
//             Blood bank activity overview
//           </p>

//           <div className="mt-5 space-y-5">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
//                   <CheckCircleIcon />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-gray-700">
//                     Successful Donations
//                   </p>
//                   <p className="text-[10px] text-gray-400">
//                     This month
//                   </p>
//                 </div>
//               </div>
//               <span className="text-lg font-bold text-gray-800">
//                 86
//               </span>
//             </div>

//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
//                   <Clock size={19} />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-gray-700">
//                     Pending Requests
//                   </p>
//                   <p className="text-[10px] text-gray-400">
//                     Need attention
//                   </p>
//                 </div>
//               </div>
//               <span className="text-lg font-bold text-gray-800">
//                 12
//               </span>
//             </div>

//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                   <Activity size={19} />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-gray-700">
//                     Active Donors
//                   </p>
//                   <p className="text-[10px] text-gray-400">
//                     Registered donors
//                   </p>
//                 </div>
//               </div>
//               <span className="text-lg font-bold text-gray-800">
//                 540
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* RECENT DONORS + UPCOMING CAMPS */}
//       <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

//         {/* RECENT DONORS */}
//         <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
//           <div className="flex items-center justify-between border-b border-gray-100 p-4">
//             <div>
//               <h2 className="text-base font-bold text-gray-800">
//                 Recent Donors
//               </h2>
//               <p className="mt-1 text-xs text-gray-400">
//                 Latest donor registrations
//               </p>
//             </div>

//             <Link
//               href="/admin/donors"
//               className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700"
//             >
//               View All
//               <ArrowUpRight size={14} />
//             </Link>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[480px] text-left">
//               <thead>
//                 <tr className="bg-gray-50 text-[10px] font-bold uppercase text-gray-400">
//                   <th className="px-4 py-3">Donor</th>
//                   <th className="px-4 py-3">Blood</th>
//                   <th className="px-4 py-3">Date</th>
//                   <th className="px-4 py-3">Status</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-gray-100">
//                 {recentDonors.map((donor) => (
//                   <tr key={donor.id} className="hover:bg-red-50/30">
//                     <td className="px-4 py-3">
//                       <p className="text-xs font-bold text-gray-700">
//                         {donor.name}
//                       </p>
//                       <p className="mt-1 text-[10px] text-gray-400">
//                         {donor.city}
//                       </p>
//                     </td>

//                     <td className="px-4 py-3">
//                       <span className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-600">
//                         {donor.blood}
//                       </span>
//                     </td>

//                     <td className="px-4 py-3 text-[10px] text-gray-500">
//                       {donor.date}
//                     </td>

//                     <td className="px-4 py-3">
//                       <span
//                         className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
//                           donor.status === "Verified"
//                             ? "bg-green-50 text-green-600"
//                             : "bg-orange-50 text-orange-600"
//                         }`}
//                       >
//                         {donor.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* UPCOMING CAMPS */}
//         <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
//           <div className="flex items-center justify-between border-b border-gray-100 p-4">
//             <div>
//               <h2 className="text-base font-bold text-gray-800">
//                 Upcoming Donation Camps
//               </h2>
//               <p className="mt-1 text-xs text-gray-400">
//                 Scheduled donation campaigns
//               </p>
//             </div>

//             <Link
//               href="/admin/donation-camps"
//               className="text-xs font-bold text-red-600 hover:text-red-700"
//             >
//               View All
//             </Link>
//           </div>

//           <div className="space-y-3 p-4">
//             {upcomingCamps.map((camp) => (
//               <div
//                 key={camp.id}
//                 className="rounded-xl border border-gray-100 bg-gray-50/60 p-4 transition hover:border-red-100 hover:bg-red-50/30"
//               >
//                 <div className="flex items-start justify-between gap-3">
//                   <div>
//                     <h3 className="text-sm font-bold text-gray-800">
//                       {camp.title}
//                     </h3>

//                     <div className="mt-2 flex items-center gap-1.5 text-[10px] text-gray-500">
//                       <MapPin size={13} className="text-red-500" />
//                       {camp.location}
//                     </div>
//                   </div>

//                   <span className="rounded-lg bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-600">
//                     {camp.donors} Donors
//                   </span>
//                 </div>

//                 <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3">
//                   <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-500">
//                     <CalendarDays size={13} className="text-red-500" />
//                     {camp.date}
//                   </span>

//                   <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-500">
//                     <Clock size={13} className="text-red-500" />
//                     {camp.time}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// };

// // Small icon component
// const CheckCircleIcon = () => (
//   <svg
//     width="19"
//     height="19"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="m9 12 2 2 4-4" />
//     <circle cx="12" cy="12" r="10" />
//   </svg>
// );

// export default Dashboardpage;


"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { motion } from "framer-motion";

import {
  Users,
  Droplet,
  ClipboardList,
  HeartPulse,
  CalendarDays,
  Activity,
  MoreHorizontal,
  Clock,
  ChevronRight,
  Heart,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import apiServices from "@/app/services/apiSevices";

// --------------------------------------------------
// SAMPLE DATA
// Replace these arrays with your actual API data.
// --------------------------------------------------

const bloodGroups = [
  { group: "A+", units: 320, percent: 80 },
  { group: "A-", units: 85, percent: 35 },
  { group: "B+", units: 280, percent: 70 },
  { group: "B-", units: 65, percent: 25 },
  { group: "AB+", units: 150, percent: 55 },
  { group: "AB-", units: 42, percent: 18 },
  { group: "O+", units: 410, percent: 90 },
  { group: "O-", units: 95, percent: 40 },
];

const chartData = [
  { month: "Jan", units: 120 },
  { month: "Feb", units: 180 },
  { month: "Mar", units: 150 },
  { month: "Apr", units: 240 },
  { month: "May", units: 210 },
  { month: "Jun", units: 320 },
  { month: "Jul", units: 280 },
  { month: "Aug", units: 390 },
  { month: "Sep", units: 310 },
  { month: "Oct", units: 450 },
  { month: "Nov", units: 380 },
  { month: "Dec", units: 520 },
];

const requests = [
  {
    name: "Rahul Sharma",
    id: "REQ-1024",
    group: "O+",
    units: "2 Units",
    date: "10 Dec 2026",
    status: "Pending",
  },
  {
    name: "Priya Verma",
    id: "REQ-1023",
    group: "B+",
    units: "1 Unit",
    date: "10 Dec 2026",
    status: "Approved",
  },
  {
    name: "Amit Patel",
    id: "REQ-1022",
    group: "A-",
    units: "3 Units",
    date: "09 Dec 2026",
    status: "Completed",
  },
  {
    name: "Neha Singh",
    id: "REQ-1021",
    group: "AB+",
    units: "2 Units",
    date: "09 Dec 2026",
    status: "Rejected",
  },
];

const activities = [
  {
    title: "New donor registered",
    desc: "Amit Kumar joined as a donor",
    time: "10 min ago",
    icon: Users,
  },
  {
    title: "Blood request approved",
    desc: "Request REQ-1023 approved",
    time: "35 min ago",
    icon: Heart,
  },
  {
    title: "Low stock alert",
    desc: "AB- blood stock is running low",
    time: "1 hour ago",
    icon: AlertTriangle,
  },
];

const donationCamps = [
  {
    name: "Mega Blood Donation Camp",
    location: "Jabalpur",
    date: "15 Dec 2026",
    status: "Upcoming",
  },
  {
    name: "Community Donation Drive",
    location: "Adhartal",
    date: "18 Dec 2026",
    status: "Upcoming",
  },
];

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "N/A";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-emerald-50 text-emerald-600";

    case "completed":
      return "bg-blue-50 text-blue-600";

    case "rejected":
      return "bg-red-50 text-red-600";

    default:
      return "bg-orange-50 text-orange-600";
  }
};

// --------------------------------------------------
// SMALL COMPONENTS
// --------------------------------------------------

function LoadingCard() {
  return (
    <div className="animate-pulse rounded-xl border border-rose-100 bg-white p-4">
      <div className="h-3 w-24 rounded bg-rose-100" />
      <div className="mt-4 h-7 w-20 rounded bg-rose-100" />
      <div className="mt-4 h-1 rounded bg-rose-50" />
    </div>
  );
}

function SectionHeading({ title, description, icon: Icon }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-sm font-bold text-slate-800">{title}</h2>
        <p className="mt-0.5 text-[10px] text-slate-400">
          {description}
        </p>
      </div>

      {Icon && <Icon size={17} className="text-red-500" />}
    </div>
  );
}

// --------------------------------------------------
// DASHBOARD
// --------------------------------------------------

export default function Dashboardpage() {
  const [selectedYear, setSelectedYear] = useState("2026");

  // Actual donor API
  const {
    data: donorResponse,
    error: donorError,
    isLoading: donorLoading,
    mutate,
  } = useSWR("donors", apiServices.get, {
    revalidateOnFocus: false,
  });

  const donors = Array.isArray(donorResponse?.data)
    ? donorResponse.data
    : [];

  // Calculate donor statistics from API data
  const totalDonors = donors.length;

  const activeDonors = donors.filter(
    (donor) => donor.status === "Active" || donor.status === 1
  ).length;

  const recentDonors = useMemo(() => {
    return [...donors]
      .sort(
        (a, b) =>
          new Date(b.created_at || 0) - new Date(a.created_at || 0)
      )
      .slice(0, 5);
  }, [donors]);

  const stats = [
    {
      title: "Total Donors",
      value: donorLoading ? "..." : totalDonors.toLocaleString("en-IN"),
      change: donorLoading ? "Loading" : `${activeDonors} Active`,
      icon: Users,
      progress: 85,
    },
    {
      title: "Blood Units",
      value: "2,486",
      change: "Sample Data",
      icon: Droplet,
      progress: 72,
    },
    {
      title: "Blood Requests",
      value: "384",
      change: "Sample Data",
      icon: ClipboardList,
      progress: 65,
    },
    {
      title: "Donation Camps",
      value: "24",
      change: "Sample Data",
      icon: CalendarCheck,
      progress: 78,
    },
  ];

  return (
    <div className="min-h-screen space-y-4 bg-[#fffafa] p-3 sm:p-4">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-red-500">
            Admin <ChevronRight size={11} /> Dashboard
          </div>

          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Dashboard Overview
          </h1>

          <p className="mt-0.5 text-xs text-slate-500">
            Welcome back! Here's your blood bank activity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-lg border border-rose-100 bg-white px-3 py-2 text-[10px] font-semibold text-slate-500 sm:flex">
            <CalendarDays size={13} className="text-red-500" />
            {/* {formatDate(new Date())} */}
          </div>

          <button
            onClick={() => mutate()}
            disabled={donorLoading}
            className="flex items-center gap-1.5 rounded-lg border border-rose-100 bg-white px-3 py-2 text-[10px] font-bold text-red-600 transition hover:bg-rose-50 disabled:opacity-50"
          >
            <RefreshCw
              size={13}
              className={donorLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* API ERROR */}
      {donorError && (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
          <span>Donor data could not be loaded. Please try again.</span>

          <button
            onClick={() => mutate()}
            className="font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* STAT CARDS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -4, scale: 1.015 }}
              className="group relative overflow-hidden rounded-xl border border-rose-100 bg-white p-3.5 shadow-[0_3px_12px_rgba(225,29,72,0.045)] transition-all duration-300 hover:border-rose-200 hover:shadow-[0_10px_24px_rgba(225,29,72,0.11)]"
            >
              <div className="absolute -right-5 -top-6 h-20 w-20 rounded-full bg-gradient-to-br from-red-100 to-rose-100 opacity-60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-500 p-2 text-white shadow-md shadow-rose-100">
                    <Icon size={16} />
                  </div>

                  <span className="text-[11px] font-semibold text-slate-500">
                    {item.title}
                  </span>
                </div>

                <MoreHorizontal
                  size={16}
                  className="text-slate-300"
                />
              </div>

              <div className="relative mt-3 flex flex-wrap items-end justify-between gap-2">
                <h2 className="text-2xl font-extrabold leading-none tracking-tight text-slate-900">
                  {item.value}
                </h2>

                <span className="rounded-md bg-rose-50 px-1.5 py-1 text-[9px] font-bold text-red-600">
                  {item.change}
                </span>
              </div>

              <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-rose-50">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-red-600 to-rose-500"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ANALYTICS + INVENTORY */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">

        {/* DONATION CHART */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-rose-100 bg-white p-3.5 shadow-sm xl:col-span-2"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Donation Overview
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Monthly blood collection statistics
              </p>
            </div>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-rose-100 bg-rose-50/50 px-2.5 py-1.5 text-[10px] font-semibold text-red-600 outline-none focus:border-red-300"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>

          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="premiumBlood"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#e11d48"
                      stopOpacity={0.2}
                    />
                    <stop
                      offset="100%"
                      stopColor="#e11d48"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#fff1f2"
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  width={30}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #ffe4e6",
                    fontSize: "11px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="units"
                  name="Blood Units"
                  stroke="#e11d48"
                  strokeWidth={2.5}
                  fill="url(#premiumBlood)"
                  activeDot={{
                    r: 4,
                    fill: "#e11d48",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* BLOOD INVENTORY */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-rose-100 bg-white p-3.5 shadow-sm"
        >
          <div className="mb-3 flex items-center justify-between">
            <SectionHeading
              title="Blood Inventory"
              description="Current stock availability"
              icon={Droplet}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {bloodGroups.map((blood) => (
              <div
                key={blood.group}
                className="rounded-lg border border-rose-100/70 bg-gradient-to-br from-white to-rose-50/60 p-2 transition duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-red-600">
                    {blood.group}
                  </span>

                  <Droplet size={12} className="text-rose-400" />
                </div>

                <p className="mt-1 text-base font-bold text-slate-800">
                  {blood.units}
                  <span className="ml-1 text-[9px] font-medium text-slate-400">
                    Units
                  </span>
                </p>

                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-rose-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-600 to-rose-500"
                    style={{ width: `${blood.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/admin/blood-availability"
            className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-lg py-1.5 text-[10px] font-bold text-red-600 transition hover:bg-rose-50"
          >
            View All Inventory <ChevronRight size={13} />
          </Link>
        </motion.div>
      </div>

      {/* REQUESTS + ACTIVITIES */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">

        {/* RECENT REQUESTS */}
        <div className="overflow-hidden rounded-xl border border-rose-100 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-rose-50 px-3.5 py-3">
            <SectionHeading
              title="Recent Blood Requests"
              description="Latest patient requests"
            />

            <Link
              href="/admin/blood-requests"
              className="whitespace-nowrap text-[10px] font-bold text-red-600 hover:text-rose-700"
            >
              View All <ChevronRight size={13} className="inline" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left">
              <thead className="bg-rose-50/60 text-[9px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-3.5 py-2.5 font-bold">Patient</th>
                  <th className="px-3.5 py-2.5 font-bold">Blood Group</th>
                  <th className="px-3.5 py-2.5 font-bold">Units</th>
                  <th className="px-3.5 py-2.5 font-bold">Date</th>
                  <th className="px-3.5 py-2.5 font-bold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-rose-50">
                {requests.map((r) => (
                  <tr
                    key={r.id}
                    className="transition hover:bg-rose-50/30"
                  >
                    <td className="px-3.5 py-2.5">
                      <p className="text-[11px] font-bold text-slate-800">
                        {r.name}
                      </p>
                      <p className="mt-0.5 text-[9px] text-slate-400">
                        {r.id}
                      </p>
                    </td>

                    <td className="px-3.5 py-2.5">
                      <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-bold text-red-600">
                        {r.group}
                      </span>
                    </td>

                    <td className="px-3.5 py-2.5 text-[10px] text-slate-600">
                      {r.units}
                    </td>

                    <td className="px-3.5 py-2.5 text-[10px] text-slate-500">
                      {r.date}
                    </td>

                    <td className="px-3.5 py-2.5">
                      <span
                        className={`rounded-full px-2 py-1 text-[9px] font-bold ${getStatusClass(
                          r.status
                        )}`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RECENT ACTIVITIES */}
        <div className="rounded-xl border border-rose-100 bg-white p-3.5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <SectionHeading
              title="Recent Activities"
              description="Latest system updates"
              icon={Activity}
            />
          </div>

          <div className="space-y-4">
            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="flex gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
                    <Icon size={14} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[11px] font-bold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="mt-0.5 text-[10px] text-slate-500">
                      {item.desc}
                    </p>

                    <p className="mt-1.5 flex items-center gap-1 text-[9px] text-slate-400">
                      <Clock size={10} />
                      {item.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="mt-4 w-full rounded-lg border border-rose-100 py-2 text-[10px] font-bold text-red-600 transition hover:bg-rose-50"
          >
            View All Activities
          </button>
        </div>
      </div>

      {/* RECENT DONORS */}
      <div className="overflow-hidden rounded-xl border border-rose-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-rose-50 px-3.5 py-3">
          <SectionHeading
            title="Recently Registered Donors"
            description="Latest donor registrations"
            icon={Users}
          />

          <Link
            href="/admin/donors"
            className="whitespace-nowrap text-[10px] font-bold text-red-600 hover:text-rose-700"
          >
            View All <ChevronRight size={13} className="inline" />
          </Link>
        </div>

        {donorLoading ? (
          <div className="space-y-3 p-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-10 animate-pulse rounded-lg bg-rose-50"
              />
            ))}
          </div>
        ) : recentDonors.length === 0 ? (
          <div className="p-8 text-center">
            <Users size={25} className="mx-auto text-rose-300" />
            <p className="mt-2 text-xs font-semibold text-slate-500">
              No donor records found
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left">
              <thead className="bg-rose-50/60 text-[9px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-3.5 py-2.5 font-bold">Donor Name</th>
                  <th className="px-3.5 py-2.5 font-bold">Blood Group</th>
                  <th className="px-3.5 py-2.5 font-bold">Phone</th>
                  <th className="px-3.5 py-2.5 font-bold">Registered</th>
                  <th className="px-3.5 py-2.5 font-bold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-rose-50">
                {recentDonors.map((donor) => (
                  <tr
                    key={donor.id}
                    className="transition hover:bg-rose-50/30"
                  >
                    <td className="px-3.5 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-[10px] font-bold text-red-600">
                          {donor.full_name?.charAt(0)?.toUpperCase() || "D"}
                        </div>

                        <span className="text-[11px] font-bold text-slate-800">
                          {donor.full_name || "Unknown"}
                        </span>
                      </div>
                    </td>

                    <td className="px-3.5 py-2.5">
                      <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-bold text-red-600">
                        {donor.blood_group || "N/A"}
                      </span>
                    </td>

                    <td className="px-3.5 py-2.5 text-[10px] text-slate-600">
                      {donor.phone || "N/A"}
                    </td>

                    <td className="px-3.5 py-2.5 text-[10px] text-slate-500">
                      {formatDate(donor.created_at)}
                    </td>

                    <td className="px-3.5 py-2.5">
                      <span
                        className={`rounded-full px-2 py-1 text-[9px] font-bold ${
                          donor.status === "Active" || donor.status === 1
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        {String(donor.status || "Pending")}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DONATION CAMPS */}
      <div className="rounded-xl border border-rose-100 bg-white p-3.5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <SectionHeading
            title="Upcoming Donation Camps"
            description="Upcoming blood donation events"
            icon={CalendarDays}
          />

          <Link
            href="/admin/donation-camps"
            className="text-[10px] font-bold text-red-600 hover:text-rose-700"
          >
            View All <ChevronRight size={13} className="inline" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {donationCamps.map((camp, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3 rounded-lg border border-rose-100 bg-gradient-to-r from-white to-rose-50/60 p-3 transition hover:-translate-y-0.5 hover:border-rose-200 hover:shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-500 p-2 text-white">
                  <CalendarDays size={16} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-[11px] font-bold text-slate-800">
                    {camp.name}
                  </h3>

                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {camp.location} · {camp.date}
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-600">
                {camp.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}



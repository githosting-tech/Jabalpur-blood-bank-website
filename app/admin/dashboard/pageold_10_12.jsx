
// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Users,
//   Droplet,
//   HeartPulse,
//   ClipboardList,
//   ArrowUpRight,
//   ArrowDownRight,
//   Activity,
//   Plus,
//   CalendarDays,
//   Clock,
//   MapPin,
//   MoreHorizontal,
//   TrendingUp,
//   Heart,
//   Bell,
//   Search,
//   CheckCircle2,
//   AlertCircle,
//   XCircle,
// } from "lucide-react";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const stats = [
//   {
//     title: "Total Donors",
//     value: "12,845",
//     change: "+12.5%",
//     description: "Compared to last month",
//     icon: Users,
//     color: "bg-blue-50 text-blue-600",
//     positive: true,
//   },
//   {
//     title: "Blood Units Available",
//     value: "2,486",
//     change: "+8.2%",
//     description: "Compared to last month",
//     icon: Droplet,
//     color: "bg-red-50 text-red-600",
//     positive: true,
//   },
//   {
//     title: "Blood Requests",
//     value: "384",
//     change: "+5.4%",
//     description: "Compared to last month",
//     icon: ClipboardList,
//     color: "bg-orange-50 text-orange-600",
//     positive: true,
//   },
//   {
//     title: "Lives Saved",
//     value: "8,920",
//     change: "+15.8%",
//     description: "Compared to last month",
//     icon: HeartPulse,
//     color: "bg-rose-50 text-rose-600",
//     positive: true,
//   },
// ];

// const bloodGroups = [
//   { group: "A+", units: 320, percentage: 80 },
//   { group: "A-", units: 85, percentage: 35 },
//   { group: "B+", units: 280, percentage: 70 },
//   { group: "B-", units: 65, percentage: 25 },
//   { group: "AB+", units: 150, percentage: 55 },
//   { group: "AB-", units: 42, percentage: 18 },
//   { group: "O+", units: 410, percentage: 90 },
//   { group: "O-", units: 95, percentage: 40 },
// ];

// const chartData = [
//   { month: "Jan", donations: 120 },
//   { month: "Feb", donations: 180 },
//   { month: "Mar", donations: 150 },
//   { month: "Apr", donations: 240 },
//   { month: "May", donations: 210 },
//   { month: "Jun", donations: 320 },
//   { month: "Jul", donations: 280 },
//   { month: "Aug", donations: 390 },
//   { month: "Sep", donations: 310 },
//   { month: "Oct", donations: 450 },
//   { month: "Nov", donations: 380 },
//   { month: "Dec", donations: 520 },
// ];

// const requests = [
//   {
//     name: "Rahul Sharma",
//     id: "REQ-1024",
//     group: "O+",
//     units: "2 Units",
//     date: "02 Dec 2026",
//     status: "Pending",
//   },
//   {
//     name: "Priya Verma",
//     id: "REQ-1023",
//     group: "B+",
//     units: "1 Unit",
//     date: "02 Dec 2026",
//     status: "Approved",
//   },
//   {
//     name: "Amit Patel",
//     id: "REQ-1022",
//     group: "A-",
//     units: "3 Units",
//     date: "01 Dec 2026",
//     status: "Completed",
//   },
//   {
//     name: "Neha Singh",
//     id: "REQ-1021",
//     group: "AB+",
//     units: "2 Units",
//     date: "01 Dec 2026",
//     status: "Rejected",
//   },
// ];

// const activities = [
//   {
//     title: "New donor registered",
//     description: "Amit Kumar joined as a donor",
//     time: "10 minutes ago",
//     icon: Users,
//     color: "bg-blue-50 text-blue-600",
//   },
//   {
//     title: "Blood request approved",
//     description: "Request REQ-1023 was approved",
//     time: "35 minutes ago",
//     icon: CheckCircle2,
//     color: "bg-green-50 text-green-600",
//   },
//   {
//     title: "Low stock alert",
//     description: "AB- blood stock is running low",
//     time: "1 hour ago",
//     icon: AlertCircle,
//     color: "bg-orange-50 text-orange-600",
//   },
// ];

// const Dashboardpage = () => {
//   return (
//     <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -15 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center"
//       >
//         <div>
//           <p className="mb-1 text-sm font-medium text-slate-500">
//             Tuesday, December 02, 2026
//           </p>
//           <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//             Welcome back, <span className="text-red-600">Admin!</span>
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Here's what's happening with your blood bank today.
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3">
//           <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
//             <CalendarDays size={17} />
//             Today
//           </button>

//           <button className="relative rounded-xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm hover:bg-slate-50">
//             <Bell size={19} />
//             <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
//           </button>

//           <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:shadow-red-300">
//             <Plus size={18} />
//             Add Donor
//           </button>
//         </div>
//       </motion.div>

//       {/* Statistics */}
//       <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         {stats.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <motion.div
//               key={item.title}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.08 }}
//               className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
//             >
//               <div className="flex items-center justify-between">
//                 <div className={`rounded-xl p-3 ${item.color}`}>
//                   <Icon size={23} />
//                 </div>
//                 <MoreHorizontal className="text-slate-400" size={21} />
//               </div>

//               <p className="mt-5 text-sm font-medium text-slate-500">
//                 {item.title}
//               </p>

//               <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
//                 <h2 className="text-3xl font-bold tracking-tight text-slate-900">
//                   {item.value}
//                 </h2>
//                 <span className="mb-1 flex items-center gap-1 rounded-lg bg-green-50 px-2 py-1 text-xs font-semibold text-green-600">
//                   <ArrowUpRight size={14} />
//                   {item.change}
//                 </span>
//               </div>

//               <p className="mt-3 text-xs text-slate-400">
//                 {item.description}
//               </p>
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Main Content */}
//       <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

//         {/* Blood Analytics */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2"
//         >
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">
//                 Blood Donation Analytics
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Monthly blood collection overview
//               </p>
//             </div>

//             <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">
//               This Year
//             </button>
//           </div>

//           <div className="h-[280px] w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <AreaChart data={chartData}>
//                 <defs>
//                   <linearGradient id="bloodGradient" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="0%" stopColor="#dc2626" stopOpacity={0.25} />
//                     <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
//                   </linearGradient>
//                 </defs>
//                 <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
//                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
//                 <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
//                 <Tooltip />
//                 <Area
//                   type="monotone"
//                   dataKey="donations"
//                   stroke="#dc2626"
//                   strokeWidth={3}
//                   fill="url(#bloodGradient)"
//                   activeDot={{ r: 6 }}
//                 />
//               </AreaChart>
//             </ResponsiveContainer>
//           </div>
//         </motion.div>

//         {/* Blood Inventory */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
//         >
//           <div className="mb-5 flex items-center justify-between">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">
//                 Blood Inventory
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Available blood units
//               </p>
//             </div>
//             <Droplet className="text-red-500" size={23} />
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             {bloodGroups.map((blood) => (
//               <div
//                 key={blood.group}
//                 className="rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-red-200 hover:bg-red-50/50"
//               >
//                 <div className="flex items-center justify-between">
//                   <span className="text-lg font-bold text-red-600">
//                     {blood.group}
//                   </span>
//                   <Droplet size={17} className="text-red-400" />
//                 </div>

//                 <p className="mt-2 text-xl font-bold text-slate-900">
//                   {blood.units}
//                 </p>
//                 <p className="text-xs text-slate-500">Units available</p>

//                 <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
//                   <div
//                     className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-500"
//                     style={{ width: `${blood.percentage}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button className="mt-4 w-full rounded-xl border border-red-100 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50">
//             View Full Inventory →
//           </button>
//         </motion.div>
//       </div>

//       {/* Requests & Activities */}
//       <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

//         {/* Requests Table */}
//         <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">
//                 Recent Blood Requests
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Latest blood request activities
//               </p>
//             </div>

//             <button className="text-sm font-semibold text-red-600 hover:text-red-700">
//               View All →
//             </button>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[650px] text-left">
//               <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
//                 <tr>
//                   <th className="px-5 py-4 font-semibold">Patient</th>
//                   <th className="px-5 py-4 font-semibold">Blood Group</th>
//                   <th className="px-5 py-4 font-semibold">Units</th>
//                   <th className="px-5 py-4 font-semibold">Date</th>
//                   <th className="px-5 py-4 font-semibold">Status</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {requests.map((request) => (
//                   <tr key={request.id} className="transition hover:bg-slate-50">
//                     <td className="px-5 py-4">
//                       <p className="text-sm font-semibold text-slate-800">
//                         {request.name}
//                       </p>
//                       <p className="mt-1 text-xs text-slate-400">
//                         {request.id}
//                       </p>
//                     </td>

//                     <td className="px-5 py-4">
//                       <span className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-bold text-red-600">
//                         {request.group}
//                       </span>
//                     </td>

//                     <td className="px-5 py-4 text-sm text-slate-600">
//                       {request.units}
//                     </td>

//                     <td className="px-5 py-4 text-sm text-slate-500">
//                       {request.date}
//                     </td>

//                     <td className="px-5 py-4">
//                       <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
//                         request.status === "Approved"
//                           ? "bg-blue-50 text-blue-600"
//                           : request.status === "Completed"
//                           ? "bg-green-50 text-green-600"
//                           : request.status === "Rejected"
//                           ? "bg-red-50 text-red-600"
//                           : "bg-orange-50 text-orange-600"
//                       }`}>
//                         {request.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Activities */}
//         <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//           <div className="mb-6 flex items-center justify-between">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">
//                 Recent Activities
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Latest updates
//               </p>
//             </div>
//             <Activity className="text-red-500" size={21} />
//           </div>

//           <div className="space-y-6">
//             {activities.map((activity, index) => {
//               const Icon = activity.icon;

//               return (
//                 <div key={index} className="flex gap-3">
//                   <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.color}`}>
//                     <Icon size={19} />
//                   </div>

//                   <div className="min-w-0">
//                     <h3 className="text-sm font-semibold text-slate-800">
//                       {activity.title}
//                     </h3>
//                     <p className="mt-1 text-xs text-slate-500">
//                       {activity.description}
//                     </p>
//                     <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
//                       <Clock size={12} />
//                       {activity.time}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <button className="mt-6 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
//             View All Activities
//           </button>
//         </div>
//       </div>

//       {/* Bottom Alert */}
//       <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-rose-50 p-5 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <div className="rounded-xl bg-red-100 p-3 text-red-600">
//             <Heart size={23} />
//           </div>
//           <div>
//             <h3 className="font-bold text-slate-900">
//               Every Drop Counts!
//             </h3>
//             <p className="mt-1 text-sm text-slate-600">
//               Keep your blood inventory updated and help save more lives.
//             </p>
//           </div>
//         </div>

//         <button className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-700">
//           Manage Blood Stock
//           <ArrowUpRight size={17} />
//         </button>
//       </div>

//     </div>
//   );
// };

// export default Dashboardpage;


// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Users, Droplet, HeartPulse, ClipboardList, ArrowUpRight,
//   Activity, Plus, CalendarDays, Clock, MoreHorizontal,
//   Heart, Bell, CheckCircle2, AlertCircle,
// } from "lucide-react";
// import {
//   AreaChart, Area, XAxis, YAxis, CartesianGrid,
//   Tooltip, ResponsiveContainer,
// } from "recharts";

// const stats = [
//   { title: "Total Donors", value: "12,845", change: "+12.5%", description: "vs last month", icon: Users, color: "bg-blue-50 text-blue-600", watermark: "text-blue-500/10" },
//   { title: "Blood Units", value: "2,486", change: "+8.2%", description: "vs last month", icon: Droplet, color: "bg-red-50 text-red-600", watermark: "text-red-500/10" },
//   { title: "Requests", value: "384", change: "+5.4%", description: "vs last month", icon: ClipboardList, color: "bg-orange-50 text-orange-600", watermark: "text-orange-500/10" },
//   { title: "Lives Saved", value: "8,920", change: "+15.8%", description: "vs last month", icon: HeartPulse, color: "bg-rose-50 text-rose-600", watermark: "text-rose-500/10" },
// ];

// const bloodGroups = [
//   { group: "A+", units: 320, percentage: 80 },
//   { group: "A-", units: 85, percentage: 35 },
//   { group: "B+", units: 280, percentage: 70 },
//   { group: "B-", units: 65, percentage: 25 },
//   { group: "AB+", units: 150, percentage: 55 },
//   { group: "AB-", units: 42, percentage: 18 },
//   { group: "O+", units: 410, percentage: 90 },
//   { group: "O-", units: 95, percentage: 40 },
// ];

// const chartData = [
//   { month: "Jan", donations: 120 }, { month: "Feb", donations: 180 },
//   { month: "Mar", donations: 150 }, { month: "Apr", donations: 240 },
//   { month: "May", donations: 210 }, { month: "Jun", donations: 320 },
//   { month: "Jul", donations: 280 }, { month: "Aug", donations: 390 },
//   { month: "Sep", donations: 310 }, { month: "Oct", donations: 450 },
//   { month: "Nov", donations: 380 }, { month: "Dec", donations: 520 },
// ];

// const requests = [
//   { name: "Rahul Sharma", id: "REQ-1024", group: "O+", units: "2 Units", date: "02 Dec 2026", status: "Pending" },
//   { name: "Priya Verma", id: "REQ-1023", group: "B+", units: "1 Unit", date: "02 Dec 2026", status: "Approved" },
//   { name: "Amit Patel", id: "REQ-1022", group: "A-", units: "3 Units", date: "01 Dec 2026", status: "Completed" },
//   { name: "Neha Singh", id: "REQ-1021", group: "AB+", units: "2 Units", date: "01 Dec 2026", status: "Rejected" },
// ];

// const activities = [
//   { title: "New donor registered", description: "Amit Kumar joined", time: "10 min ago", icon: Users, color: "bg-blue-50 text-blue-600" },
//   { title: "Request approved", description: "REQ-1023 approved", time: "35 min ago", icon: CheckCircle2, color: "bg-green-50 text-green-600" },
//   { title: "Low stock alert", description: "AB- running low", time: "1 hour ago", icon: AlertCircle, color: "bg-orange-50 text-orange-600" },
// ];

// const fadeUp = {
//   hidden: { opacity: 0, y: 20 },
//   show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
// };

// const Dashboardpage = () => {
//   return (
//     <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
//       {/* Header */}
//       <motion.div initial="hidden" animate="show" variants={fadeUp} custom={0} className="mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
//         <div>
//           <p className="text-xs font-medium text-slate-500">Tuesday, December 02, 2026</p>
//           <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
//             Welcome back, <span className="text-red-600">Admin!</span>
//           </h1>
//           <p className="mt-0.5 text-xs text-slate-500">Here's what's happening today.</p>
//         </div>
//         <div className="flex flex-wrap items-center gap-2">
//           <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
//             <CalendarDays size={15} /> Today
//           </button>
//           <button className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 shadow-sm hover:bg-slate-50">
//             <Bell size={17} />
//             <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" />
//           </button>
//           <button className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-red-200 hover:shadow-red-300 transition">
//             <Plus size={16} /> Add Donor
//           </button>
//         </div>
//       </motion.div>

//       {/* Stats — smaller premium cards with watermark icons */}
//       <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
//         {stats.map((item, index) => {
//           const Icon = item.icon;
//           return (
//             <motion.div
//               key={item.title}
//               custom={index + 1}
//               initial="hidden"
//               animate="show"
//               variants={fadeUp}
//               className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
//             >
//               {/* Watermark icon */}
//               <Icon
//                 size={96}
//                 strokeWidth={1}
//                 className={`pointer-events-none absolute -right-4 -bottom-4 opacity-[0.06] ${item.watermark}`}
//               />

//               <div className="relative flex items-center justify-between">
//                 <div className={`rounded-lg p-2 ${item.color}`}>
//                   <Icon size={18} />
//                 </div>
//                 <MoreHorizontal className="text-slate-300" size={16} />
//               </div>

//               <p className="relative mt-3 text-xs font-medium text-slate-500">{item.title}</p>

//               <div className="relative mt-0.5 flex flex-wrap items-end justify-between gap-1">
//                 <h2 className="text-2xl font-bold tracking-tight text-slate-900">{item.value}</h2>
//                 <span className="flex items-center gap-0.5 rounded-md bg-green-50 px-1.5 py-0.5 text-[10px] font-semibold text-green-600">
//                   <ArrowUpRight size={11} /> {item.change}
//                 </span>
//               </div>

//               <p className="relative mt-2 text-[10px] text-slate-400">{item.description}</p>
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Main content */}
//       <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
//         {/* Chart */}
//         <motion.div custom={5} initial="hidden" animate="show" variants={fadeUp} className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm xl:col-span-2">
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">Blood Donation Analytics</h2>
//               <p className="mt-0.5 text-xs text-slate-500">Monthly collection overview</p>
//             </div>
//             <button className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600">This Year</button>
//           </div>
//           <div className="h-[260px] w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <AreaChart data={chartData}>
//                 <defs>
//                   <linearGradient id="bloodGradient" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="0%" stopColor="#dc2626" stopOpacity={0.25} />
//                     <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
//                   </linearGradient>
//                 </defs>
//                 <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
//                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
//                 <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
//                 <Tooltip />
//                 <Area type="monotone" dataKey="donations" stroke="#dc2626" strokeWidth={2.5} fill="url(#bloodGradient)" activeDot={{ r: 5 }} />
//               </AreaChart>
//             </ResponsiveContainer>
//           </div>
//         </motion.div>

//         {/* Inventory */}
//         <motion.div custom={6} initial="hidden" animate="show" variants={fadeUp} className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
//           {/* Watermark */}
//           <Droplet size={120} strokeWidth={1} className="pointer-events-none absolute -right-6 -bottom-6 text-red-500/[0.04]" />

//           <div className="relative mb-4 flex items-center justify-between">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">Blood Inventory</h2>
//               <p className="mt-0.5 text-xs text-slate-500">Available units</p>
//             </div>
//             <Droplet className="text-red-500" size={20} />
//           </div>

//           <div className="relative grid grid-cols-2 gap-2">
//             {bloodGroups.map((blood) => (
//               <div key={blood.group} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 transition hover:border-red-200 hover:bg-red-50/50">
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm font-bold text-red-600">{blood.group}</span>
//                   <Droplet size={13} className="text-red-400" />
//                 </div>
//                 <p className="mt-1 text-lg font-bold text-slate-900">{blood.units}</p>
//                 <p className="text-[10px] text-slate-500">Units</p>
//                 <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-200">
//                   <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-500 transition-all duration-700" style={{ width: `${blood.percentage}%` }} />
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button className="relative mt-3 w-full rounded-lg border border-red-100 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50">
//             View Full Inventory →
//           </button>
//         </motion.div>
//       </div>

//       {/* Requests & Activities */}
//       <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
//         <motion.div custom={7} initial="hidden" animate="show" variants={fadeUp} className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
//           <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-4">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">Recent Requests</h2>
//               <p className="mt-0.5 text-xs text-slate-500">Latest activities</p>
//             </div>
//             <button className="text-xs font-semibold text-red-600 hover:text-red-700">View All →</button>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[600px] text-left">
//               <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
//                 <tr>
//                   <th className="px-4 py-3 font-semibold">Patient</th>
//                   <th className="px-4 py-3 font-semibold">Group</th>
//                   <th className="px-4 py-3 font-semibold">Units</th>
//                   <th className="px-4 py-3 font-semibold">Date</th>
//                   <th className="px-4 py-3 font-semibold">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {requests.map((r) => (
//                   <tr key={r.id} className="transition hover:bg-slate-50">
//                     <td className="px-4 py-3">
//                       <p className="text-xs font-semibold text-slate-800">{r.name}</p>
//                       <p className="text-[10px] text-slate-400">{r.id}</p>
//                     </td>
//                     <td className="px-4 py-3">
//                       <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold text-red-600">{r.group}</span>
//                     </td>
//                     <td className="px-4 py-3 text-xs text-slate-600">{r.units}</td>
//                     <td className="px-4 py-3 text-xs text-slate-500">{r.date}</td>
//                     <td className="px-4 py-3">
//                       <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
//                         r.status === "Approved" ? "bg-blue-50 text-blue-600"
//                         : r.status === "Completed" ? "bg-green-50 text-green-600"
//                         : r.status === "Rejected" ? "bg-red-50 text-red-600"
//                         : "bg-orange-50 text-orange-600"
//                       }`}>{r.status}</span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </motion.div>

//         {/* Activities */}
//         <motion.div custom={8} initial="hidden" animate="show" variants={fadeUp} className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
//           <Activity size={100} strokeWidth={1} className="pointer-events-none absolute -right-4 -bottom-4 text-red-500/[0.04]" />
//           <div className="relative mb-4 flex items-center justify-between">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">Recent Activities</h2>
//               <p className="mt-0.5 text-xs text-slate-500">Latest updates</p>
//             </div>
//             <Activity className="text-red-500" size={18} />
//           </div>
//           <div className="relative space-y-4">
//             {activities.map((a, i) => {
//               const Icon = a.icon;
//               return (
//                 <div key={i} className="flex gap-2.5">
//                   <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.color}`}>
//                     <Icon size={15} />
//                   </div>
//                   <div className="min-w-0">
//                     <h3 className="text-xs font-semibold text-slate-800">{a.title}</h3>
//                     <p className="text-[10px] text-slate-500">{a.description}</p>
//                     <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
//                       <Clock size={10} /> {a.time}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           <button className="relative mt-4 w-full rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
//             View All Activities
//           </button>
//         </motion.div>
//       </div>

//       {/* Bottom Alert */}
//       <motion.div custom={9} initial="hidden" animate="show" variants={fadeUp} className="relative mt-4 flex flex-col gap-3 overflow-hidden rounded-xl border border-red-100 bg-gradient-to-r from-red-50 to-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between">
//         <Heart size={80} strokeWidth={1} className="pointer-events-none absolute right-10 -bottom-4 text-red-500/[0.05]" />
//         <div className="relative flex items-center gap-2.5">
//           <div className="rounded-lg bg-red-100 p-2 text-red-600">
//             <Heart size={18} />
//           </div>
//           <div>
//             <h3 className="text-sm font-bold text-slate-900">Every Drop Counts!</h3>
//             <p className="text-xs text-slate-600">Keep inventory updated and save more lives.</p>
//           </div>
//         </div>
//         <button className="relative flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-700">
//           Manage Blood Stock <ArrowUpRight size={14} />
//         </button>
//       </motion.div>
//     </div>
//   );
// };

// export default Dashboardpage;





// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Users,
//   Droplet,
//   HeartPulse,
//   ClipboardList,
//   ArrowUpRight,
//   Plus,
//   CalendarDays,
//   Activity,
//   MoreHorizontal,
//   Clock,
//   Bell,
//   Search,
//   ChevronRight,
//   Heart,
//   TrendingUp,
//   AlertTriangle,
// } from "lucide-react";

// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const stats = [
//   {
//     title: "Total Donors",
//     value: "12,845",
//     change: "+12.5%",
//     icon: Users,
//     color: "text-blue-600",
//     bg: "bg-blue-50",
//     gradient: "from-blue-500 to-cyan-500",
//   },
//   {
//     title: "Blood Units",
//     value: "2,486",
//     change: "+8.2%",
//     icon: Droplet,
//     color: "text-red-600",
//     bg: "bg-red-50",
//     gradient: "from-red-500 to-rose-500",
//   },
//   {
//     title: "Blood Requests",
//     value: "384",
//     change: "+5.4%",
//     icon: ClipboardList,
//     color: "text-orange-600",
//     bg: "bg-orange-50",
//     gradient: "from-orange-500 to-amber-500",
//   },
//   {
//     title: "Lives Saved",
//     value: "8,920",
//     change: "+15.8%",
//     icon: HeartPulse,
//     color: "text-pink-600",
//     bg: "bg-pink-50",
//     gradient: "from-pink-500 to-rose-500",
//   },
// ];

// const bloodGroups = [
//   { group: "A+", units: 320, percent: 80 },
//   { group: "A-", units: 85, percent: 35 },
//   { group: "B+", units: 280, percent: 70 },
//   { group: "B-", units: 65, percent: 25 },
//   { group: "AB+", units: 150, percent: 55 },
//   { group: "AB-", units: 42, percent: 18 },
//   { group: "O+", units: 410, percent: 90 },
//   { group: "O-", units: 95, percent: 40 },
// ];

// const chartData = [
//   { month: "Jan", units: 120 },
//   { month: "Feb", units: 180 },
//   { month: "Mar", units: 150 },
//   { month: "Apr", units: 240 },
//   { month: "May", units: 210 },
//   { month: "Jun", units: 320 },
//   { month: "Jul", units: 280 },
//   { month: "Aug", units: 390 },
//   { month: "Sep", units: 310 },
//   { month: "Oct", units: 450 },
//   { month: "Nov", units: 380 },
//   { month: "Dec", units: 520 },
// ];

// const requests = [
//   { name: "Rahul Sharma", id: "REQ-1024", group: "O+", units: "2 Units", date: "02 Dec 2026", status: "Pending" },
//   { name: "Priya Verma", id: "REQ-1023", group: "B+", units: "1 Unit", date: "02 Dec 2026", status: "Approved" },
//   { name: "Amit Patel", id: "REQ-1022", group: "A-", units: "3 Units", date: "01 Dec 2026", status: "Completed" },
//   { name: "Neha Singh", id: "REQ-1021", group: "AB+", units: "2 Units", date: "01 Dec 2026", status: "Rejected" },
// ];

// const activities = [
//   { title: "New donor registered", desc: "Amit Kumar joined as a donor", time: "10 min ago", icon: Users, color: "bg-blue-50 text-blue-600" },
//   { title: "Blood request approved", desc: "Request REQ-1023 approved", time: "35 min ago", icon: Heart, color: "bg-green-50 text-green-600" },
//   { title: "Low stock alert", desc: "AB- blood stock is running low", time: "1 hour ago", icon: AlertTriangle, color: "bg-orange-50 text-orange-600" },
// ];

// const Dashboardpage = () => {
//   return (
//     <div className="">

//       {/* TOP HEADER */}
//       <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-slate-400">
//             <span>ADMIN</span>
//             <ChevronRight size={13} />
//             <span className="text-red-600">DASHBOARD</span>
//           </div>

//           <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//             Dashboard Overview
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Welcome back! Here's your blood bank activity today.
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-red-200 sm:flex">
//             <CalendarDays size={15} />
//             02 Dec, 2026
//           </button>

//           <button className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm hover:text-red-600">
//             <Bell size={17} />
//             <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" />
//           </button>

//           <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-200/50 transition hover:-translate-y-0.5 hover:shadow-red-300">
//             <Plus size={16} />
//             Add Donor
//           </button>
//         </div>
//       </div>

//       {/* STAT CARDS */}
//       <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
//         {stats.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <motion.div
//               key={item.title}
//               initial={{ opacity: 0, y: 15 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.08 }}
//               className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
//             >
//               <div className={`absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-gradient-to-br ${item.gradient} opacity-[0.06] transition-all group-hover:scale-125`} />

//               <div className="relative flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className={`rounded-xl p-2.5 ${item.bg} ${item.color}`}>
//                     <Icon size={19} strokeWidth={2.2} />
//                   </div>
//                   <span className="text-sm font-semibold text-slate-500">
//                     {item.title}
//                   </span>
//                 </div>
//                 <MoreHorizontal size={19} className="text-slate-300" />
//               </div>

//               <div className="relative mt-4 flex items-end justify-between">
//                 <h2 className="text-[27px] font-bold leading-none tracking-tight text-slate-900">
//                   {item.value}
//                 </h2>

//                 <span className="mb-0.5 flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
//                   <TrendingUp size={12} />
//                   {item.change}
//                 </span>
//               </div>

//               <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-100">
//                 <div className={`h-full w-2/3 rounded-full bg-gradient-to-r ${item.gradient}`} />
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* ANALYTICS + INVENTORY */}
//       <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-3">

//         {/* CHART */}
//         <motion.div
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm xl:col-span-2"
//         >
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">
//                 Donation Overview
//               </h2>
//               <p className="mt-1 text-xs text-slate-400">
//                 Monthly blood collection statistics
//               </p>
//             </div>

//             <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
//               This Year
//             </button>
//           </div>

//           <div className="h-[235px] w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <AreaChart data={chartData}>
//                 <defs>
//                   <linearGradient id="premiumBlood" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="0%" stopColor="#e11d48" stopOpacity={0.2} />
//                     <stop offset="100%" stopColor="#e11d48" stopOpacity={0} />
//                   </linearGradient>
//                 </defs>

//                 <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
//                 <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
//                 <Tooltip />
//                 <Area
//                   type="monotone"
//                   dataKey="units"
//                   stroke="#e11d48"
//                   strokeWidth={2.5}
//                   fill="url(#premiumBlood)"
//                   activeDot={{ r: 5, fill: "#e11d48" }}
//                 />
//               </AreaChart>
//             </ResponsiveContainer>
//           </div>
//         </motion.div>

//         {/* INVENTORY */}
//         <motion.div
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
//         >
//           <div className="mb-4 flex items-center justify-between">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">
//                 Blood Inventory
//               </h2>
//               <p className="mt-1 text-xs text-slate-400">
//                 Current stock availability
//               </p>
//             </div>
//             <div className="rounded-lg bg-red-50 p-2 text-red-600">
//               <Droplet size={18} />
//             </div>
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             {bloodGroups.map((blood) => (
//               <div
//                 key={blood.group}
//                 className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:border-red-200 hover:bg-red-50/50"
//               >
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm font-bold text-red-600">
//                     {blood.group}
//                   </span>
//                   <Droplet size={14} className="text-red-400" />
//                 </div>

//                 <p className="mt-1 text-lg font-bold text-slate-800">
//                   {blood.units}
//                   <span className="ml-1 text-[10px] font-medium text-slate-400">Units</span>
//                 </p>

//                 <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-200">
//                   <div
//                     className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-500"
//                     style={{ width: `${blood.percent}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg py-2 text-xs font-bold text-red-600 transition hover:bg-red-50">
//             View All Inventory <ChevronRight size={14} />
//           </button>
//         </motion.div>
//       </div>

//       {/* TABLE + ACTIVITIES */}
//       <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">

//         {/* REQUESTS */}
//         <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
//           <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">
//                 Recent Blood Requests
//               </h2>
//               <p className="mt-1 text-xs text-slate-400">
//                 Latest patient requests
//               </p>
//             </div>
//             <button className="text-xs font-bold text-red-600 hover:text-red-700">
//               View All <ChevronRight size={14} className="inline" />
//             </button>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[580px] text-left">
//               <thead className="bg-slate-50/80 text-[10px] uppercase tracking-wider text-slate-400">
//                 <tr>
//                   <th className="px-4 py-3 font-bold">Patient</th>
//                   <th className="px-4 py-3 font-bold">Blood Group</th>
//                   <th className="px-4 py-3 font-bold">Units</th>
//                   <th className="px-4 py-3 font-bold">Date</th>
//                   <th className="px-4 py-3 font-bold">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-50">
//                 {requests.map((r) => (
//                   <tr key={r.id} className="transition hover:bg-slate-50">
//                     <td className="px-4 py-3">
//                       <p className="text-xs font-bold text-slate-800">{r.name}</p>
//                       <p className="mt-1 text-[10px] text-slate-400">{r.id}</p>
//                     </td>
//                     <td className="px-4 py-3">
//                       <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold text-red-600">{r.group}</span>
//                     </td>
//                     <td className="px-4 py-3 text-xs text-slate-600">{r.units}</td>
//                     <td className="px-4 py-3 text-xs text-slate-500">{r.date}</td>
//                     <td className="px-4 py-3">
//                       <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
//                         r.status === "Approved" ? "bg-blue-50 text-blue-600" :
//                         r.status === "Completed" ? "bg-emerald-50 text-emerald-600" :
//                         r.status === "Rejected" ? "bg-red-50 text-red-600" :
//                         "bg-orange-50 text-orange-600"
//                       }`}>
//                         {r.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ACTIVITIES */}
//         <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
//           <div className="mb-5 flex items-center justify-between">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">
//                 Recent Activities
//               </h2>
//               <p className="mt-1 text-xs text-slate-400">
//                 Latest system updates
//               </p>
//             </div>
//             <Activity size={19} className="text-red-500" />
//           </div>

//           <div className="space-y-5">
//             {activities.map((a, i) => {
//               const Icon = a.icon;

//               return (
//                 <div key={i} className="flex gap-3">
//                   <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${a.color}`}>
//                     <Icon size={16} />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="text-xs font-bold text-slate-800">{a.title}</h3>
//                     <p className="mt-1 text-[11px] text-slate-500">{a.desc}</p>
//                     <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
//                       <Clock size={11} /> {a.time}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <button className="mt-5 w-full rounded-lg border border-slate-100 py-2 text-xs font-bold text-slate-500 transition hover:bg-slate-50">
//             View All Activities
//           </button>
//         </div>
//       </div>

//       {/* FOOTER BANNER */}
//       {/* <div className="mt-5 flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-5 py-4 text-white shadow-lg shadow-red-100">
//         <div className="flex items-center gap-3">
//           <div className="rounded-xl bg-white/15 p-2.5">
//             <Heart size={21} />
//           </div>
//           <div>
//             <h3 className="text-sm font-bold">Every Drop Counts!</h3>
//             <p className="mt-1 text-[11px] text-red-100">
//               Together we can save more lives.
//             </p>
//           </div>
//         </div>

//         <button className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50">
//           Manage Blood Stock <ArrowUpRight size={14} className="ml-1 inline" />
//         </button>
//       </div> */}
//     </div>
//   );
// };

// export default Dashboardpage;




"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  Droplet,
  HeartPulse,
  ClipboardList,
  Plus,
  CalendarDays,
  Activity,
  MoreHorizontal,
  Clock,
  Bell,
  ChevronRight,
  Heart,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const stats = [
  {
    title: "Total Donors",
    value: "12,845",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Blood Units",
    value: "2,486",
    change: "+8.2%",
    icon: Droplet,
  },
  {
    title: "Blood Requests",
    value: "384",
    change: "+5.4%",
    icon: ClipboardList,
  },
  {
    title: "Lives Saved",
    value: "8,920",
    change: "+15.8%",
    icon: HeartPulse,
  },
];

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
  { name: "Rahul Sharma", id: "REQ-1024", group: "O+", units: "2 Units", date: "02 Dec 2026", status: "Pending" },
  { name: "Priya Verma", id: "REQ-1023", group: "B+", units: "1 Unit", date: "02 Dec 2026", status: "Approved" },
  { name: "Amit Patel", id: "REQ-1022", group: "A-", units: "3 Units", date: "01 Dec 2026", status: "Completed" },
  { name: "Neha Singh", id: "REQ-1021", group: "AB+", units: "2 Units", date: "01 Dec 2026", status: "Rejected" },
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

const Dashboardpage = () => {
  return (
    <div className="space-y-4 p-4">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {/* <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-slate-400">
            ADMIN <ChevronRight size={12} />
            <span className="text-red-600">DASHBOARD</span>
          </div> */}

          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Dashboard Overview
          </h1>

          <p className="mt-0.5 text-xs text-slate-500">
            Welcome back! Here's your blood bank activity today.
          </p>
        </div>

        {/* <div className="flex items-center gap-2">
          <button className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-600 shadow-sm sm:flex">
            <CalendarDays size={14} />
            02 Dec, 2026
          </button>

          <button className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-red-200 hover:text-red-600">
            <Bell size={16} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <button className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-3.5 py-2 text-[11px] font-bold text-white shadow-sm shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-md">
            <Plus size={15} />
            Add Donor
          </button>
        </div> */}
      </div>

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
              className="group relative overflow-hidden rounded-xl border border-red-100/70 bg-white p-3.5 shadow-[0_2px_10px_rgba(225,29,72,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-[0_8px_22px_rgba(225,29,72,0.10)]"
            >
              <div className="absolute -right-5 -top-7 h-20 w-20 rounded-full bg-gradient-to-br from-red-100 to-rose-100 opacity-60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-500 p-2 text-white shadow-sm shadow-red-200">
                    <Icon size={17} />
                  </div>

                  <span className="text-xs font-semibold text-slate-500">
                    {item.title}
                  </span>
                </div>

                <MoreHorizontal size={17} className="text-slate-300" />
              </div>

              <div className="relative mt-3 flex items-end justify-between gap-2">
                <h2 className="text-2xl font-bold leading-none tracking-tight text-slate-900">
                  {item.value}
                </h2>

                <span className="flex items-center gap-0.5 rounded-md bg-red-50 px-1.5 py-1 text-[9px] font-bold text-red-600">
                  <TrendingUp size={11} />
                  {item.change}
                </span>
              </div>

              <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-rose-50">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${65 + index * 8}%` }}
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

        {/* CHART */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm xl:col-span-2"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Donation Overview
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Monthly blood collection statistics
              </p>
            </div>

            <button className="rounded-lg border border-rose-100 bg-rose-50/50 px-2.5 py-1.5 text-[10px] font-semibold text-red-600 hover:bg-rose-100">
              This Year
            </button>
          </div>

          <div className="h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="premiumBlood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e11d48" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#e11d48" stopOpacity={0} />
                  </linearGradient>
                </defs>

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
                  stroke="#e11d48"
                  strokeWidth={2.5}
                  fill="url(#premiumBlood)"
                  activeDot={{ r: 4, fill: "#e11d48" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* INVENTORY */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Blood Inventory
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Current stock availability
              </p>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-500 p-2 text-white">
              <Droplet size={16} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {bloodGroups.map((blood) => (
              <div
                key={blood.group}
                className="rounded-lg border border-rose-100/70 bg-gradient-to-br from-white to-rose-50/50 p-2 transition hover:border-red-200 hover:shadow-sm"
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

          <button className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-lg py-1.5 text-[10px] font-bold text-red-600 transition hover:bg-rose-50">
            View All Inventory <ChevronRight size={13} />
          </button>
        </motion.div>
      </div>

      {/* REQUESTS + ACTIVITIES */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">

        {/* REQUESTS TABLE */}
        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Recent Blood Requests
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Latest patient requests
              </p>
            </div>

            <button className="text-[10px] font-bold text-red-600 hover:text-rose-700">
              View All <ChevronRight size={13} className="inline" />
            </button>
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

              <tbody className="divide-y divide-slate-50">
                {requests.map((r) => (
                  <tr key={r.id} className="transition hover:bg-rose-50/30">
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
                        className={`rounded-full px-2 py-1 text-[9px] font-bold ${
                          r.status === "Approved"
                            ? "bg-rose-50 text-rose-600"
                            : r.status === "Completed"
                            ? "bg-red-100 text-red-700"
                            : r.status === "Rejected"
                            ? "bg-red-50 text-red-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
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

        {/* ACTIVITIES */}
        <div className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Recent Activities
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Latest system updates
              </p>
            </div>

            <Activity size={17} className="text-red-500" />
          </div>

          <div className="space-y-4">
            {activities.map((a, i) => {
              const Icon = a.icon;

              return (
                <div key={i} className="flex gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
                    <Icon size={14} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[11px] font-bold text-slate-800">
                      {a.title}
                    </h3>

                    <p className="mt-0.5 text-[10px] text-slate-500">
                      {a.desc}
                    </p>

                    <p className="mt-1.5 flex items-center gap-1 text-[9px] text-slate-400">
                      <Clock size={10} /> {a.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="mt-4 w-full rounded-lg border border-rose-100 py-2 text-[10px] font-bold text-red-600 transition hover:bg-rose-50">
            View All Activities
          </button>
        </div>
      </div>

    </div>
  );
};

export default Dashboardpage;



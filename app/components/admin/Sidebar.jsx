
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion } from "framer-motion";
// import {
//   LayoutDashboard,
//   Users,
//   UserRoundPlus,
//   Droplet,
//   HeartPulse,
//   ClipboardList,
//   Hospital,
//   CalendarDays,
//   ChartNoAxesCombined,
//   Settings,
//   LifeBuoy,
//   ChevronLeft,
//   ChevronRight,
//   LogOut,
//   X,
//   Activity,
//   Menu,
// } from "lucide-react";

// const Sidebar = () => {
//   const pathname = usePathname();
//   const [collapsed, setCollapsed] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const menuGroups = [
//     {
//       title: "MAIN MENU",
//       items: [
//         {
//           name: "Dashboard",
//           href: "/admin/dashboard",
//           icon: LayoutDashboard,
//         },
//         {
//           name: "Donors",
//           href: "/admin/donors",
//           icon: Users,
//         },
//         {
//           name: "Add Donor",
//           href: "/admin/donors/add",
//           icon: UserRoundPlus,
//         },
//         {
//           name: "Blood Inventory",
//           href: "/admin/inventory",
//           icon: Droplet,
//         },
//         {
//           name: "Blood Requests",
//           href: "/admin/requests",
//           icon: ClipboardList,
//           badge: "08",
//         },
//       ],
//     },
//     {
//       title: "MANAGEMENT",
//       items: [
//         {
//           name: "Blood Camps",
//           href: "/admin/camps",
//           icon: CalendarDays,
//         },
//         {
//           name: "Hospitals",
//           href: "/admin/hospitals",
//           icon: Hospital,
//         },
//         {
//           name: "Donations",
//           href: "/admin/donations",
//           icon: HeartPulse,
//         },
//         {
//           name: "Reports & Analytics",
//           href: "/admin/reports",
//           icon: ChartNoAxesCombined,
//         },
//       ],
//     },
//     {
//       title: "PREFERENCES",
//       items: [
//         {
//           name: "Settings",
//           href: "/admin/settings",
//           icon: Settings,
//         },
//         {
//           name: "Help & Support",
//           href: "/admin/support",
//           icon: LifeBuoy,
//         },
//       ],
//     },
//   ];

//   const isActive = (href) => {
//     if (href === "/admin/dashboard") {
//       return pathname === href || pathname === "/admin";
//     }

//     return pathname === href || pathname.startsWith(href + "/");
//   };

//   return (
//     <>
//       {/* Mobile Toggle */}
//       <button
//         onClick={() => setMobileOpen(true)}
//         className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-[#A71930] text-white shadow-lg lg:hidden"
//       >
//         <Menu size={21} />
//       </button>

//       {/* Mobile Overlay */}
//       {mobileOpen && (
//         <div
//           onClick={() => setMobileOpen(false)}
//           className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
//         />
//       )}

//       <motion.aside
//         initial={false}
//         animate={{
//           width: collapsed ? "88px" : "265px",
//         }}
//         transition={{ duration: 0.25, ease: "easeInOut" }}
//         className={`
//           fixed left-0 top-0 z-50 flex h-screen flex-col
//           border-r border-slate-200 bg-white
//           shadow-[4px_0_25px_rgba(15,23,42,0.03)]
//           transition-transform duration-300
//           ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//         style={{
//           width: collapsed ? "88px" : "265px",
//         }}
//       >
//         {/* Logo */}
//         <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
//           <Link href="/admin/dashboard" className="flex items-center gap-3">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E11D48] to-[#991B35] text-white shadow-lg shadow-rose-200">
//               <Droplet size={24} fill="white" strokeWidth={1.5} />
//             </div>

//             {!collapsed && (
//               <div className="min-w-0">
//                 <h2 className="text-[15px] font-extrabold tracking-tight text-slate-800">
//                   Jabalpur
//                   <span className="text-[#C51E3A]"> Blood Bank</span>
//                 </h2>
//                 <p className="mt-0.5 text-[10px] font-semibold tracking-[2px] text-slate-400">
//                   ADMIN PANEL
//                 </p>
//               </div>
//             )}
//           </Link>

//           <button
//             onClick={() => setMobileOpen(false)}
//             className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 lg:hidden"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Collapse Button */}
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="absolute -right-3 top-[88px] hidden h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm hover:text-[#C51E3A] lg:flex"
//         >
//           {collapsed ? (
//             <ChevronRight size={15} />
//           ) : (
//             <ChevronLeft size={15} />
//           )}
//         </button>

//         {/* Menu */}
//         <div className="flex-1 overflow-y-auto px-3 py-6 [scrollbar-width:thin]">
//           {menuGroups.map((group, index) => (
//             <div key={group.title} className="mb-7">
//               {!collapsed && (
//                 <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-slate-400">
//                   {group.title}
//                 </p>
//               )}

//               <div className="space-y-1">
//                 {group.items.map((item) => {
//                   const Icon = item.icon;
//                   const active = isActive(item.href);

//                   return (
//                     <Link
//                       key={item.href}
//                       href={item.href}
//                       onClick={() => setMobileOpen(false)}
//                       title={collapsed ? item.name : ""}
//                       className={`
//                         group relative flex items-center gap-3
//                         rounded-xl px-3 py-3 text-[13px]
//                         font-semibold transition-all duration-200
//                         ${
//                           active
//                             ? "bg-gradient-to-r from-[#A71930] to-[#D12B48] text-white shadow-md shadow-rose-200/60"
//                             : "text-slate-500 hover:bg-rose-50 hover:text-[#B21F38]"
//                         }
//                       `}
//                     >
//                       <Icon
//                         size={19}
//                         strokeWidth={active ? 2.3 : 1.9}
//                         className="shrink-0"
//                       />

//                       {!collapsed && (
//                         <>
//                           <span className="flex-1">{item.name}</span>

//                           {item.badge && (
//                             <span
//                               className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
//                                 active
//                                   ? "bg-white/20 text-white"
//                                   : "bg-rose-50 text-[#C51E3A]"
//                               }`}
//                             >
//                               {item.badge}
//                             </span>
//                           )}
//                         </>
//                       )}

//                       {active && (
//                         <motion.span
//                           layoutId="sidebar-active"
//                           className="absolute -left-3 top-2 h-8 w-1 rounded-r-full bg-[#C51E3A]"
//                         />
//                       )}
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Status */}
//         {!collapsed && (
//           <div className="shrink-0 border-t border-slate-100 p-4">
//             <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 p-3">
//               <div className="mb-2 flex items-center gap-2">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#C51E3A] shadow-sm">
//                   <Activity size={17} />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-slate-800">
//                     Blood Bank Status
//                   </p>
//                   <p className="text-[10px] text-emerald-600">
//                     System Active
//                   </p>
//                 </div>
//                 <span className="ml-auto h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#22c55e]" />
//               </div>
//               <p className="text-[10px] leading-relaxed text-slate-500">
//                 Every donation is a chance to save a life.
//               </p>
//             </div>

//             <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-[#C51E3A]">
//               <LogOut size={17} />
//               Sign Out
//             </button>
//           </div>
//         )}
//       </motion.aside>
//     </>
//   );
// };

// export default Sidebar;



// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   LayoutDashboard,
//   Users,
//   UserRoundPlus,
//   Droplet,
//   HeartPulse,
//   ClipboardList,
//   Hospital,
//   CalendarDays,
//   ChartNoAxesCombined,
//   Settings,
//   LifeBuoy,
//   ChevronLeft,
//   ChevronRight,
//   LogOut,
//   X,
//   Activity,
//   Menu,
//   Heart,
// } from "lucide-react";

// const Sidebar = () => {
//   const pathname = usePathname();

//   const [collapsed, setCollapsed] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   // Navigation Menu
//   const menuGroups = [
//     {
//       title: "OVERVIEW",
//       items: [
//         {
//           name: "Dashboard",
//           href: "/admin/dashboard",
//           icon: LayoutDashboard,
//         },
//       ],
//     },
//     {
//       title: "BLOOD MANAGEMENT",
//       items: [
//         {
//           name: "Donors",
//           href: "/admin/donors",
//           icon: Users,
//         },
//         {
//           name: "Add Donor",
//           href: "/admin/donors/add",
//           icon: UserRoundPlus,
//         },
//         {
//           name: "Blood Inventory",
//           href: "/admin/inventory",
//           icon: Droplet,
//         },
//         {
//           name: "Blood Requests",
//           href: "/admin/requests",
//           icon: ClipboardList,
//           badge: "08",
//         },
//         {
//           name: "Donations",
//           href: "/admin/donations",
//           icon: HeartPulse,
//         },
//       ],
//     },
//     {
//       title: "OPERATIONS",
//       items: [
//         {
//           name: "Blood Camps",
//           href: "/admin/camps",
//           icon: CalendarDays,
//         },
//         {
//           name: "Hospitals",
//           href: "/admin/hospitals",
//           icon: Hospital,
//         },
//         {
//           name: "Reports & Analytics",
//           href: "/admin/reports",
//           icon: ChartNoAxesCombined,
//         },
//       ],
//     },
//     {
//       title: "PREFERENCES",
//       items: [
//         {
//           name: "Settings",
//           href: "/admin/settings",
//           icon: Settings,
//         },
//         {
//           name: "Help & Support",
//           href: "/admin/support",
//           icon: LifeBuoy,
//         },
//       ],
//     },
//   ];

//   // Active Route
//   const isActive = (href) => {
//     if (href === "/admin/dashboard") {
//       return pathname === href || pathname === "/admin";
//     }

//     return pathname === href || pathname.startsWith(href + "/");
//   };

//   const closeMobile = () => setMobileOpen(false);

//   return (
//     <>
//       {/* Mobile Toggle Button */}
//       <button
//         onClick={() => setMobileOpen(true)}
//         className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-lg shadow-red-200 lg:hidden"
//       >
//         <Menu size={20} />
//       </button>

//       {/* Mobile Overlay */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={closeMobile}
//             className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
//           />
//         )}
//       </AnimatePresence>

//       {/* Main Sidebar */}
//       <motion.aside
//         initial={false}
//         animate={{
//           width: collapsed ? 82 : 248,
//         }}
//         transition={{
//           duration: 0.25,
//           ease: "easeInOut",
//         }}
//         className={`
//           fixed inset-y-0 left-0 z-50 flex h-screen flex-col
//           border-r border-slate-100 bg-white
//           shadow-[5px_0_25px_rgba(15,23,42,0.035)]
//           transition-transform duration-300
//           ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//         style={{
//           width: collapsed ? 82 : 248,
//         }}
//       >
//         {/* Logo Section */}
//         <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-4">
//           <Link
//             href="/admin/dashboard"
//             onClick={closeMobile}
//             className="flex min-w-0 items-center gap-3"
//           >
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-md shadow-red-200">
//               <Droplet size={23} fill="white" strokeWidth={1.5} />
//             </div>

//             {!collapsed && (
//               <div className="min-w-0">
//                 <h2 className="whitespace-nowrap text-[14px] font-extrabold tracking-tight text-slate-800">
//                   Jabalpur{" "}
//                   <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
//                     Blood Bank
//                   </span>
//                 </h2>

//                 <p className="mt-0.5 text-[9px] font-bold tracking-[1.8px] text-slate-400">
//                   ADMINISTRATION
//                 </p>
//               </div>
//             )}
//           </Link>

//           <button
//             onClick={closeMobile}
//             className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 lg:hidden"
//           >
//             <X size={19} />
//           </button>
//         </div>

//         {/* Collapse Button */}
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="absolute -right-3 top-[82px] z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:text-red-600 lg:flex"
//         >
//           {collapsed ? (
//             <ChevronRight size={14} />
//           ) : (
//             <ChevronLeft size={14} />
//           )}
//         </button>

//         {/* Navigation Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-5 [scrollbar-width:thin] [scrollbar-color:#E2E8F0_transparent]">
//           {menuGroups.map((group) => (
//             <div key={group.title} className="mb-6">
//               {!collapsed && (
//                 <p className="mb-2.5 px-3 text-[9px] font-extrabold tracking-[1.5px] text-slate-400">
//                   {group.title}
//                 </p>
//               )}

//               <div className="space-y-1">
//                 {group.items.map((item) => {
//                   const Icon = item.icon;
//                   const active = isActive(item.href);

//                   return (
//                     <Link
//                       key={item.href}
//                       href={item.href}
//                       onClick={closeMobile}
//                       title={collapsed ? item.name : undefined}
//                       className={`
//                         group relative flex min-h-[40px] items-center gap-3
//                         rounded-lg px-3 py-2.5
//                         text-[12px] font-semibold tracking-[0.1px]
//                         transition-all duration-200
//                         ${
//                           active
//                             ? "bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-md shadow-red-200/50"
//                             : "text-slate-600 hover:bg-red-50 hover:text-red-600"
//                         }
//                         ${collapsed ? "justify-center px-0" : ""}
//                       `}
//                     >
//                       {/* Active Indicator */}
//                       {active && (
//                         <motion.span
//                           layoutId="bloodbank-active"
//                           className="absolute -left-3 top-2 bottom-2 w-[3px] rounded-r-full bg-red-600"
//                         />
//                       )}

//                       <Icon
//                         size={18}
//                         strokeWidth={active ? 2.3 : 1.8}
//                         className="shrink-0"
//                       />

//                       {!collapsed && (
//                         <>
//                           <span className="flex-1 whitespace-nowrap">
//                             {item.name}
//                           </span>

//                           {item.badge && (
//                             <span
//                               className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${
//                                 active
//                                   ? "bg-white/20 text-white"
//                                   : "bg-red-50 text-red-600"
//                               }`}
//                             >
//                               {item.badge}
//                             </span>
//                           )}
//                         </>
//                       )}
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Section */}
//         <div className="shrink-0 border-t border-slate-100 p-3">
//           {!collapsed && (
//             <div className="mb-3 rounded-xl border border-red-100 bg-gradient-to-br from-red-50 to-rose-50 p-3">
//               <div className="flex items-center gap-2.5">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red-600 shadow-sm">
//                   <Activity size={17} />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-[11px] font-bold text-slate-800">
//                     System Status
//                   </p>

//                   <div className="mt-0.5 flex items-center gap-1.5">
//                     <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

//                     <p className="text-[9px] font-medium text-emerald-700">
//                       System Active
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
//                 Every donation makes a difference.
//               </p>
//             </div>
//           )}

//           {/* Logout */}
//           <button
//             onClick={() => {
//               // Connect your logout functionality here
//             }}
//             title={collapsed ? "Sign Out" : undefined}
//             className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 ${
//               collapsed ? "justify-center px-0" : ""
//             }`}
//           >
//             <LogOut size={17} />
//             {!collapsed && <span>Sign Out</span>}
//           </button>

//           {!collapsed && (
//             <div className="mt-3 flex items-center justify-center gap-1 text-[9px] font-medium text-slate-400">
//               <Heart size={10} className="fill-red-500 text-red-500" />
//               Saving Lives, Together
//             </div>
//           )}
//         </div>
//       </motion.aside>
//     </>
//   );
// };

// export default Sidebar;



// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   LayoutDashboard,
//   Users,
//   UserRoundPlus,
//   Droplet,
//   HeartPulse,
//   ClipboardList,
//   Hospital,
//   CalendarDays,
//   ChartNoAxesCombined,
//   Settings,
//   LifeBuoy,
//   ChevronLeft,
//   ChevronRight,
//   LogOut,
//   X,
//   Activity,
//   Menu,
//   Heart,
// } from "lucide-react";



// const Sidebar = ({ collapsed, setCollapsed }) => {
//   const pathname = usePathname();

//   const [mobileOpen, setMobileOpen] = useState(false);

//   // Navigation Menu
//   const menuGroups = [
//     {
//       title: "OVERVIEW",
//       items: [
//         {
//           name: "Dashboard",
//           href: "/admin/dashboard",
//           icon: LayoutDashboard,
//         },
//       ],
//     },
//     {
//       title: "BLOOD MANAGEMENT",
//       items: [
//         {
//           name: "Donors",
//           href: "/admin/donors",
//           icon: Users,
//         },
//         // {
//         //   name: "Add Donor",
//         //   href: "/admin/donors/add",
//         //   icon: UserRoundPlus,
//         // },
//         {
//           name: "Blood Inventory",
//           href: "/admin/inventory",
//           icon: Droplet,
//         },
//         // {
//         //   name: "Blood Requests",
//         //   href: "/admin/requests",
//         //   icon: ClipboardList,
//         //   badge: "08",
//         // },
//         // {
//         //   name: "Donations",
//         //   href: "/admin/donations",
//         //   icon: HeartPulse,
//         // },
//       ],
//     },
//     {
//       title: "OPERATIONS",
//       items: [
//         {
//           name: "Blood Camps",
//           href: "/admin/camps",
//           icon: CalendarDays,
//         },
//         // {
//         //   name: "Hospitals",
//         //   href: "/admin/hospitals",
//         //   icon: Hospital,
//         // },
//         // {
//         //   name: "Reports & Analytics",
//         //   href: "/admin/reports",
//         //   icon: ChartNoAxesCombined,
//         // },
//       ],
//     },
//     {
//       title: "PREFERENCES",
//       items: [
//         {
//           name: "Settings",
//           href: "/admin/settings",
//           icon: Settings,
//         },
//         {
//           name: "Help & Support",
//           href: "/admin/support",
//           icon: LifeBuoy,
//         },
//       ],
//     },
//   ];



//   // Active Route
//   const isActive = (href) => {
//     if (href === "/admin/dashboard") {
//       return pathname === href || pathname === "/admin";
//     }

//     // Add Donor should not also activate Donors
//     if (href === "/admin/donors") {
//       return (
//         pathname === "/admin/donors" ||
//         pathname.startsWith("/admin/donors/") &&
//           pathname !== "/admin/donors/add"
//       );
//     }

//     return pathname === href || pathname.startsWith(href + "/");
//   };

//   const closeMobile = () => setMobileOpen(false);

//   return (
//     <>
//       {/* Mobile Toggle Button */}
//       <button
//         onClick={() => setMobileOpen(true)}
//         className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-lg shadow-red-200 transition hover:scale-105 active:scale-95 lg:hidden"
//         aria-label="Open sidebar"
//       >
//         <Menu size={20} />
//       </button>

//       {/* Mobile Overlay */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             onClick={closeMobile}
//             className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
//           />
//         )}
//       </AnimatePresence>

//       {/* Main Sidebar */}
//       <motion.aside
//         initial={false}
//         animate={{
//           width: collapsed ? 82 : 248,
//         }}
//         transition={{
//           duration: 0.3,
//           ease: [0.22, 1, 0.36, 1],
//         }}
//         className={`
//           fixed inset-y-0 left-0 z-50 flex h-screen flex-col
//           border-r border-slate-100 bg-white
//           shadow-[5px_0_25px_rgba(15,23,42,0.035)]
//           transition-transform duration-300
//           ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//         style={{
//           width: collapsed ? 82 : 248,
//         }}
//       >
//         {/* Logo Section */}
//         <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-4">
//           <Link
//             href="/admin/dashboard"
//             onClick={closeMobile}
//             className="flex min-w-0 items-center gap-3"
//           >
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-md shadow-red-200">
//               <Droplet
//                 size={23}
//                 fill="white"
//                 strokeWidth={1.5}
//               />
//             </div>

//             {!collapsed && (
//               <motion.div
//                 initial={{ opacity: 0, x: -8 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.2 }}
//                 className="min-w-0"
//               >
//                 <h2 className="whitespace-nowrap text-[14px] font-extrabold tracking-tight text-slate-800">
//                   Jabalpur{" "}
//                   <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
//                     Blood Bank
//                   </span>
//                 </h2>

//                 <p className="mt-0.5 text-[9px] font-bold tracking-[1.8px] text-slate-400">
//                   ADMINISTRATION
//                 </p>
//               </motion.div>
//             )}
//           </Link>

//           {/* Mobile Close */}
//           <button
//             onClick={closeMobile}
//             className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 lg:hidden"
//             aria-label="Close sidebar"
//           >
//             <X size={19} />
//           </button>
//         </div>

//         {/* Collapse Button */}
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//           aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//           className="absolute -right-3 top-[82px] z-20 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 lg:flex"
//         >
//           {collapsed ? (
//             <ChevronRight size={14} />
//           ) : (
//             <ChevronLeft size={14} />
//           )}
//         </button>

//         {/* Navigation Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-5 [scrollbar-width:thin] [scrollbar-color:#E2E8F0_transparent]">
//           {menuGroups.map((group) => (
//             <div key={group.title} className="mb-6">
//               {!collapsed && (
//                 <motion.p
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="mb-2.5 px-3 text-[9px] font-extrabold tracking-[1.5px] text-slate-400"
//                 >
//                   {group.title}
//                 </motion.p>
//               )}

//               {collapsed && (
//                 <div className="mx-auto mb-3 h-px w-8 bg-slate-200" />
//               )}

//               <div className="space-y-1">
//                 {group.items.map((item) => {
//                   const Icon = item.icon;
//                   const active = isActive(item.href);

//                   return (
//                     <Link
//                       key={item.href}
//                       href={item.href}
//                       onClick={closeMobile}
//                       title={collapsed ? item.name : undefined}
//                       className={`
//                         group relative flex min-h-[40px] items-center gap-3
//                         overflow-hidden rounded-lg px-3 py-2.5
//                         text-[12px] font-semibold tracking-[0.1px]
//                         transition-colors duration-200
//                         ${
//                           active
//                             ? "text-white"
//                             : "text-slate-600 hover:bg-red-50 hover:text-red-600"
//                         }
//                         ${collapsed ? "justify-center px-0" : ""}
//                       `}
//                     >
//                       {/* Smooth Sliding Active Background */}
//                       {active && (
//                         <motion.span
//                           layoutId="bloodbank-active"
//                           className="absolute inset-0 rounded-lg bg-gradient-to-br from-red-600 to-rose-600 shadow-md shadow-red-200/50"
//                           transition={{
//                             type: "spring",
//                             stiffness: 380,
//                             damping: 32,
//                             mass: 0.8,
//                           }}
//                         />
//                       )}

//                       {/* Menu Icon */}
//                       <Icon
//                         size={18}
//                         strokeWidth={active ? 2.3 : 1.8}
//                         className="relative z-10 shrink-0 transition-transform duration-200 group-hover:scale-110"
//                       />

//                       {/* Menu Text & Badge */}
//                       {!collapsed && (
//                         <>
//                           <span className="relative z-10 flex-1 whitespace-nowrap">
//                             {item.name}
//                           </span>

//                           {item.badge && (
//                             <span
//                               className={`relative z-10 rounded-md px-1.5 py-0.5 text-[9px] font-bold ${
//                                 active
//                                   ? "bg-white/20 text-white"
//                                   : "bg-red-50 text-red-600"
//                               }`}
//                             >
//                               {item.badge}
//                             </span>
//                           )}
//                         </>
//                       )}
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Section */}
//         <div className="shrink-0 border-t border-slate-100 p-3">
          

//           {/* Logout */}
//           <button
//             onClick={() => {
//               // Connect your logout functionality here
//             }}
//             title={collapsed ? "Sign Out" : undefined}
//             className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 ${
//               collapsed ? "justify-center px-0" : ""
//             }`}
//           >
//             <LogOut size={17} />
//             {!collapsed && <span>Sign Out</span>}
//           </button>

//           {/* {!collapsed && (
//             <div className="mt-3 flex items-center justify-center gap-1 text-[9px] font-medium text-slate-400">
//               <Heart size={10} className="fill-red-500 text-red-500" />
//               Saving Lives, Together
//             </div>
//           )} */}
//         </div>
//       </motion.aside>
//     </>
//   );
// };

// export default Sidebar;





// new code 07-12-2026



"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import {
  LayoutDashboard,
  Users,
  Droplet,
  CalendarDays,
  Settings,
  LifeBuoy,
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
  Menu,
  Heart,
  Newspaper,
  Images,
} from "lucide-react";
import Image from "next/image";

const Sidebar = ({ collapsed, setCollapsed }) => {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  // const menuGroups = [
  //   {
  //     title: "OVERVIEW",
  //     items: [
  //       {
  //         name: "Dashboard",
  //         href: "/admin/dashboard",
  //         icon: LayoutDashboard,
  //       },
  //     ],
  //   },
  //   {
  //     title: "BLOOD MANAGEMENT",
  //     items: [
  //       {
  //         name: "Donors",
  //         href: "/admin/donors",
  //         icon: Users,
  //       },
  //       // {
  //       //   name: "Blood Inventory",
  //       //   href: "/admin/inventory",
  //       //   icon: Droplet,
  //       // },
  //     ],
  //   },
  //   {
  //     title: "OPERATIONS",
  //     items: [
  //       {
  //         name: "Blood Camps",
  //         href: "/admin/camps",
  //         icon: CalendarDays,
  //       },
  //     ],
  //   },
  //   {
  //     title: "PREFERENCES",
  //     items: [
  //       {
  //         name: "Settings",
  //         href: "/admin/settings",
  //         icon: Settings,
  //       },
  //       {
  //         name: "Help & Support",
  //         href: "/admin/support",
  //         icon: LifeBuoy,
  //       },
  //     ],
  //   },
  // ];

  const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "BLOOD MANAGEMENT",
    items: [
      {
        name: "Donors",
        href: "/admin/donors",
        icon: Users,
      },
      //  {
      //      name: "Blood Inventory",
      //      href: "/admin/inventory",
      //      icon: Droplet,
      //  },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      {
        name: "Blood Camps",
        href: "/admin/camps",
        icon: CalendarDays,
      },
    ],
  },
  {
    title: "CONTENT MANAGEMENT",
    items: [
      {
        name: "Blogs",
        href: "/admin/blog",
        icon: Newspaper,
      },
      {
        name: "Gallery",
        href: "/admin/gallery",
        icon: Images,
      },
    ],
  },
  {
    title: "PREFERENCES",
    items: [
      {
        name: "Settings",
        href: "/admin/settings",
        icon: Settings,
      },
      {
        name: "Help & Support",
        href: "/admin/support",
        icon: LifeBuoy,
      },
    ],
  },
];
  const isActive = (href) => {
    if (href === "/admin/dashboard") {
      return pathname === href || pathname === "/admin";
    }

    return pathname === href || pathname.startsWith(href + "/");
  };

  const closeMobile = () => setMobileOpen(false);

  // Logout Function
  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      // Change this URL according to your logout API
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Logout failed");
      }

      toast.success("Logged out successfully!");

      setShowLogout(false);

      router.replace("/auth/login");
      router.refresh();

    } catch (error) {
      toast.error(error.message || "Unable to logout");
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-200 lg:hidden"
      >
        <Menu size={18} />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: collapsed ? 68 : 224,
        }}
        transition={{
          duration: 0.28,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`
          fixed inset-y-2 left-2 z-50
          flex h-[calc(100vh-16px)] flex-col
          overflow-visible rounded-2xl
          border border-rose-100/80
          bg-gradient-to-b from-white via-white to-rose-50/50
          shadow-[0_8px_35px_rgba(225,29,72,0.09)]
          transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-[120%]"}
          lg:translate-x-0
        `}
        style={{
          width: collapsed ? 68 : 224,
        }}
      >
        {/* Logo */}
        <div className="flex h-[66px] shrink-0 items-center justify-between border-b border-rose-100 px-3">
          <Link
            href="/admin/dashboard"
            onClick={closeMobile}
            className="flex min-w-0 items-center gap-2.5"
          >
            {/* <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-red-600 to-rose-600 text-white shadow-md shadow-red-200">
              <Droplet size={21} fill="white" strokeWidth={1.5} />
            </div> */}

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-red-600 to-rose-600 shadow-md shadow-red-200">
            <Image
              src="/images/logo.png"
              alt="Blood Bank Logo"
              width={30}
              height={30}
              className="h-9 w-9 object-contain"
            />
          </div>

            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="min-w-0"
              >
                <h2 className="whitespace-nowrap text-[12px] font-extrabold tracking-tight text-slate-800">
                  Jabalpur{" "}
                  <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                    Blood Bank
                  </span>
                </h2>

                <p className="mt-0.5 text-[8px] font-bold tracking-[1.5px] text-rose-400">
                  ADMINISTRATION
                </p>
              </motion.div>
            )}
          </Link>

          <button
            onClick={closeMobile}
            className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-red-600 lg:hidden"
          >
            <X size={17} />
          </button>
        </div>

        {/* Collapse */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-2.5 top-[76px] z-30 hidden h-6 w-6 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-600 shadow-sm transition hover:scale-110 hover:bg-rose-50 lg:flex"
        >
          {collapsed ? (
            <ChevronRight size={13} />
          ) : (
            <ChevronLeft size={13} />
          )}
        </button>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-2.5 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {menuGroups.map((group) => (
            <div key={group.title} className="mb-5">
              {!collapsed ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-2 px-2 text-[8px] font-extrabold tracking-[1.5px] text-rose-400"
                >
                  {group.title}
                </motion.p>
              ) : (
                <div className="mx-auto mb-3 h-px w-6 bg-rose-200" />
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                      title={collapsed ? item.name : undefined}
                      className={`
                        group relative flex min-h-[36px]
                        items-center gap-2.5 overflow-hidden
                        rounded-xl px-2.5 py-2
                        text-[11px] font-semibold
                        transition-colors duration-200
                        ${
                          active
                            ? "text-white"
                            : "text-slate-600 hover:bg-rose-50 hover:text-red-600"
                        }
                        ${collapsed ? "justify-center px-0" : ""}
                      `}
                    >
                      {active && (
                        <motion.span
                          layoutId="bloodbank-active"
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 shadow-md shadow-red-200/60"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}

                      <Icon
                        size={16}
                        strokeWidth={active ? 2.3 : 1.8}
                        className="relative z-10 shrink-0 transition-transform group-hover:scale-110"
                      />

                      {!collapsed && (
                        <span className="relative z-10 whitespace-nowrap">
                          {item.name}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="shrink-0 border-t border-rose-100 p-2.5">
          {/* {!collapsed && (
            <div className="mb-2 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 px-2.5 py-2">
              <Heart size={13} className="fill-red-500 text-red-500" />
              <span className="text-[9px] font-semibold text-rose-600">
                Saving Lives, Together
              </span>
            </div>
          )} */}

          <button
            onClick={() => setShowLogout(true)}
            title={collapsed ? "Sign Out" : undefined}
            className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[11px] font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <LogOut size={16} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Logout Confirmation */}
      <AnimatePresence>
        {showLogout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
            onClick={() => !logoutLoading && setShowLogout(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[320px] rounded-2xl border border-rose-100 bg-white p-5 shadow-2xl shadow-red-900/10"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-100 to-rose-100 text-red-600">
                <LogOut size={22} />
              </div>

              <h3 className="text-center text-base font-bold text-slate-800">
                Sign Out?
              </h3>

              <p className="mt-1.5 text-center text-xs leading-5 text-slate-500">
                Are you sure you want to logout from your admin account?
              </p>

              <div className="mt-5 flex gap-2">
                <button
                  disabled={logoutLoading}
                  onClick={() => setShowLogout(false)}
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  disabled={logoutLoading}
                  onClick={handleLogout}
                  className="flex-1 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-3 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {logoutLoading ? "Signing Out..." : "Yes, Logout"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;


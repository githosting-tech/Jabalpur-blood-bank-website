
// "use client";

// import React, { useState } from "react";
// import { usePathname } from "next/navigation";
// import {
//   Search,
//   Bell,
//   ChevronDown,
//   UserRound,
//   Settings,
//   LogOut,
//   HelpCircle,
//   Droplet,
//   Menu,
//   X,
// } from "lucide-react";

// const Header = () => {
//   const pathname = usePathname();

//   const [profileOpen, setProfileOpen] = useState(false);
//   const [notificationOpen, setNotificationOpen] = useState(false);
//   const [search, setSearch] = useState("");

//   const pageTitles = {
//     "/admin": "Dashboard",
//     "/admin/dashboard": "Dashboard",
//     "/admin/donors": "Donors",
//     "/admin/donors/add": "Add New Donor",
//     "/admin/inventory": "Blood Inventory",
//     "/admin/requests": "Blood Requests",
//     "/admin/donations": "Donations",
//     "/admin/camps": "Blood Camps",
//     "/admin/hospitals": "Hospitals",
//     "/admin/reports": "Reports & Analytics",
//     "/admin/settings": "Settings",
//     "/admin/support": "Help & Support",
//   };

//   const pageTitle =
//     pageTitles[pathname] ||
//     Object.entries(pageTitles).find(
//       ([path]) => path !== "/admin" && pathname.startsWith(path + "/")
//     )?.[1] ||
//     "Admin Panel";

//   return (
//     <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

//       {/* Left Section */}
//       <div className="min-w-0">
//         {/* <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400">
//           <span>Admin</span>
//           <span>/</span>
//           <span className="text-red-500">Dashboard</span>
//         </div>

//         <h1 className="mt-1 truncate text-[17px] font-bold tracking-tight text-slate-800">
//           {pageTitle}
//         </h1> */}
//       </div>

//       {/* Right Section */}
//       <div className="flex shrink-0 items-center gap-2 sm:gap-4">

//         {/* Search */}
//         <div className="hidden h-10 w-52 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 transition focus-within:border-red-300 focus-within:bg-white md:flex lg:w-64">
//           <Search size={17} className="shrink-0 text-slate-400" />

//           <input
//             type="text"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search anything..."
//             className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
//           />

//           <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">
//             /
//           </span>
//         </div>

//         {/* Blood Bank Status */}
//         <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 xl:flex">
//           <Droplet size={15} className="text-red-500" />
//           <span className="text-[10px] font-semibold text-emerald-700">
//             System Online
//           </span>
//           <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//         </div>

//         {/* Notifications */}
//         <div className="relative">
//           <button
//             onClick={() => {
//               setNotificationOpen(!notificationOpen);
//               setProfileOpen(false);
//             }}
//             className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-500 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600"
//           >
//             <Bell size={19} />

//             <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
//           </button>

//           {notificationOpen && (
//             <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl">
//               <div className="flex items-center justify-between border-b border-slate-100 p-4">
//                 <h3 className="text-sm font-bold text-slate-800">
//                   Notifications
//                 </h3>
//                 <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-600">
//                   2 New
//                 </span>
//               </div>

//               <div className="divide-y divide-slate-50">
//                 <div className="flex gap-3 p-4 hover:bg-slate-50">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
//                     <Droplet size={18} />
//                   </div>
//                   <div>
//                     <p className="text-xs font-semibold text-slate-700">
//                       Blood Request Update
//                     </p>
//                     <p className="mt-1 text-[10px] text-slate-400">
//                       New blood request received.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex gap-3 p-4 hover:bg-slate-50">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
//                     <UserRound size={18} />
//                   </div>
//                   <div>
//                     <p className="text-xs font-semibold text-slate-700">
//                       New Donor Registered
//                     </p>
//                     <p className="mt-1 text-[10px] text-slate-400">
//                       A new donor has registered.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 onClick={() => setNotificationOpen(false)}
//                 className="w-full border-t border-slate-100 p-3 text-xs font-semibold text-red-600 hover:bg-red-50"
//               >
//                 Close Notifications
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Profile */}
//         <div className="relative border-l border-slate-100 pl-2 sm:pl-4">
//           <button
//             onClick={() => {
//               setProfileOpen(!profileOpen);
//               setNotificationOpen(false);
//             }}
//             className="flex items-center gap-2.5 rounded-xl p-1.5 transition hover:bg-slate-50"
//           >
//             <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-600 text-sm font-bold text-white shadow-sm shadow-red-200">
//               A
//             </div>

//             <div className="hidden text-left sm:block">
//               <p className="text-xs font-bold text-slate-800">
//                 Admin User
//               </p>
//               <p className="mt-0.5 text-[10px] text-slate-400">
//                 Super Admin
//               </p>
//             </div>

//             <ChevronDown
//               size={15}
//               className={`hidden text-slate-400 transition sm:block ${
//                 profileOpen ? "rotate-180" : ""
//               }`}
//             />
//           </button>

//           {profileOpen && (
//             <div className="absolute right-0 top-12 z-50 w-52 overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
//               <div className="border-b border-slate-100 px-3 py-3">
//                 <p className="text-xs font-bold text-slate-800">
//                   Admin User
//                 </p>
//                 <p className="mt-1 text-[10px] text-slate-400">
//                   administrator@bloodbank.com
//                 </p>
//               </div>

//               <div className="space-y-1 py-2">
//                 <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-red-50 hover:text-red-600">
//                   <UserRound size={16} />
//                   My Profile
//                 </button>

//                 <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-red-50 hover:text-red-600">
//                   <Settings size={16} />
//                   Account Settings
//                 </button>

//                 <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-red-50 hover:text-red-600">
//                   <HelpCircle size={16} />
//                   Help & Support
//                 </button>
//               </div>

//               <div className="border-t border-slate-100 pt-2">
//                 <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50">
//                   <LogOut size={16} />
//                   Sign Out
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;




"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  HelpCircle,
  Droplet,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  const pageTitles = {
    "/admin": "Dashboard",
    "/admin/dashboard": "Dashboard",
    "/admin/donors": "Donors",
    "/admin/donors/add": "Add New Donor",
    "/admin/inventory": "Blood Inventory",
    "/admin/requests": "Blood Requests",
    "/admin/donations": "Donations",
    "/admin/camps": "Blood Camps",
    "/admin/hospitals": "Hospitals",
    "/admin/reports": "Reports & Analytics",
    "/admin/settings": "Settings",
    "/admin/support": "Help & Support",
  };

  const pageTitle =
    pageTitles[pathname] ||
    Object.entries(pageTitles).find(
      ([path]) => path !== "/admin" && pathname.startsWith(path + "/")
    )?.[1] ||
    "Admin Panel";

  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Logout failed");
      }

      toast.success("Logged out successfully!");
      router.replace("/auth/login");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Unable to logout");
    } finally {
      setLogoutLoading(false);
    }
  };

  const closeDropdowns = () => {
    setProfileOpen(false);
    setNotificationOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 px-2 pt-2">
      <div className="flex h-[62px] items-center justify-between gap-2 rounded-2xl border border-rose-100/80 bg-white/95 px-3 shadow-[0_5px_25px_rgba(225,29,72,0.07)] backdrop-blur-xl sm:px-5">

        {/* Left Section */}
        <div className="min-w-0">
          {/* <div className="flex items-center gap-1.5 text-[9px] font-semibold text-slate-400">
            <span>Admin</span>
            <span>/</span>
            <span className="text-red-600">{pageTitle}</span>
          </div>

          <h1 className="mt-0.5 truncate text-[14px] font-extrabold tracking-tight text-slate-800">
            {pageTitle}
          </h1> */}
        </div>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Search */}
          <div className="hidden h-9 w-48 items-center gap-2 rounded-xl border border-rose-100 bg-rose-50/50 px-3 transition-all duration-200 focus-within:border-red-300 focus-within:bg-white focus-within:shadow-sm focus-within:shadow-red-100 md:flex lg:w-56">
            <Search size={15} className="shrink-0 text-rose-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search anything..."
              className="w-full bg-transparent text-[11px] font-medium text-slate-700 outline-none placeholder:text-slate-400"
            />

            <span className="rounded border border-rose-100 bg-white px-1.5 py-0.5 text-[9px] text-rose-400">
              /
            </span>
          </div>

          {/* System Status */}
          <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/70 px-3 py-2 xl:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>

            <span className="text-[10px] font-bold text-emerald-700">
              System Online
            </span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationOpen(!notificationOpen);
                setProfileOpen(false);
              }}
              className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${
                notificationOpen
                  ? "border-red-200 bg-gradient-to-br from-red-50 to-rose-50 text-red-600"
                  : "border-rose-100 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-red-600"
              }`}
            >
              <Bell size={17} />

              <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
            </button>

            <AnimatePresence>
              {notificationOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  className="absolute right-0 top-12 z-50 w-[280px] overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-xl shadow-red-900/10"
                >
                  <div className="flex items-center justify-between border-b border-rose-100 bg-gradient-to-r from-red-50 to-rose-50 p-3.5">
                    <div>
                      <h3 className="text-xs font-extrabold text-slate-800">
                        Notifications
                      </h3>
                      <p className="mt-0.5 text-[9px] text-slate-500">
                        Stay updated with activities
                      </p>
                    </div>

                    <span className="rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-2.5 py-1 text-[9px] font-bold text-white">
                      2 New
                    </span>
                  </div>

                  <div className="divide-y divide-rose-50">
                    <div className="flex gap-3 p-3.5 transition hover:bg-rose-50/50">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <Droplet size={17} />
                      </div>

                      <div>
                        <p className="text-[11px] font-bold text-slate-700">
                          Blood Request Update
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          New blood request received.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 p-3.5 transition hover:bg-rose-50/50">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                        <UserRound size={17} />
                      </div>

                      <div>
                        <p className="text-[11px] font-bold text-slate-700">
                          New Donor Registered
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          A new donor has registered.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setNotificationOpen(false)}
                    className="w-full border-t border-rose-100 bg-rose-50/50 p-3 text-[10px] font-bold text-red-600 transition hover:bg-rose-100"
                  >
                    Close Notifications
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="relative border-l border-rose-100 pl-2 sm:pl-3">
            <button
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationOpen(false);
              }}
              className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-rose-50"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-red-600 via-red-600 to-rose-600 text-xs font-extrabold text-white shadow-sm shadow-red-200">
                A
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-[11px] font-bold text-slate-800">
                  Admin User
                </p>
                <p className="text-[9px] font-medium text-rose-400">
                  Super Admin
                </p>
              </div>

              <ChevronDown
                size={14}
                className={`hidden text-slate-400 transition duration-200 sm:block ${
                  profileOpen ? "rotate-180 text-red-600" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-rose-100 bg-white p-2 shadow-xl shadow-red-900/10"
                >
                  <div className="rounded-xl bg-gradient-to-r from-red-50 to-rose-50 px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-600 text-xs font-bold text-white">
                        A
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-800">
                          Admin User
                        </p>
                        <p className="truncate text-[9px] text-slate-500">
                          administrator@bloodbank.com
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 py-2">
                    <button
                      onClick={() => {
                        closeDropdowns();
                        router.push("/admin/settings");
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[11px] font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-red-600"
                    >
                      <UserRound size={15} />
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        closeDropdowns();
                        router.push("/admin/settings");
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[11px] font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-red-600"
                    >
                      <Settings size={15} />
                      Account Settings
                    </button>

                    <button
                      onClick={() => {
                        closeDropdowns();
                        router.push("/admin/support");
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[11px] font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-red-600"
                    >
                      <HelpCircle size={15} />
                      Help & Support
                    </button>
                  </div>

                  <div className="border-t border-rose-100 pt-2">
                    <button
                      onClick={handleLogout}
                      disabled={logoutLoading}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[11px] font-bold text-red-600 transition hover:bg-gradient-to-r hover:from-red-50 hover:to-rose-50 disabled:opacity-50"
                    >
                      <LogOut size={15} />
                      {logoutLoading ? "Signing Out..." : "Sign Out"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

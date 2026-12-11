
// "use client";

// import React, { useMemo, useState } from "react";
// import {
//   Users,
//   UserPlus,
//   HeartPulse,
//   Activity,
//   Search,
//   Eye,
//   Pencil,
//   Trash2,
//   Phone,
//   Mail,
//   MapPin,
//   Plus,
//   ChevronLeft,
//   ChevronRight,
//   Droplet,
//   Download,
// } from "lucide-react";
// import { motion } from "framer-motion";
// import toast from "react-hot-toast";


// import DonorForm from "./components/DonorForm";
// import Modal from "@/app/components/common/Modal";
// import apiServices from "@/app/services/apiSevices";
// import useSWR from 'swr'

// const initialDonors = [
//   {
//     id: 1,
//     name: "Rahul Sharma",
//     email: "rahul@gmail.com",
//     phone: "9876543210",
//     bloodGroup: "O+",
//     gender: "Male",
//     city: "Jabalpur",
//     lastDonation: "12 Nov 2026",
//     status: "Active",
//   },
//   {
//     id: 2,
//     name: "Priya Verma",
//     email: "priya@gmail.com",
//     phone: "9876543211",
//     bloodGroup: "A+",
//     gender: "Female",
//     city: "Jabalpur",
//     lastDonation: "05 Oct 2026",
//     status: "Active",
//   },
//   {
//     id: 3,
//     name: "Amit Patel",
//     email: "amit@gmail.com",
//     phone: "9876543212",
//     bloodGroup: "B+",
//     gender: "Male",
//     city: "Katni",
//     lastDonation: "20 Sep 2026",
//     status: "Inactive",
//   },
//   {
//     id: 4,
//     name: "Sneha Gupta",
//     email: "sneha@gmail.com",
//     phone: "9876543213",
//     bloodGroup: "AB+",
//     gender: "Female",
//     city: "Jabalpur",
//     lastDonation: "18 Nov 2026",
//     status: "Active",
//   },
//   {
//     id: 5,
//     name: "Vikash Yadav",
//     email: "vikash@gmail.com",
//     phone: "9876543214",
//     bloodGroup: "O-",
//     gender: "Male",
//     city: "Narsinghpur",
//     lastDonation: "Not donated",
//     status: "Pending",
//   },
//   {
//     id: 6,
//     name: "Anjali Singh",
//     email: "anjali@gmail.com",
//     phone: "9876543215",
//     bloodGroup: "B-",
//     gender: "Female",
//     city: "Jabalpur",
//     lastDonation: "01 Aug 2026",
//     status: "Active",
//   },
// ];

// export default function Donarpage() {
//   const [donors, setDonors] = useState(initialDonors);
//   const [search, setSearch] = useState("");
//   const [bloodGroup, setBloodGroup] = useState("All");
//   const [status, setStatus] = useState("All");
//   const [page, setPage] = useState(1);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingDonor, setEditingDonor] = useState(null);




//   // apis 


//   const {data,error,isLoading} = useSWR('donors',apiServices.get)
//   console.log(data?.data)
//   // const donors = data?.data || []
 

//   const filteredDonors = useMemo(() => {
//     return donors.filter((donor) => {
//       const query = search.toLowerCase();

//       const matchesSearch =
//         donor.name.toLowerCase().includes(query) ||
//         donor.email.toLowerCase().includes(query) ||
//         donor.phone.includes(query);

//       const matchesBlood =
//         bloodGroup === "All" || donor.bloodGroup === bloodGroup;

//       const matchesStatus =
//         status === "All" || donor.status === status;

//       return matchesSearch && matchesBlood && matchesStatus;
//     });
//   }, [donors, search, bloodGroup, status]);

//   const pageSize = 5;
//   const totalPages = Math.max(1, Math.ceil(filteredDonors.length / pageSize));
//   const currentPage = Math.min(page, totalPages);

//   const visibleDonors = filteredDonors.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize
//   );

//   // Statistics
//   const stats = [
//     {
//       title: "Total Donors",
//       value: donors.length.toLocaleString("en-IN"),
//       icon: Users,
//       gradient: "from-red-600 to-rose-500",
//       change: "Registered donors",
//     },
//     {
//       title: "Active Donors",
//       value: donors.filter((d) => d.status === "Active").length,
//       icon: HeartPulse,
//       gradient: "from-emerald-600 to-green-400",
//       change: "Available donors",
//     },
//     {
//       title: "Inactive Donors",
//       value: donors.filter((d) => d.status === "Inactive").length,
//       icon: Activity,
//       gradient: "from-orange-500 to-amber-400",
//       change: "Inactive records",
//     },
//     {
//       title: "New Donors",
//       value: donors.filter((d) => d.status === "Pending").length,
//       icon: UserPlus,
//       gradient: "from-violet-600 to-purple-400",
//       change: "Pending records",
//     },
//   ];

//   // Add / Update Donor
//   const handleSaveDonor = (data) => {
//     if (editingDonor) {
//       setDonors((prev) =>
//         prev.map((d) =>
//           d.id === editingDonor.id
//             ? {
//                 ...d,
//                 name: data.fullName,
//                 ...data,
//               }
//             : d
//         )
//       );

//       toast.success("Donor updated successfully!");
//     } else {
//       const newDonor = {
//         id: Date.now(),
//         name: data.fullName,
//         email: data.email,
//         phone: data.phone,
//         bloodGroup: data.bloodGroup,
//         gender: data.gender,
//         city: data.city,
//         lastDonation: data.lastDonation
//           ? new Date(data.lastDonation).toLocaleDateString("en-IN")
//           : "Not donated",
//         status: "Active",
//         ...data,
//       };

//       setDonors((prev) => [newDonor, ...prev]);
//       setPage(1);
//       setSearch("");
//       setBloodGroup("All");
//       setStatus("All");

//       toast.success("Donor added successfully!");
//     }

//     setIsModalOpen(false);
//     setEditingDonor(null);
//   };

//   // Edit Donor
//   const handleEdit = (donor) => {
//     setEditingDonor(donor);
//     setIsModalOpen(true);
//   };

//   // Delete Donor
//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this donor?")) return;

//     setDonors((prev) => prev.filter((d) => d.id !== id));
//     toast.success("Donor deleted successfully!");
//   };

//   // Export CSV
//   const handleExport = () => {
//     const headers = [
//       "Name",
//       "Email",
//       "Phone",
//       "Blood Group",
//       "Gender",
//       "City",
//       "Last Donation",
//       "Status",
//     ];

//     const rows = filteredDonors.map((d) => [
//       d.name,
//       d.email,
//       d.phone,
//       d.bloodGroup,
//       d.gender,
//       d.city,
//       d.lastDonation,
//       d.status,
//     ]);

//     const csv = [headers, ...rows]
//       .map((row) =>
//         row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
//       )
//       .join("\n");

//     const blob = new Blob(["\uFEFF" + csv], {
//       type: "text/csv;charset=utf-8;",
//     });

//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");

//     link.href = url;
//     link.download = "blood-bank-donors.csv";
//     link.click();

//     URL.revokeObjectURL(url);
//     toast.success("Donor list exported!");
//   };

//   const statusStyle = {
//     Active: "bg-green-50 text-green-700",
//     Inactive: "bg-gray-100 text-gray-600",
//     Pending: "bg-orange-50 text-orange-600",
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">

//       {/* Header */}
//       <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//         <div>
//           <div className="mb-1 flex items-center gap-2 text-xs text-gray-400">
//             <span>Dashboard</span>
//             <span>/</span>
//             <span className="font-semibold text-red-600">Donors</span>
//           </div>

//           <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
//             Donors Management
//           </h1>

//           <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//             Manage and monitor all registered blood donors.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={handleExport}
//             className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
//           >
//             <Download size={16} />
//             Export
//           </button>

//           <button
//             onClick={() => {
//               setEditingDonor(null);
//               setIsModalOpen(true);
//             }}
//             className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
//           >
//             <Plus size={17} />
//             Add Donor
//           </button>
//         </div>
//       </div>

//       {/* Statistics Cards */}
  
// <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
//   {stats.map((item, index) => {
//     const Icon = item.icon;

//     return (
//       <motion.div
//         key={item.title}
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: index * 0.06 }}
//         className="group relative overflow-hidden rounded-xl border border-red-100/80 bg-gradient-to-br from-white via-red-50 to-rose-100/80 p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-3.5"
//       >
//         {/* Watermark */}
//         <Icon
//           size={58}
//           strokeWidth={1.2}
//           className="pointer-events-none absolute -bottom-3 -right-2 rotate-[-12deg] text-red-500/[0.08] transition-transform duration-500 group-hover:scale-110"
//         />

//         <div className="relative z-10 flex items-start justify-between">
//           <div>
//             <p className="text-[11px] font-medium text-red-700/75 sm:text-xs">
//               {item.title}
//             </p>

//             <h2 className="mt-1.5 text-xl font-bold tracking-tight text-red-700 sm:text-2xl">
//               {item.value}
//             </h2>

//             {/* <p className="mt-1 text-[10px] text-gray-500">
//               {item.change}
//             </p> */}
//           </div>

//           <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-400 p-2 text-white shadow-sm shadow-red-200">
//             <Icon size={17} strokeWidth={2} />
//           </div>
//         </div>
//       </motion.div>
//     );
//   })}
// </div>


//       {/* Donor Table */}
//       <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

//         {/* Table Header */}
//         <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center">
//           <div>
//             <h2 className="text-sm font-bold text-gray-800">
//               All Donors
//             </h2>
//             <p className="mt-1 text-xs text-gray-400">
//               {filteredDonors.length} donors found
//             </p>
//           </div>

//           <div className="flex flex-col gap-2 sm:flex-row">
//             {/* Search */}
//             <div className="relative">
//               <Search
//                 size={16}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               />
//               <input
//                 type="text"
//                 placeholder="Search donor..."
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setPage(1);
//                 }}
//                 className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-xs outline-none transition focus:border-red-400 focus:bg-white sm:w-52"
//               />
//             </div>

//             {/* Blood Group */}
//             <select
//               value={bloodGroup}
//               onChange={(e) => {
//                 setBloodGroup(e.target.value);
//                 setPage(1);
//               }}
//               className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 outline-none focus:border-red-400"
//             >
//               <option value="All">All Blood Groups</option>
//               {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
//                 (group) => (
//                   <option key={group} value={group}>{group}</option>
//                 )
//               )}
//             </select>

//             {/* Status */}
//             <select
//               value={status}
//               onChange={(e) => {
//                 setStatus(e.target.value);
//                 setPage(1);
//               }}
//               className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 outline-none focus:border-red-400"
//             >
//               <option value="All">All Status</option>
//               <option value="Active">Active</option>
//               <option value="Inactive">Inactive</option>
//               <option value="Pending">Pending</option>
//             </select>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="w-full overflow-x-auto">
//           <table className="w-full min-w-[900px] text-left">
//             <thead>
//               <tr className="bg-gray-50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
//                 <th className="px-4 py-3">Donor Information</th>
//                 <th className="px-4 py-3">Blood Group</th>
//                 <th className="px-4 py-3">Contact</th>
//                 <th className="px-4 py-3">Location</th>
//                 <th className="px-4 py-3">Last Donation</th>
//                 <th className="px-4 py-3">Status</th>
//                 <th className="px-4 py-3 text-center">Actions</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-100">
//               {visibleDonors.map((donor, index) => (
//                 <motion.tr
//                   key={donor.id}
//                   initial={{ opacity: 0, y: 6 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.03 }}
//                   className="transition hover:bg-red-50/30"
//                 >
//                   <td className="px-4 py-3">
//                     <div className="flex items-center gap-2.5">
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-xs font-bold text-white">
//                         {donor.name
//                           .split(" ")
//                           .map((n) => n[0])
//                           .join("")}
//                       </div>

//                       <div>
//                         <p className="text-xs font-semibold text-gray-800">
//                           {donor.name}
//                         </p>
//                         <p className="mt-0.5 text-[10px] text-gray-400">
//                           ID: DON-{String(donor.id).padStart(4, "0")}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="px-4 py-3">
//                     <span className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-red-50 to-rose-50 px-2.5 py-1.5 text-xs font-bold text-red-600">
//                       <Droplet size={13} fill="currentColor" />
//                       {donor.bloodGroup}
//                     </span>
//                   </td>

//                   <td className="px-4 py-3">
//                     <p className="flex items-center gap-1.5 text-[11px] text-gray-600">
//                       <Phone size={12} className="text-gray-400" />
//                       {donor.phone}
//                     </p>
//                     <p className="mt-1.5 flex items-center gap-1.5 text-[10px] text-gray-400">
//                       <Mail size={12} />
//                       {donor.email || "N/A"}
//                     </p>
//                   </td>

//                   <td className="px-4 py-3">
//                     <p className="flex items-center gap-1.5 text-xs text-gray-600">
//                       <MapPin size={13} className="text-gray-400" />
//                       {donor.city}
//                     </p>
//                   </td>

//                   <td className="px-4 py-3 text-xs text-gray-500">
//                     {donor.lastDonation}
//                   </td>

//                   <td className="px-4 py-3">
//                     <span
//                       className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyle[donor.status]}`}
//                     >
//                       {donor.status}
//                     </span>
//                   </td>

//                   <td className="px-4 py-3">
//                     <div className="flex items-center justify-center gap-1">
//                       <button
//                         title="View Donor"
//                         onClick={() =>
//                           toast(`${donor.name} - ${donor.bloodGroup}`)
//                         }
//                         className="rounded-lg p-1.5 text-blue-500 transition hover:bg-blue-50"
//                       >
//                         <Eye size={15} />
//                       </button>

//                       <button
//                         title="Edit Donor"
//                         onClick={() => handleEdit(donor)}
//                         className="rounded-lg p-1.5 text-green-600 transition hover:bg-green-50"
//                       >
//                         <Pencil size={15} />
//                       </button>

//                       <button
//                         title="Delete Donor"
//                         onClick={() => handleDelete(donor.id)}
//                         className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50"
//                       >
//                         <Trash2 size={15} />
//                       </button>
//                     </div>
//                   </td>
//                 </motion.tr>
//               ))}

//               {visibleDonors.length === 0 && (
//                 <tr>
//                   <td colSpan={7} className="px-5 py-12 text-center">
//                     <Users className="mx-auto mb-2 text-gray-300" size={32} />
//                     <p className="text-sm font-semibold text-gray-600">
//                       No donors found
//                     </p>
//                     <p className="mt-1 text-xs text-gray-400">
//                       Try changing your search or filters.
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-4 py-3 sm:flex-row">
//           <p className="text-xs text-gray-500">
//             Showing{" "}
//             {filteredDonors.length === 0
//               ? 0
//               : (currentPage - 1) * pageSize + 1}
//             {" - "}
//             {Math.min(currentPage * pageSize, filteredDonors.length)} of{" "}
//             {filteredDonors.length} donors
//           </p>

//           <div className="flex items-center gap-2">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setPage((p) => p - 1)}
//               className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-50 disabled:opacity-40"
//             >
//               <ChevronLeft size={16} />
//             </button>

//             <span className="rounded-lg bg-gradient-to-r from-red-600 to-rose-600 px-3 py-1.5 text-xs font-semibold text-white">
//               {currentPage} / {totalPages}
//             </span>

//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setPage((p) => p + 1)}
//               className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-50 disabled:opacity-40"
//             >
//               <ChevronRight size={16} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Common Modal + Donor Form */}
//       {/* <Modal
//         isOpen={isModalOpen}
//         onClose={() => {
//           setIsModalOpen(false);
//           setEditingDonor(null);
//         }}
//         title={editingDonor ? "Edit Donor" : "Add New Donor"}
//         subtitle={
//           editingDonor
//             ? "Update donor information"
//             : "Register a new blood donor"
//         }
//       >
//         <DonorForm
//           key={editingDonor?.id || "new-donor"}
//           initialData={
//             editingDonor
//               ? {
//                   fullName: editingDonor.name,
//                   ...editingDonor,
//                 }
//               : undefined
//           }
//           onSubmit={handleSaveDonor}
//           onCancel={() => {
//             setIsModalOpen(false);
//             setEditingDonor(null);
//           }}
//         />
//       </Modal> */}

//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         title="Add New Donor"
//         subtitle="Register a new blood donor"
//         size="xl"
//       >
//         <DonorForm
//           onSubmit={handleSaveDonor}
//           onCancel={() => setIsModalOpen(false)}
//         />
//       </Modal>
//     </div>
//   );
// }


"use client";

import React, { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  HeartPulse,
  Activity,
  Search,
  Eye,
  Pencil,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Plus,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Download,
  RefreshCw,
  CalendarDays,
  Weight,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import useSWR from "swr";

import DonorForm from "./components/DonorForm";
import Modal from "@/app/components/common/Modal";
import apiServices from "@/app/services/apiSevices";
import { getLocalStorage } from "@/app/utils/localStorage";

/* =========================================
   HELPERS
========================================= */

const formatDate = (date) => {
  if (!date) return "Not donated";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not donated";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// API ISO date ko input[type=date] format mein convert karega
const formatInputDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return String(date).slice(0, 10);
  }

  return parsedDate.toISOString().slice(0, 10);
};

// API snake_case fields ko frontend fields mein convert karega
const normalizeDonor = (donor) => ({
  ...donor,
  id: donor.id,
  name: donor.full_name || "",
  fullName: donor.full_name || "",
  email: donor.email || "",
  phone: donor.phone || "",
  bloodGroup: donor.blood_group || "",
  gender: donor.gender || "",
  dob: formatInputDate(donor.dob),
  city: donor.city || "",
  address: donor.address || "",
  weight: donor.weight || "",
  lastDonation: formatInputDate(donor.last_donation),
  healthCondition: donor.health_condition || "",
  donorImage: donor.donor_image || "",
  status: donor.status || "Pending",
});

const statusStyle = {
  Active: "bg-green-50 text-green-700 border-green-100",
  Inactive: "bg-gray-100 text-gray-600 border-gray-200",
  Pending: "bg-orange-50 text-orange-600 border-orange-100",
};

/* =========================================
   PAGE
========================================= */

export default function Donarpage() {
  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDonor, setEditingDonor] = useState(null);
  const [viewingDonor, setViewingDonor] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  /* =========================================
     GET DONORS API
     Expected response:
     { success: true, data: [...] }
  ========================================= */

  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR("donors", apiServices.get);

  const donors = useMemo(() => {
    const apiDonors = Array.isArray(data?.data) ? data.data : [];

    return apiDonors.map(normalizeDonor);
  }, [data]);

  /* =========================================
     SEARCH + FILTER
  ========================================= */

  const filteredDonors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return donors.filter((donor) => {
      const matchesSearch =
        donor.name.toLowerCase().includes(query) ||
        donor.email.toLowerCase().includes(query) ||
        donor.phone.includes(query) ||
        donor.city.toLowerCase().includes(query);

      const matchesBlood =
        bloodGroup === "All" || donor.bloodGroup === bloodGroup;

      const matchesStatus =
        status === "All" || donor.status === status;

      return matchesSearch && matchesBlood && matchesStatus;
    });
  }, [donors, search, bloodGroup, status]);

  /* =========================================
     PAGINATION
  ========================================= */

  const pageSize = 5;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDonors.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleDonors = filteredDonors.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  /* =========================================
     STATISTICS
  ========================================= */

  const stats = [
    {
      title: "Total Donors",
      value: donors.length,
      icon: Users,
    },
    {
      title: "Active Donors",
      value: donors.filter((d) => d.status === "Active").length,
      icon: HeartPulse,
    },
    {
      title: "Inactive Donors",
      value: donors.filter((d) => d.status === "Inactive").length,
      icon: Activity,
    },
    {
      title: "New Donors",
      value: donors.filter((d) => d.status === "Pending").length,
      icon: UserPlus,
    },
  ];

  /* =========================================
     OPEN ADD MODAL
  ========================================= */

  const handleAdd = () => {
    setEditingDonor(null);
    setIsModalOpen(true);
  };

  /* =========================================
     OPEN EDIT MODAL
  ========================================= */

  const handleEdit = (donor) => {
    setEditingDonor(donor);
    setIsModalOpen(true);
  };

  /* =========================================
     CLOSE FORM MODAL
  ========================================= */

  const closeFormModal = () => {
    setIsModalOpen(false);
    setEditingDonor(null);
  };

  /* =========================================
     ADD / UPDATE DONOR API
     DonorForm sends FormData
  ========================================= */

  const user = getLocalStorage("user");
  // console.log(user?.id)

  const handleSaveDonor = async (formData) => {
    try {
       const user = getLocalStorage("user") || "null";
        if (user?.id) {
          formData.set("emp_id", user.id);
        }

        for (const [key, value] of formData.entries()) {
          console.log(key, value);
        }
     
      if (editingDonor) {
        await apiServices.put(
          `donors/${editingDonor.id}`,
          formData
        );

        toast.success("Donor updated successfully!");
      } else {
        await apiServices.post("donors", formData);

        toast.success("Donor added successfully!");

        setPage(1);
        setSearch("");
        setBloodGroup("All");
        setStatus("All");
      }

      await mutate();
      closeFormModal();
    } catch (error) {
      console.error("Save donor error:", error);
      toast.error(error.message || "Unable to save donor");
      throw error;
    }
  };

  /* =========================================
     DELETE DONOR API
  ========================================= */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this donor?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await apiServices.delete(`donors/${id}`);

      toast.success("Donor deleted successfully!");

      await mutate();
    } catch (error) {
      console.error("Delete donor error:", error);
      toast.error(error.message || "Unable to delete donor");
    } finally {
      setDeletingId(null);
    }
  };

  /* =========================================
     EXPORT CSV
  ========================================= */

  const handleExport = () => {
    if (!filteredDonors.length) {
      toast.error("No donor data available to export");
      return;
    }

    const headers = [
      "Donor ID",
      "Full Name",
      "Gender",
      "Date of Birth",
      "Blood Group",
      "Phone",
      "Email",
      "City",
      "Address",
      "Weight",
      "Last Donation",
      "Health Condition",
      "Status",
    ];

    const rows = filteredDonors.map((donor) => [
      donor.id,
      donor.name,
      donor.gender,
      formatDate(donor.dob),
      donor.bloodGroup,
      donor.phone,
      donor.email,
      donor.city,
      donor.address,
      donor.weight,
      formatDate(donor.lastDonation),
      donor.healthCondition,
      donor.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "blood-bank-donors.csv";
    link.click();

    URL.revokeObjectURL(url);

    toast.success("Donor list exported!");
  };

  /* =========================================
     RETRY API
  ========================================= */

  const handleRetry = () => {
    mutate();
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <div className="min-h-screen bg-slate-50 p-2">

      {/* HEADER */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          {/* <div className="mb-1 flex items-center gap-2 text-xs text-gray-400">
            <span>Dashboard</span>
            <span>/</span>
            <span className="font-semibold text-red-600">
              Donors
            </span>
          </div> */}

          <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
            Donors Management
          </h1>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Manage and monitor all registered blood donors.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            <Download size={16} />
            Export
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Plus size={17} />
            Add Donor
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="group relative overflow-hidden rounded-xl border border-red-100/80 bg-gradient-to-br from-white via-red-50 to-rose-100/80 p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-3.5"
            >
              <Icon
                size={58}
                strokeWidth={1.2}
                className="pointer-events-none absolute -bottom-3 -right-2 rotate-[-12deg] text-red-500/[0.08] transition-transform duration-500 group-hover:scale-110"
              />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-medium text-red-700/75 sm:text-xs">
                    {item.title}
                  </p>

                  <h2 className="mt-1.5 text-xl font-bold tracking-tight text-red-700 sm:text-2xl">
                    {item.value.toLocaleString("en-IN")}
                  </h2>
                </div>

                <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-400 p-2 text-white shadow-sm shadow-red-200">
                  <Icon size={17} strokeWidth={2} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* DONOR TABLE */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-sm font-bold text-gray-800">
              All Donors
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              {filteredDonors.length} donors found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">

            {/* SEARCH */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search donor..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-xs outline-none transition focus:border-red-400 focus:bg-white sm:w-52"
              />
            </div>

            {/* BLOOD GROUP FILTER */}
            <select
              value={bloodGroup}
              onChange={(e) => {
                setBloodGroup(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 outline-none focus:border-red-400"
            >
              <option value="All">All Blood Groups</option>

              {[
                "A+",
                "A-",
                "B+",
                "B-",
                "AB+",
                "AB-",
                "O+",
                "O-",
              ].map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            {/* STATUS FILTER */}
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 outline-none focus:border-red-400"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {/* LOADING */}
        {isLoading && (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-red-100 border-t-red-600" />
            <p className="text-xs font-medium text-gray-500">
              Loading donors...
            </p>
          </div>
        )}

        {/* API ERROR */}
        {!isLoading && error && (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <div className="mb-3 rounded-full bg-red-50 p-4 text-red-500">
              <RefreshCw size={25} />
            </div>

            <h3 className="text-sm font-bold text-gray-700">
              Unable to load donors
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              Please check your API connection and try again.
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 flex items-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2 text-xs font-semibold text-white"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        {/* TABLE */}
        {!isLoading && !error && (
          <>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead>
                  <tr className="bg-gray-50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    <th className="px-4 py-3">Donor Information</th>
                    <th className="px-4 py-3">Blood Group</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Last Donation</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {visibleDonors.map((donor, index) => (
                    <motion.tr
                      key={donor.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="transition hover:bg-red-50/30"
                    >
                      {/* DONOR INFORMATION */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          {donor.donorImage ? (
                            <img
                              src={donor.donorImage}
                              alt={donor.name}
                              className="h-9 w-9 shrink-0 rounded-full border border-red-100 object-cover"
                            />
                          ) : (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-xs font-bold text-white">
                              {donor.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()}
                            </div>
                          )}

                          <div>
                            <p className="text-xs font-semibold text-gray-800">
                              {donor.name}
                            </p>

                            <p className="mt-0.5 text-[10px] text-gray-400">
                              ID: DON-{String(donor.id).padStart(4, "0")}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* BLOOD GROUP */}
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-red-50 to-rose-50 px-2.5 py-1.5 text-xs font-bold text-red-600">
                          <Droplet size={13} fill="currentColor" />
                          {donor.bloodGroup || "N/A"}
                        </span>
                      </td>

                      {/* CONTACT */}
                      <td className="px-4 py-3">
                        <p className="flex items-center gap-1.5 text-[11px] text-gray-600">
                          <Phone size={12} className="text-gray-400" />
                          {donor.phone || "N/A"}
                        </p>

                        <p className="mt-1.5 flex items-center gap-1.5 text-[10px] text-gray-400">
                          <Mail size={12} />
                          {donor.email || "N/A"}
                        </p>
                      </td>

                      {/* LOCATION */}
                      <td className="px-4 py-3">
                        <p className="flex items-center gap-1.5 text-xs text-gray-600">
                          <MapPin size={13} className="text-gray-400" />
                          {donor.city || "N/A"}
                        </p>
                      </td>

                      {/* LAST DONATION */}
                      <td className="px-4 py-3 text-xs text-gray-500">
                        {formatDate(donor.lastDonation)}
                      </td>

                      {/* STATUS */}
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                            statusStyle[donor.status] ||
                            "bg-gray-100 text-gray-600 border-gray-200"
                          }`}
                        >
                          {donor.status}
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            title="View Donor"
                            onClick={() => setViewingDonor(donor)}
                            className="rounded-lg p-1.5 text-blue-500 transition hover:bg-blue-50"
                          >
                            <Eye size={15} />
                          </button>

                          <button
                            type="button"
                            title="Edit Donor"
                            onClick={() => handleEdit(donor)}
                            className="rounded-lg p-1.5 text-green-600 transition hover:bg-green-50"
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            type="button"
                            title="Delete Donor"
                            disabled={deletingId === donor.id}
                            onClick={() => handleDelete(donor.id)}
                            className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50 disabled:opacity-40"
                          >
                            {deletingId === donor.id ? (
                              <span className="block h-4 w-4 animate-spin rounded-full border-2 border-red-200 border-t-red-600" />
                            ) : (
                              <Trash2 size={15} />
                            )}
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}

                  {/* EMPTY STATE */}
                  {visibleDonors.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center">
                        <Users
                          className="mx-auto mb-2 text-gray-300"
                          size={32}
                        />

                        <p className="text-sm font-semibold text-gray-600">
                          No donors found
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Try changing your search or filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-4 py-3 sm:flex-row">
              <p className="text-xs text-gray-500">
                Showing{" "}
                {filteredDonors.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}
                {" - "}
                {Math.min(
                  currentPage * pageSize,
                  filteredDonors.length
                )}{" "}
                of {filteredDonors.length} donors
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-50 disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                </button>

                <span className="rounded-lg bg-gradient-to-r from-red-600 to-rose-600 px-3 py-1.5 text-xs font-semibold text-white">
                  {currentPage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-50 disabled:opacity-40"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ADD / EDIT DONOR MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeFormModal}
        title={editingDonor ? "Edit Donor" : "Add New Donor"}
        subtitle={
          editingDonor
            ? "Update donor information"
            : "Register a new blood donor"
        }
        size="xl"
      >
        <DonorForm
          key={editingDonor?.id || "new-donor"}
          initialData={editingDonor || null}
          onSubmit={handleSaveDonor}
          onCancel={closeFormModal}
          // empId={user?.id}
        />
      </Modal>

      {/* VIEW DONOR MODAL */}
      <Modal
        isOpen={Boolean(viewingDonor)}
        onClose={() => setViewingDonor(null)}
        title="Donor Details"
        subtitle="Complete registered donor information"
        size="lg"
      >
        {viewingDonor && (
          <div className="space-y-5">
            <div className="flex flex-col items-center rounded-2xl bg-gradient-to-br from-red-50 to-rose-100 p-5">
              {viewingDonor.donorImage ? (
                <img
                  src={viewingDonor.donorImage}
                  alt={viewingDonor.name}
                  className="h-20 w-20 rounded-full border-4 border-white object-cover shadow"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-xl font-bold text-white shadow">
                  {viewingDonor.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </div>
              )}

              <h3 className="mt-3 text-base font-bold text-gray-800">
                {viewingDonor.name}
              </h3>

              <span className="mt-2 rounded-lg bg-white px-3 py-1 text-sm font-bold text-red-600 shadow-sm">
                {viewingDonor.bloodGroup}
              </span>

              <span
                className={`mt-2 rounded-full border px-3 py-1 text-[10px] font-semibold ${
                  statusStyle[viewingDonor.status] || ""
                }`}
              >
                {viewingDonor.status}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  label: "Phone",
                  value: viewingDonor.phone,
                  icon: Phone,
                },
                {
                  label: "Email",
                  value: viewingDonor.email,
                  icon: Mail,
                },
                {
                  label: "Gender",
                  value: viewingDonor.gender,
                  icon: Users,
                },
                {
                  label: "Date of Birth",
                  value: formatDate(viewingDonor.dob),
                  icon: CalendarDays,
                },
                {
                  label: "City",
                  value: viewingDonor.city,
                  icon: MapPin,
                },
                {
                  label: "Weight",
                  value: viewingDonor.weight
                    ? `${viewingDonor.weight} KG`
                    : "N/A",
                  icon: Weight,
                },
                {
                  label: "Last Donation",
                  value: formatDate(viewingDonor.lastDonation),
                  icon: CalendarDays,
                },
                {
                  label: "Donor ID",
                  value: `DON-${String(viewingDonor.id).padStart(4, "0")}`,
                  icon: Users,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-gray-100 bg-gray-50 p-3"
                  >
                    <p className="flex items-center gap-2 text-[10px] font-semibold uppercase text-gray-400">
                      <Icon size={13} />
                      {item.label}
                    </p>

                    <p className="mt-1.5 break-words text-xs font-semibold text-gray-700">
                      {item.value || "N/A"}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-gray-100 p-3">
              <p className="text-[10px] font-semibold uppercase text-gray-400">
                Full Address
              </p>

              <p className="mt-1.5 text-xs text-gray-700">
                {viewingDonor.address || "N/A"}
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 p-3">
              <p className="text-[10px] font-semibold uppercase text-gray-400">
                Health Condition
              </p>

              <p className="mt-1.5 text-xs text-gray-700">
                {viewingDonor.healthCondition || "N/A"}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setViewingDonor(null)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                <X size={14} />
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}


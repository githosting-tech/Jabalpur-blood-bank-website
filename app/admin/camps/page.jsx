
// "use client";

// import React, { useState } from "react";

// import DataTable from "@/app/components/admin/DataTable";
// import StatCard from "@/app/components/admin/StatCard";
// import Modal from "@/app/components/common/Modal";
// import Donationcampfrom from "@/app/components/admin/forms/Donationcampfrom";

// import {
//   CalendarDays,
//   CalendarCheck,
//   CheckCircle2,
//   Users,
//   Pencil,
//   Trash2,
//   Plus,
//   Eye,
// } from "lucide-react";

// import toast from "react-hot-toast";

// // STATISTICS
// const stats = [
//   {
//     title: "Total Camps",
//     value: "50",
//     icon: CalendarDays,
//     color: "red",
//     trend: "+12%",
//   },
//   {
//     title: "Upcoming Camps",
//     value: "12",
//     icon: CalendarCheck,
//     color: "orange",
//     trend: "+8%",
//   },
//   {
//     title: "Completed Camps",
//     value: "38",
//     icon: CheckCircle2,
//     color: "green",
//     trend: "+15%",
//   },
//   {
//     title: "Total Registrations",
//     value: "2,500",
//     icon: Users,
//     color: "rose",
//     trend: "+20%",
//   },
// ];

// // DEMO DATA
// const initialCamps = [
//   {
//     id: 1,
//     name: "Mega Blood Donation Camp",
//     date: "15 Dec 2026",
//     location: "Jabalpur",
//     status: "Upcoming",
//   },
//   {
//     id: 2,
//     name: "Community Blood Camp",
//     date: "20 Dec 2026",
//     location: "Jabalpur",
//     status: "Completed",
//   },
// ];

// const Page = () => {
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

//   const [camps, setCamps] = useState(initialCamps);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedCamp, setSelectedCamp] = useState(null);
//   const [viewCamp, setViewCamp] = useState(null);

//   // SEARCH
//   const filtered = camps.filter((item) =>
//     `${item.name} ${item.location} ${item.status}`
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   // ADD CAMP
//   const handleAddCamp = () => {
//     setSelectedCamp(null);
//     setIsModalOpen(true);
//   };

//   // EDIT CAMP
//   const handleEditCamp = (camp) => {
//     setSelectedCamp(camp);
//     setIsModalOpen(true);
//   };

//   // SAVE CAMP
//   const handleSaveCamp = (formData) => {
//     if (selectedCamp) {
//       setCamps((prev) =>
//         prev.map((camp) =>
//           camp.id === selectedCamp.id
//             ? { ...camp, ...formData }
//             : camp
//         )
//       );

//       toast.success("Camp updated successfully");
//     } else {
//       const newCamp = {
//         ...formData,
//         id: Date.now(),
//       };

//       setCamps((prev) => [newCamp, ...prev]);

//       toast.success("Camp added successfully");
//     }

//     setIsModalOpen(false);
//     setSelectedCamp(null);
//   };

//   // DELETE CAMP
//   const handleDeleteCamp = (camp) => {
//     const confirmDelete = window.confirm(
//       `Are you sure you want to delete ${camp.name}?`
//     );

//     if (!confirmDelete) return;

//     setCamps((prev) =>
//       prev.filter((item) => item.id !== camp.id)
//     );

//     toast.success("Camp deleted successfully");
//   };

//   // TABLE COLUMNS
//   const columns = [
//     {
//       key: "name",
//       label: "Camp Name",
//       render: (row) => (
//         <div>
//           <p className="font-semibold text-gray-800">
//             {row.name}
//           </p>
//           <p className="text-xs text-gray-400 mt-1">
//             Camp ID: #{row.id}
//           </p>
//         </div>
//       ),
//     },
//     {
//       key: "date",
//       label: "Date",
//     },
//     {
//       key: "location",
//       label: "Location",
//     },
//     {
//       key: "status",
//       label: "Status",
//       render: (row) => (
//         <span
//           className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
//             row.status === "Completed"
//               ? "bg-green-50 text-green-600"
//               : row.status === "Cancelled"
//               ? "bg-red-50 text-red-600"
//               : "bg-orange-50 text-orange-600"
//           }`}
//         >
//           {row.status}
//         </span>
//       ),
//     },
//     {
//       key: "actions",
//       label: "Actions",
//       render: (row) => (
//         <div className="flex items-center gap-1.5">
//           <button
//             type="button"
//             onClick={() => setViewCamp(row)}
//             title="View Camp"
//             className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition"
//           >
//             <Eye size={16} />
//           </button>

//           <button
//             type="button"
//             onClick={() => handleEditCamp(row)}
//             title="Edit Camp"
//             className="p-2 rounded-lg text-amber-500 hover:bg-amber-50 transition"
//           >
//             <Pencil size={16} />
//           </button>

//           <button
//             type="button"
//             onClick={() => handleDeleteCamp(row)}
//             title="Delete Camp"
//             className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition"
//           >
//             <Trash2 size={16} />
//           </button>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="p-4 sm:p-5 space-y-5">

//       {/* PAGE HEADER */}
//       <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//   <div>
//     <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
//       Donation Camps
//     </h1>

//     <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//       Manage and monitor all blood donation camps.
//     </p>
//   </div>

//   <div className="flex flex-wrap gap-2">
//     <button
//       type="button"
//       onClick={handleAddCamp}
//       className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
//     >
//       <Plus size={17} />
//       Add New Camp
//     </button>
//   </div>
// </div>

        

//       {/* STAT CARDS */}
//       <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
//   {stats.map((item, index) => (
//     <StatCard
//       key={item.title}
//       {...item}
//       index={index}
//     />
//   ))}
// </div>

//       {/* DATA TABLE */}
//       <DataTable
//         title="All Donation Camps"
//         subtitle="Manage and monitor all donation camps"
//         columns={columns}
//         data={filtered}
//         search={search}
//         onSearchChange={(value) => {
//           setSearch(value);
//           setPage(1);
//         }}
//         searchPlaceholder="Search camps..."
//         page={page}
//         limit={10}
//         total={filtered.length}
//         onPageChange={setPage}
//         emptyMessage="No camps found"
//       />

//       {/* ADD / EDIT CAMP MODAL */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => {
//           setIsModalOpen(false);
//           setSelectedCamp(null);
//         }}
//         title={selectedCamp ? "Edit Donation Camp" : "Add New Camp"}
//         subtitle={
//           selectedCamp
//             ? "Update donation camp information"
//             : "Create a new blood donation camp"
//         }
//         size="xl"
//       >
//         <Donationcampfrom
//           key={selectedCamp?.id || "new-camp"}
//           initialData={selectedCamp}
//           onSubmit={handleSaveCamp}
//           onCancel={() => {
//             setIsModalOpen(false);
//             setSelectedCamp(null);
//           }}
//         />
//       </Modal>

//       {/* VIEW CAMP MODAL */}
//       <Modal
//         isOpen={!!viewCamp}
//         onClose={() => setViewCamp(null)}
//         title="Camp Details"
//         subtitle="Donation camp information"
//         size="md"
//       >
//         {viewCamp && (
//           <div className="space-y-4">
//             <div>
//               <p className="text-xs text-gray-400">Camp Name</p>
//               <p className="font-bold text-gray-800 mt-1">
//                 {viewCamp.name}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-gray-400">Date</p>
//               <p className="text-sm font-semibold text-gray-700 mt-1">
//                 {viewCamp.date}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-gray-400">Location</p>
//               <p className="text-sm font-semibold text-gray-700 mt-1">
//                 {viewCamp.location}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-gray-400">Status</p>
//               <p className="text-sm font-semibold text-red-600 mt-1">
//                 {viewCamp.status}
//               </p>
//             </div>
//           </div>
//         )}
//       </Modal>

//     </div>
//   );
// };

// export default Page;






"use client";

import React, { useMemo, useState } from "react";
import useSWR from "swr";

import DataTable from "@/app/components/admin/DataTable";
import StatCard from "@/app/components/admin/StatCard";
import Modal from "@/app/components/common/Modal";
import Donationcampfrom from "@/app/components/admin/forms/Donationcampfrom";

// Import your existing API service


import {
  CalendarDays,
  CalendarCheck,
  CheckCircle2,
  Users,
  Pencil,
  Trash2,
  Plus,
  Eye,
} from "lucide-react";

import toast from "react-hot-toast";
import apiServices from "@/app/services/apiSevices";
import useSWRMutation from "swr/mutation";
import { getLocalStorage } from "@/app/utils/localStorage";

// DATE FORMAT
const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// TIME FORMAT
const formatTime = (time) => {
  if (!time) return "-";

  const [hours, minutes] = time.split(":");

  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// CONVERT FORM DATA
const prepareFormData = (values, id = null) => {
  const formData =
    values instanceof FormData
      ? values
      : (() => {
          const fd = new FormData();

          Object.entries(values || {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              fd.append(key, value);
            }
          });

          return fd;
        })();

  if (id) {
    formData.set("id", id);
  }

  return formData;
};

// API REQUEST
// const saveCampAPI = async (values, id = null) => {
//   const formData = prepareFormData(values, id);

//   const response = await fetch("camps", {
//     method: id ? "PUT" : "POST",
//     body: formData,
//   });

//   const result = await response.json();

//   if (!response.ok || result.success === false) {
//     throw new Error(result.message || "Something went wrong");
//   }

//   return result;
// };



const Page = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState(null);
  const [viewCamp, setViewCamp] = useState(null);

  // FETCH CAMPS USING SWR
  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR("camps", apiServices.get);

  // API DATA
  const camps = useMemo(() => {
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.data?.data)) return data.data.data;
    if (Array.isArray(data)) return data;

    return [];
  }, [data]);

  // DYNAMIC STATISTICS
  const stats = useMemo(() => {
    const upcoming = camps.filter(
      (camp) => camp.status === "Upcoming"
    ).length;

    const completed = camps.filter(
      (camp) => camp.status === "Completed"
    ).length;

    const expectedDonors = camps.reduce(
      (total, camp) =>
        total + Number(camp.expected_donors || 0),
      0
    );

    return [
      {
        title: "Total Camps",
        value: camps.length,
        icon: CalendarDays,
        color: "red",
        trend: "All camps",
      },
      {
        title: "Upcoming Camps",
        value: upcoming,
        icon: CalendarCheck,
        color: "orange",
        trend: "Upcoming",
      },
      {
        title: "Completed Camps",
        value: completed,
        icon: CheckCircle2,
        color: "green",
        trend: "Completed",
      },
      {
        title: "Expected Donors",
        value: expectedDonors.toLocaleString("en-IN"),
        icon: Users,
        color: "rose",
        trend: "Target donors",
      },
    ];
  }, [camps]);

  // SEARCH
  const filtered = useMemo(() => {
    const searchText = search.toLowerCase();

    return camps.filter((item) =>
      [
        item.camp_name,
        item.organizer,
        item.venue,
        item.city,
        item.contact_person,
        item.contact_number,
        item.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText)
    );
  }, [camps, search]);

  // ADD CAMP
  const handleAddCamp = () => {
    setSelectedCamp(null);
    setIsModalOpen(true);
  };

  // EDIT CAMP
  const handleEditCamp = (camp) => {
    setSelectedCamp(camp);
    setIsModalOpen(true);
  };

  // SAVE CAMP
  // const handleSaveCamp = async (formData) => {
  //   const isEdit = Boolean(selectedCamp);

  //   try {
  //     await saveCampAPI(formData,isEdit ? selectedCamp.id : null);

  //     await mutate();

  //     toast.success(
  //       isEdit
  //         ? "Camp updated successfully"
  //         : "Camp added successfully"
  //     );

  //     setIsModalOpen(false);
  //     setSelectedCamp(null);
  //   } catch (error) {
  //     toast.error(error.message || "Failed to save camp");
  //   }
  // };


  const handleSaveCamp = async (formData) => {
  try {
    // Get logged-in user
    const user = getLocalStorage("user") || null;

    // Add employee ID
    if (user?.id) {
      formData.set("emp_id", user.id);
    }

    // Check form data
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    if (selectedCamp) {
      // Update Camp
      await apiServices.put(
        `camps/${selectedCamp.id}`,
        formData
      );

      toast.success("Camp updated successfully!");
    } else {
      // Create Camp
      await apiServices.post("camps", formData);

      toast.success("Camp added successfully!");

      // Reset filters and pagination
      setPage(1);
      setSearch("");
    }

    // Refresh camp list
    await mutate();

    // Close modal
    setIsModalOpen(false);
    setSelectedCamp(null);

  } catch (error) {
    console.error("Save camp error:", error);

    toast.error(error.message || "Unable to save camp");

    throw error;
  }
};

  // DELETE CAMP
  const handleDeleteCamp = async (camp) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${camp.camp_name}?`
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `/api/camps?id=${camp.id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Failed to delete camp"
        );
      }

      await mutate();

      toast.success("Camp deleted successfully");
    } catch (error) {
      toast.error(error.message || "Failed to delete camp");
    }
  };

  // TABLE COLUMNS
  const columns = [
    {
      key: "camp_name",
      label: "Camp Name",
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-800">
            {row.camp_name}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Camp ID: #{row.id}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            {row.organizer}
          </p>
        </div>
      ),
    },
    {
      key: "camp_date",
      label: "Date & Time",
      render: (row) => (
        <div>
          <p className="font-medium text-gray-700">
            {formatDate(row.camp_date)}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {formatTime(row.start_time)} -{" "}
            {formatTime(row.end_time)}
          </p>
        </div>
      ),
    },
    {
      key: "venue",
      label: "Location",
      render: (row) => (
        <div>
          <p className="font-medium text-gray-700">
            {row.venue}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {row.city}
          </p>
        </div>
      ),
    },
    {
      key: "expected_donors",
      label: "Expected Donors",
      render: (row) => (
        <span className="font-semibold text-gray-700">
          {row.expected_donors || 0}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            row.status === "Completed"
              ? "bg-green-50 text-green-600"
              : row.status === "Cancelled"
              ? "bg-red-50 text-red-600"
              : "bg-orange-50 text-orange-600"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewCamp(row)}
            title="View Camp"
            className="rounded-lg p-2 text-blue-500 transition hover:bg-blue-50"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            onClick={() => handleEditCamp(row)}
            title="Edit Camp"
            className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-50"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={() => handleDeleteCamp(row)}
            title="Delete Camp"
            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // LOADING
  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-red-100 border-t-red-600" />
          <p className="mt-3 text-sm font-medium text-gray-500">
            Loading donation camps...
          </p>
        </div>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="font-semibold text-red-600">
          Failed to load donation camps
        </p>

        <p className="mt-2 text-sm text-gray-500">
          {error.message}
        </p>

        <button
          onClick={() => mutate()}
          className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 p-4 sm:p-5">

      {/* PAGE HEADER */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
            Donation Camps
          </h1>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Manage and monitor all blood donation camps.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddCamp}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <Plus size={17} />
          Add New Camp
        </button>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((item, index) => (
          <StatCard
            key={item.title}
            {...item}
            index={index}
          />
        ))}
      </div>

      {/* DATA TABLE */}
      <DataTable
        title="All Donation Camps"
        subtitle="Manage and monitor all donation camps"
        columns={columns}
        data={filtered}
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        searchPlaceholder="Search camps..."
        page={page}
        limit={10}
        total={filtered.length}
        onPageChange={setPage}
        emptyMessage="No camps found"
      />

      {/* ADD / EDIT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCamp(null);
        }}
        title={
          selectedCamp
            ? "Edit Donation Camp"
            : "Add New Camp"
        }
        subtitle={
          selectedCamp
            ? "Update donation camp information"
            : "Create a new blood donation camp"
        }
        size="xl"
      >
        <Donationcampfrom
          key={selectedCamp?.id || "new-camp"}
          initialData={selectedCamp}
          onSubmit={handleSaveCamp}
          onCancel={() => {
            setIsModalOpen(false);
            setSelectedCamp(null);
          }}
        />
      </Modal>

      {/* VIEW CAMP MODAL */}
      <Modal
        isOpen={!!viewCamp}
        onClose={() => setViewCamp(null)}
        title="Camp Details"
        subtitle="Donation camp information"
        size="md"
      >
        {viewCamp && (
          <div className="space-y-4">

            {viewCamp.image && (
              <img
                src={viewCamp.image}
                alt={viewCamp.camp_name}
                className="h-48 w-full rounded-xl object-cover"
              />
            )}

            <div>
              <p className="text-xs text-gray-400">
                Camp Name
              </p>
              <p className="mt-1 font-bold text-gray-800">
                {viewCamp.camp_name}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">
                Organizer
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-700">
                {viewCamp.organizer}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400">Date</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">
                  {formatDate(viewCamp.camp_date)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Expected Donors</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">
                  {viewCamp.expected_donors}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Start Time</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">
                  {formatTime(viewCamp.start_time)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">End Time</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">
                  {formatTime(viewCamp.end_time)}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-400">Venue</p>
              <p className="mt-1 text-sm font-semibold text-gray-700">
                {viewCamp.venue}, {viewCamp.city}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Contact Person</p>
              <p className="mt-1 text-sm font-semibold text-gray-700">
                {viewCamp.contact_person}
              </p>
              <p className="text-sm text-gray-500">
                {viewCamp.contact_number}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Description</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                {viewCamp.description || "-"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Status</p>
              <span className="mt-2 inline-block rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                {viewCamp.status}
              </span>
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
};

export default Page;


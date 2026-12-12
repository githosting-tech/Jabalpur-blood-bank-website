
// "use client";

// import React, { useMemo, useState } from "react";
// import Image from "next/image";
// import {
//   Images,
//   ImagePlus,
//   Eye,
//   Pencil,
//   Trash2,
//   Camera,
//   CheckCircle2,
//   Clock,
//   X,
//   CalendarDays,
//   Tag,
// } from "lucide-react";

// import DataTable from "@/app/components/admin/DataTable";
// import StatCard from "@/app/components/admin/StatCard";
// import Modal from "@/app/components/common/Modal";
// import Galleryfrom from "@/app/components/admin/forms/Galleryfrom";

// const initialGallery = [
//   {
//     id: 1,
//     title: "Blood Donation Camp",
//     category: "Donation Camp",
//     image: "/images/gallery/camp-1.jpg",
//     description: "Blood donation awareness and camp activities.",
//     status: "Active",
//     createdAt: "09 Dec 2026",
//   },
//   {
//     id: 2,
//     title: "Our Blood Donors",
//     category: "Donor Activities",
//     image: "/images/gallery/donor-1.jpg",
//     description: "Our valuable blood donors.",
//     status: "Active",
//     createdAt: "08 Dec 2026",
//   },
//   {
//     id: 3,
//     title: "Medical Team",
//     category: "Our Team",
//     image: "/images/gallery/team-1.jpg",
//     description: "Our dedicated medical team.",
//     status: "Inactive",
//     createdAt: "07 Dec 2026",
//   },
//   {
//     id: 4,
//     title: "Blood Donation Awareness",
//     category: "Awareness",
//     image: "/images/gallery/awareness-1.jpg",
//     description: "Spreading awareness about blood donation.",
//     status: "Active",
//     createdAt: "06 Dec 2026",
//   },
// ];

// const Gallerypage = () => {
//   const [gallery, setGallery] = useState(initialGallery);
//   const [selectedGallery, setSelectedGallery] = useState(null);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewOpen, setIsViewOpen] = useState(false);

//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const limit = 10;

//   // STATISTICS
//   const stats = [
//     {
//       title: "Total Images",
//       value: gallery.length,
//       icon: Images,
//       color: "red",
//       trend: "Gallery collection",
//     },
//     {
//       title: "Active Images",
//       value: gallery.filter((item) => item.status === "Active").length,
//       icon: CheckCircle2,
//       color: "green",
//       trend: "Published images",
//     },
//     {
//       title: "Inactive Images",
//       value: gallery.filter((item) => item.status === "Inactive").length,
//       icon: Clock,
//       color: "orange",
//       trend: "Hidden images",
//     },
//     {
//       title: "Categories",
//       value: new Set(gallery.map((item) => item.category)).size,
//       icon: Tag,
//       color: "purple",
//       trend: "Gallery categories",
//     },
//   ];

//   // SEARCH
//   const filteredGallery = useMemo(() => {
//     return gallery.filter((item) => {
//       const keyword = search.toLowerCase();

//       return (
//         item.title.toLowerCase().includes(keyword) ||
//         item.category.toLowerCase().includes(keyword) ||
//         item.status.toLowerCase().includes(keyword)
//       );
//     });
//   }, [gallery, search]);

//   const paginatedGallery = filteredGallery.slice(
//     (page - 1) * limit,
//     page * limit
//   );

//   // ADD GALLERY
//   const handleAddGallery = () => {
//     setSelectedGallery(null);
//     setIsModalOpen(true);
//   };

//   // EDIT GALLERY
//   const handleEditGallery = (item) => {
//     setSelectedGallery(item);
//     setIsModalOpen(true);
//   };

//   // VIEW GALLERY
//   const handleViewGallery = (item) => {
//     setSelectedGallery(item);
//     setIsViewOpen(true);
//   };

//   // DELETE GALLERY
//   const handleDeleteGallery = (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this gallery image?"
//     );

//     if (!confirmDelete) return;

//     setGallery((prev) => prev.filter((item) => item.id !== id));
//   };

//   // SAVE GALLERY
//   const handleSaveGallery = (formData) => {
//     if (selectedGallery) {
//       setGallery((prev) =>
//         prev.map((item) =>
//           item.id === selectedGallery.id
//             ? { ...item, ...formData }
//             : item
//         )
//       );
//     } else {
//       const newGallery = {
//         ...formData,
//         id: Date.now(),
//         createdAt: new Date().toLocaleDateString("en-IN", {
//           day: "2-digit",
//           month: "short",
//           year: "numeric",
//         }),
//       };

//       setGallery((prev) => [newGallery, ...prev]);
//     }

//     setIsModalOpen(false);
//     setSelectedGallery(null);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedGallery(null);
//   };

//   // TABLE COLUMNS
//   const columns = [
//     {
//       key: "title",
//       label: "GALLERY DETAILS",
//       render: (value, row) => (
//         <div className="flex items-center gap-3 min-w-[190px]">
//           <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-red-100 bg-red-50">
//             {row.image && (
//               <Image
//                 src={row.image}
//                 alt={row.title}
//                 fill
//                 sizes="56px"
//                 className="object-cover"
//               />
//             )}
//           </div>

//           <div className="min-w-0">
//             <p className="truncate text-sm font-bold text-gray-800">
//               {row.title}
//             </p>
//             <p className="mt-1 text-xs text-gray-400">
//               ID: #{row.id}
//             </p>
//           </div>
//         </div>
//       ),
//     },
//     {
//       key: "category",
//       label: "CATEGORY",
//       render: (value) => (
//         <span className="inline-flex rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
//           {value}
//         </span>
//       ),
//     },
//     {
//       key: "createdAt",
//       label: "UPLOAD DATE",
//       render: (value) => (
//         <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
//           <CalendarDays size={14} className="text-red-500" />
//           {value}
//         </div>
//       ),
//     },
//     {
//       key: "status",
//       label: "STATUS",
//       render: (value) => (
//         <span
//           className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
//             value === "Active"
//               ? "bg-green-50 text-green-600"
//               : "bg-orange-50 text-orange-600"
//           }`}
//         >
//           <span
//             className={`h-1.5 w-1.5 rounded-full ${
//               value === "Active" ? "bg-green-500" : "bg-orange-500"
//             }`}
//           />
//           {value}
//         </span>
//       ),
//     },
//     {
//       key: "actions",
//       label: "ACTIONS",
//       render: (value, row) => (
//         <div className="flex items-center gap-1.5">
//           <button
//             type="button"
//             title="View"
//             onClick={() => handleViewGallery(row)}
//             className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
//           >
//             <Eye size={15} />
//           </button>

//           <button
//             type="button"
//             title="Edit"
//             onClick={() => handleEditGallery(row)}
//             className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600 transition hover:bg-orange-500 hover:text-white"
//           >
//             <Pencil size={15} />
//           </button>

//           <button
//             type="button"
//             title="Delete"
//             onClick={() => handleDeleteGallery(row.id)}
//             className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
//           >
//             <Trash2 size={15} />
//           </button>
//         </div>
//       ),
//     },
//   ];

//   return (
// <div className="min-h-screen space-y-6 bg-gray-50/70 p-2 sm:p-6">

//       {/* PAGE HEADER */}
      
// <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//   <div>
//     <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
//       Gallery Management
//     </h1>

//     <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//       Manage and monitor all blood donation gallery images.
//     </p>
//   </div>

//   <div className="flex flex-wrap gap-2">
//     <button
//       type="button"
//       onClick={handleAddGallery}
//       className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
//     >
//       <ImagePlus size={17} />
//       Add Gallery Image
//     </button>
//   </div>
// </div>


//       {/* STAT CARDS */}
//       <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
//         {stats.map((item, index) => (
//           <StatCard
//             key={item.title}
//             {...item}
//             index={index}
//           />
//         ))}
//       </div>

//       {/* DATA TABLE */}
//       {/* <DataTable
//         title="Gallery Images"
//         subtitle="View and manage all uploaded gallery images."
//         columns={columns}
//         data={paginatedGallery}
//         search={search}
//         onSearchChange={(value) => {
//           setSearch(value);
//           setPage(1);
//         }}
//         searchPlaceholder="Search gallery..."
//         page={page}
//         limit={limit}
//         total={filteredGallery.length}
//         onPageChange={setPage}
//         emptyMessage="No gallery images found."
//       /> */}

//       {/* ADD / EDIT MODAL */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={closeModal}
//         title={selectedGallery ? "Edit Gallery Image" : "Add Gallery Image"}
//         subtitle={
//           selectedGallery
//             ? "Update gallery image details."
//             : "Upload a new image to your gallery."
//         }
//         size="xl"
//       >
//         <Galleryfrom
//           key={selectedGallery?.id || "new-gallery"}
//           initialData={selectedGallery}
//           onSubmit={handleSaveGallery}
//           onCancel={closeModal}
//         />
//       </Modal>

//       {/* VIEW MODAL */}
//       <Modal
//         isOpen={isViewOpen}
//         onClose={() => {
//           setIsViewOpen(false);
//           setSelectedGallery(null);
//         }}
//         title="Gallery Image Details"
//         subtitle="View uploaded gallery information."
//         size="lg"
//       >
//         {selectedGallery && (
//           <div className="space-y-4">
//             <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-gray-100">
//               <Image
//                 src={selectedGallery.image}
//                 alt={selectedGallery.title}
//                 fill
//                 sizes="100vw"
//                 className="object-contain"
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-xs font-semibold text-gray-400">
//                   IMAGE TITLE
//                 </p>
//                 <p className="mt-2 text-sm font-bold text-gray-800">
//                   {selectedGallery.title}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-xs font-semibold text-gray-400">
//                   CATEGORY
//                 </p>
//                 <p className="mt-2 text-sm font-bold text-gray-800">
//                   {selectedGallery.category}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-xs font-semibold text-gray-400">
//                   UPLOAD DATE
//                 </p>
//                 <p className="mt-2 text-sm font-bold text-gray-800">
//                   {selectedGallery.createdAt}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-xs font-semibold text-gray-400">
//                   STATUS
//                 </p>
//                 <p className="mt-2 text-sm font-bold text-gray-800">
//                   {selectedGallery.status}
//                 </p>
//               </div>
//             </div>

//             <div className="rounded-xl bg-red-50 p-4">
//               <p className="text-xs font-bold text-red-600">
//                 DESCRIPTION
//               </p>
//               <p className="mt-2 text-sm leading-6 text-gray-600">
//                 {selectedGallery.description || "No description available."}
//               </p>
//             </div>

//             <div className="flex justify-end">
//               <button
//                 type="button"
//                 onClick={() => {
//                   setIsViewOpen(false);
//                   setSelectedGallery(null);
//                 }}
//                 className="rounded-xl bg-gray-100 px-5 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-gray-200"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         )}
//       </Modal>

//     </div>
//   );
// };

// export default Gallerypage;



"use client";

import React, { useMemo, useState } from "react";
import useSWR from "swr";
import Image from "next/image";

import {
  Images,
  ImagePlus,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock,
  CalendarDays,
  Tag,
  RefreshCw,
} from "lucide-react";

import StatCard from "@/app/components/admin/StatCard";
import Modal from "@/app/components/common/Modal";
import Galleryfrom from "@/app/components/admin/forms/Galleryfrom";
import apiServices from "@/app/services/apiSevices";
import toast from "react-hot-toast";
import { getLocalStorage } from "@/app/utils/localStorage";

const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Gallerypage = () => {
  const { data, error, isLoading, mutate } = useSWR(
    "gallery",
    apiServices.get
  );

  const gallery = Array.isArray(data?.data) ? data.data : [];

  const [selectedGallery, setSelectedGallery] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const limit = 10;

  // STATISTICS
  const stats = [
    {
      title: "Total Images",
      value: gallery.length,
      icon: Images,
      color: "red",
      trend: "Gallery collection",
    },
    {
      title: "Published Images",
      value: gallery.filter(
        (item) => item.status === "Published"
      ).length,
      icon: CheckCircle2,
      color: "green",
      trend: "Published images",
    },
    {
      title: "Inactive Images",
      value: gallery.filter(
        (item) => item.status !== "Published"
      ).length,
      icon: Clock,
      color: "orange",
      trend: "Hidden images",
    },
    {
      title: "Categories",
      value: new Set(
        gallery.map((item) => item.category).filter(Boolean)
      ).size,
      icon: Tag,
      color: "purple",
      trend: "Gallery categories",
    },
  ];

  // SEARCH
  const filteredGallery = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return gallery;

    return gallery.filter((item) =>
      [
        item.title,
        item.category,
        item.status,
      ].some((value) =>
        String(value || "").toLowerCase().includes(keyword)
      )
    );
  }, [gallery, search]);

  // PAGINATION
  const totalPages = Math.ceil(filteredGallery.length / limit);
  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const paginatedGallery = filteredGallery.slice(
    (currentPage - 1) * limit,
    currentPage * limit
  );

  // ADD
  const handleAddGallery = () => {
    setSelectedGallery(null);
    setIsModalOpen(true);
  };

  // EDIT
  const handleEditGallery = (item) => {
    setSelectedGallery(item);
    setIsModalOpen(true);
  };

  // VIEW
  const handleViewGallery = (item) => {
    setSelectedGallery(item);
    setIsViewOpen(true);
  };

  // DELETE
  const handleDeleteGallery = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this gallery image?"
    );

    if (!confirmDelete) return;

    // TODO: Connect your DELETE API here.
    // This currently removes the item from SWR cache only.
    await mutate(
      (current) => ({
        ...current,
        data: (current?.data || []).filter(
          (item) => item.id !== id
        ),
      }),
      { revalidate: false }
    );

    setPage(1);
  };

  // SAVE
  // const handleSaveGallery = async (formData) => {
  //   const now = new Date().toISOString();

  //   if (selectedGallery) {
  //     // TODO: Connect your PUT API here.
  //     // This currently updates the SWR cache only.
  //     await mutate(
  //       (current) => ({
  //         ...current,
  //         data: (current?.data || []).map((item) =>
  //           item.id === selectedGallery.id
  //             ? {
  //                 ...item,
  //                 ...formData,
  //                 image_url:
  //                   formData.image_url ||
  //                   formData.image ||
  //                   item.image_url,
  //                 updated_at: now,
  //               }
  //             : item
  //         ),
  //       }),
  //       { revalidate: false }
  //     );
  //   } else {
  //     // TODO: Connect your POST API here.
  //     // This currently adds the item to SWR cache only.
  //     const newGallery = {
  //       ...formData,
  //       id: Date.now(),
  //       image_url: formData.image_url || formData.image,
  //       created_at: now,
  //       updated_at: now,
  //     };

  //     await mutate(
  //       (current) => ({
  //         ...current,
  //         data: [
  //           newGallery,
  //           ...(current?.data || []),
  //         ],
  //       }),
  //       { revalidate: false }
  //     );

  //     setPage(1);
  //   }

  //   setIsModalOpen(false);
  //   setSelectedGallery(null);
  // };

  const handleSaveGallery = async (formData) => {
  try {
    // Get logged-in user
    const user = getLocalStorage("user") || null;

    // Add employee ID if required by frontend
    if (user?.id) {
      formData.set("emp_id", user.id);
    }

    // Debug FormData
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    if (selectedGallery) {
      // Update Gallery
      await apiServices.put(
        `gallery/${selectedGallery.id}`,
        formData
      );

      toast.success("Gallery updated successfully!");
    } else {
      // Create Gallery
      await apiServices.post("gallery", formData);

      toast.success("Gallery image added successfully!");

      // Reset pagination
      setPage(1);
      setSearch("");
    }

    // Refresh Gallery List
    await mutate();

    // Close Modal
    setIsModalOpen(false);
    setSelectedGallery(null);

  } catch (error) {
    console.error("Save Gallery Error:", error);

    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Unable to save gallery image"
    );

    throw error;
  }
};

  // CLOSE ADD / EDIT MODAL
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGallery(null);
  };

  // CLOSE VIEW MODAL
  const closeViewModal = () => {
    setIsViewOpen(false);
    setSelectedGallery(null);
  };

  return (
    <div className="min-h-screen space-y-6 bg-gray-50/70 p-2 sm:p-6">

      {/* PAGE HEADER */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
            Gallery Management
          </h1>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Manage and monitor all blood donation gallery images.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddGallery}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <ImagePlus size={17} />
          Add Gallery Image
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

      {/* LOADING */}
      {isLoading && (
        <div className="rounded-xl border border-red-100 bg-white p-10 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-red-100 border-t-red-600" />

          <p className="mt-3 text-sm font-medium text-gray-500">
            Loading gallery images...
          </p>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
          <p className="text-sm font-semibold text-red-600">
            Failed to load gallery images.
          </p>

          <button
            type="button"
            onClick={() => mutate()}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
      )}

      {/* GALLERY TABLE */}
      {!isLoading && !error && (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          {/* TABLE HEADER */}
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-gray-800">
                Gallery Images
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Manage all uploaded blood donation images.
              </p>
            </div>

            <input
              type="text"
              placeholder="Search gallery..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100 sm:w-64"
            />
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-red-50/70 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  <th className="px-5 py-4">Gallery Details</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Upload Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedGallery.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-red-50/30"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-red-100 bg-red-50">
                          {item.image_url ? (
                            <Image
                              src={item.image_url}
                              alt={item.alt_text || item.title || "Gallery image"}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <Images size={18} className="text-red-300" />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-[220px] truncate text-sm font-bold text-gray-800">
                            {item.title || "Untitled"}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-400">
                            ID: #{item.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3">
                      <span className="inline-flex rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
                        {item.category || "-"}
                      </span>
                    </td>

                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <CalendarDays size={14} className="text-red-500" />
                        {formatDate(item.created_at)}
                      </div>
                    </td>

                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                          item.status === "Published"
                            ? "bg-green-50 text-green-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.status === "Published"
                              ? "bg-green-500"
                              : "bg-orange-500"
                          }`}
                        />
                        {item.status || "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-3">
                      <div className="flex justify-center gap-1.5">
                        <button
                          type="button"
                          title="View"
                          onClick={() => handleViewGallery(item)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                          <Eye size={15} />
                        </button>

                        <button
                          type="button"
                          title="Edit"
                          onClick={() => handleEditGallery(item)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600 transition hover:bg-orange-500 hover:text-white"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          title="Delete"
                          onClick={() => handleDeleteGallery(item.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {paginatedGallery.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 text-center">
                      <Images
                        size={32}
                        className="mx-auto mb-2 text-red-200"
                      />

                      <p className="text-sm font-semibold text-gray-500">
                        No gallery images found.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-500">
              Showing{" "}
              {filteredGallery.length === 0
                ? 0
                : (currentPage - 1) * limit + 1}
              {" - "}
              {Math.min(currentPage * limit, filteredGallery.length)}
              {" of "}
              {filteredGallery.length} images
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white">
                {currentPage} / {Math.max(totalPages, 1)}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={
          selectedGallery
            ? "Edit Gallery Image"
            : "Add Gallery Image"
        }
        subtitle={
          selectedGallery
            ? "Update gallery image details."
            : "Upload a new image to your gallery."
        }
        size="xl"
      >
        <Galleryfrom
          key={selectedGallery?.id || "new-gallery"}
          initialData={
            selectedGallery
              ? {
                  ...selectedGallery,
                  image: selectedGallery.image_url,
                  createdAt: formatDate(selectedGallery.created_at),
                }
              : null
          }
          onSubmit={handleSaveGallery}
          onCancel={closeModal}
        />
      </Modal>

      {/* VIEW MODAL */}
      <Modal
        isOpen={isViewOpen}
        onClose={closeViewModal}
        title="Gallery Image Details"
        subtitle="View uploaded gallery information."
        size="lg"
      >
        {selectedGallery && (
          <div className="space-y-4">
            <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-gray-100">
              {selectedGallery.image_url ? (
                <Image
                  src={selectedGallery.image_url}
                  alt={
                    selectedGallery.alt_text ||
                    selectedGallery.title ||
                    "Gallery image"
                  }
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Images size={40} className="text-gray-300" />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-gray-400">
                  IMAGE TITLE
                </p>
                <p className="mt-2 text-sm font-bold text-gray-800">
                  {selectedGallery.title || "-"}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-gray-400">
                  CATEGORY
                </p>
                <p className="mt-2 text-sm font-bold text-gray-800">
                  {selectedGallery.category || "-"}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-gray-400">
                  UPLOAD DATE
                </p>
                <p className="mt-2 text-sm font-bold text-gray-800">
                  {formatDate(selectedGallery.created_at)}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-gray-400">
                  STATUS
                </p>
                <p className="mt-2 text-sm font-bold text-gray-800">
                  {selectedGallery.status || "-"}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-red-50 p-4">
              <p className="text-xs font-bold text-red-600">
                DESCRIPTION
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {selectedGallery.description ||
                  "No description available."}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={closeViewModal}
                className="rounded-xl bg-gray-100 px-5 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Gallerypage;

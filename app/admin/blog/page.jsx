
// "use client";

// import React, { useMemo, useState } from "react";
// import {
//   Plus,
//   Newspaper,
//   Eye,
//   Pencil,
//   Trash2,
//   CheckCircle2,
//   FileEdit,
//   EyeIcon,
//   CalendarDays,
//   X,
// } from "lucide-react";

// import DataTable from "@/app/components/admin/DataTable";
// import StatCard from "@/app/components/admin/StatCard";
// import Modal from "@/app/components/common/Modal";
// import BlogForm from "@/app/components/admin/forms/BlogForm";
// import apiServices from "@/app/services/apiSevices";
// import useSWR from 'swr'

// const initialBlogs = [
//   {
//     id: 1,
//     title: "Importance of Blood Donation",
//     category: "Awareness",
//     author: "Admin",
//     status: "Published",
//     views: 1250,
//     date: "2026-12-01",
//     excerpt: "Learn why donating blood can save precious lives.",
//     content: "Blood donation is one of the most valuable contributions to society. A single donation can help save lives.",
//     image: "",
//   },
//   {
//     id: 2,
//     title: "Who Can Donate Blood?",
//     category: "Health",
//     author: "Admin",
//     status: "Published",
//     views: 850,
//     date: "2026-12-03",
//     excerpt: "Understand the basic eligibility criteria for blood donation.",
//     content: "Healthy individuals who meet the required eligibility criteria can donate blood.",
//     image: "",
//   },
//   {
//     id: 3,
//     title: "Benefits of Regular Blood Donation",
//     category: "Education",
//     author: "Admin",
//     status: "Draft",
//     views: 0,
//     date: "2026-12-05",
//     excerpt: "Discover the importance of regular blood donation.",
//     content: "Regular blood donation helps maintain an adequate blood supply.",
//     image: "",
//   },
// ];

// const Blogpage = () => {
//   const [blogs, setBlogs] = useState(initialBlogs);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewOpen, setIsViewOpen] = useState(false);
//   const [selectedBlog, setSelectedBlog] = useState(null);

//   const [page, setPage] = useState(1);
//   const limit = 8;



//   const {
//     data,
//     error,
//     isLoading,
//     mutate,
//   } = useSWR("blogs", apiServices.get);

//   console.log("fsdfsdg",data?.data)

//   // const blogs = useMemo(() => {
//   //   const apiDonors = Array.isArray(data?.data) ? data.data : [];

//   //   return apiDonors.map(normalizeDonor);
//   // }, [data]);

//   // Statistics
//   const stats = useMemo(() => [
//     {
//       title: "Total Blogs",
//       value: blogs.length,
//       icon: Newspaper,
//       color: "red",
//       description: "All blog posts",
//     },
//     {
//       title: "Published",
//       value: blogs.filter((b) => b.status === "Published").length,
//       icon: CheckCircle2,
//       color: "green",
//       description: "Live on website",
//     },
//     {
//       title: "Drafts",
//       value: blogs.filter((b) => b.status === "Draft").length,
//       icon: FileEdit,
//       color: "orange",
//       description: "Unpublished blogs",
//     },
//     {
//       title: "Total Views",
//       value: blogs.reduce((sum, b) => sum + Number(b.views || 0), 0).toLocaleString(),
//       icon: EyeIcon,
//       color: "blue",
//       description: "Overall blog views",
//     },
//   ], [blogs]);

//   // Search and filter
//   const filteredBlogs = useMemo(() => {
//     return blogs.filter((blog) => {
//       const matchesSearch =
//         blog.title.toLowerCase().includes(search.toLowerCase()) ||
//         blog.category.toLowerCase().includes(search.toLowerCase());

//       const matchesStatus =
//         statusFilter === "All" || blog.status === statusFilter;

//       return matchesSearch && matchesStatus;
//     });
//   }, [blogs, search, statusFilter]);

//   const paginatedBlogs = filteredBlogs.slice(
//     (page - 1) * limit,
//     page * limit
//   );

//   // Add / Update Blog
//   const handleSaveBlog = (formData) => {
//     if (selectedBlog) {
//       setBlogs((prev) =>
//         prev.map((blog) =>
//           blog.id === selectedBlog.id
//             ? { ...blog, ...formData }
//             : blog
//         )
//       );
//     } else {
//       setBlogs((prev) => [
//         {
//           ...formData,
//           id: Date.now(),
//           views: 0,
//           date: new Date().toISOString().split("T")[0],
//         },
//         ...prev,
//       ]);
//     }

//     closeModal();
//   };

//   const openAddModal = () => {
//     setSelectedBlog(null);
//     setIsModalOpen(true);
//   };

//   const openEditModal = (blog) => {
//     setSelectedBlog(blog);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedBlog(null);
//   };

//   // Delete Blog
//   const handleDeleteBlog = (id) => {
//     if (window.confirm("Are you sure you want to delete this blog?")) {
//       setBlogs((prev) => prev.filter((blog) => blog.id !== id));
//     }
//   };

//   // Table Columns
//   const columns = [
//     {
//       key: "title",
//       label: "BLOG DETAILS",
//       render: (row) => (
//         <div className="flex items-center gap-3 min-w-[220px]">
//           <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-100 to-rose-100 flex items-center justify-center text-red-600 shrink-0">
//             <Newspaper size={20} />
//           </div>
//           <div className="min-w-0">
//             <p className="font-semibold text-gray-800 truncate">
//               {row.title}
//             </p>
//             <p className="text-xs text-gray-500 mt-1">
//               By {row.author}
//             </p>
//           </div>
//         </div>
//       ),
//     },
//     {
//       key: "category",
//       label: "CATEGORY",
//     },
//     {
//       key: "date",
//       label: "DATE",
//       render: (row) => (
//         <span className="flex items-center gap-2 text-gray-600 text-sm">
//           <CalendarDays size={15} />
//           {row.date}
//         </span>
//       ),
//     },
//     {
//       key: "views",
//       label: "VIEWS",
//       render: (row) => (
//         <span className="font-semibold text-gray-700">
//           {Number(row.views).toLocaleString()}
//         </span>
//       ),
//     },
//     {
//       key: "status",
//       label: "STATUS",
//       render: (row) => (
//         <span
//           className={`px-3 py-1 rounded-full text-xs font-semibold ${
//             row.status === "Published"
//               ? "bg-green-50 text-green-600"
//               : "bg-orange-50 text-orange-600"
//           }`}
//         >
//           {row.status}
//         </span>
//       ),
//     },
//     {
//       key: "actions",
//       label: "ACTIONS",
//       render: (row) => (
//         <div className="flex items-center gap-1">
//           <button
//             onClick={() => {
//               setSelectedBlog(row);
//               setIsViewOpen(true);
//             }}
//             className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
//             title="View"
//           >
//             <Eye size={17} />
//           </button>

//           <button
//             onClick={() => openEditModal(row)}
//             className="p-2 rounded-lg text-green-600 hover:bg-green-50"
//             title="Edit"
//           >
//             <Pencil size={17} />
//           </button>

//           <button
//             onClick={() => handleDeleteBlog(row.id)}
//             className="p-2 rounded-lg text-red-600 hover:bg-red-50"
//             title="Delete"
//           >
//             <Trash2 size={17} />
//           </button>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="space-y-6 pb-8">

//       {/* Page Heading */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">
//             Blog Management
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Create, manage and publish your blood donation blogs.
//           </p>
//         </div>

//         <button
//           onClick={openAddModal}
//           className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
//         >
//           <Plus size={18} />
//           Add New Blog
//         </button>
//       </div>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//         {stats.map((item, index) => (
//           <StatCard key={item.title} {...item} index={index} />
//         ))}
//       </div>

//       {/* Filter */}
//       <div className="flex flex-wrap items-center gap-2">
//         {["All", "Published", "Draft"].map((status) => (
//           <button
//             key={status}
//             onClick={() => {
//               setStatusFilter(status);
//               setPage(1);
//             }}
//             className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
//               statusFilter === status
//                 ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md"
//                 : "bg-white border border-gray-200 text-gray-600 hover:border-red-300"
//             }`}
//           >
//             {status}
//           </button>
//         ))}
//       </div>

//       {/* Data Table */}
//       <DataTable
//         title="All Blogs"
//         subtitle="Manage all your blog posts from here."
//         columns={columns}
//         data={paginatedBlogs}
//         search={search}
//         onSearchChange={(value) => {
//           setSearch(value);
//           setPage(1);
//         }}
//         searchPlaceholder="Search blogs..."
//         loading={false}
//         emptyMessage="No blogs found."
//         page={page}
//         limit={limit}
//         total={filteredBlogs.length}
//         onPageChange={setPage}
//       />

//       {/* Add / Edit Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={closeModal}
//         title={selectedBlog ? "Edit Blog" : "Create New Blog"}
//         subtitle="Enter blog details below."
//         size="xl"
//       >
//         <BlogForm
//           initialData={selectedBlog}
//           onSubmit={handleSaveBlog}
//           onCancel={closeModal}
//         />
//       </Modal>

//       {/* View Blog Modal */}
//       <Modal
//         isOpen={isViewOpen}
//         onClose={() => {
//           setIsViewOpen(false);
//           setSelectedBlog(null);
//         }}
//         title="Blog Details"
//         subtitle="View complete blog information."
//         size="lg"
//       >
//         {selectedBlog && (
//           <div className="space-y-4">
//             <div>
//               <span className="text-xs font-semibold text-red-600 uppercase">
//                 {selectedBlog.category}
//               </span>
//               <h2 className="text-xl font-bold text-gray-800 mt-1">
//                 {selectedBlog.title}
//               </h2>
//             </div>

//             <div className="flex flex-wrap gap-4 text-sm text-gray-500">
//               <span>Author: {selectedBlog.author}</span>
//               <span>Date: {selectedBlog.date}</span>
//               <span>Status: {selectedBlog.status}</span>
//             </div>

//             <div className="p-4 rounded-xl bg-gray-50">
//               <p className="text-sm font-semibold text-gray-700 mb-2">
//                 Description
//               </p>
//               <p className="text-sm text-gray-600">
//                 {selectedBlog.excerpt}
//               </p>
//             </div>

//             <div>
//               <p className="text-sm font-semibold text-gray-700 mb-2">
//                 Blog Content
//               </p>
//               <p className="text-sm text-gray-600 leading-7 whitespace-pre-wrap">
//                 {selectedBlog.content}
//               </p>
//             </div>
//           </div>
//         )}
//       </Modal>

//     </div>
//   );
// };

// export default Blogpage;




"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Newspaper,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  FileEdit,
  EyeIcon,
  CalendarDays,
} from "lucide-react";

import useSWR from "swr";

import DataTable from "@/app/components/admin/DataTable";
import StatCard from "@/app/components/admin/StatCard";
import Modal from "@/app/components/common/Modal";
import BlogForm from "@/app/components/admin/forms/BlogForm";
import apiServices from "@/app/services/apiSevices";
import toast from "react-hot-toast";
import { getLocalStorage } from "@/app/utils/localStorage";

const Blogpage = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const [selectedBlog, setSelectedBlog] = useState(null);
   const [editingBlog, setEditingBlog] = useState(null);

  const [page, setPage] = useState(1);
  const limit = 8;

  // ==========================================
  // GET ALL BLOGS API
  // ==========================================

  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR("/blogs", apiServices.get);

  // ==========================================
  // DYNAMIC BLOG DATA
  // ==========================================

  const blogs = useMemo(() => {
    const apiBlogs = Array.isArray(data?.data)
      ? data.data
      : [];

    return apiBlogs.map((blog) => ({
      ...blog,
      id: blog.id,
      title: blog.title || "",
      category: blog.category || "",
      author: blog.author || "Admin",
      status: blog.status || "Draft",
      views: Number(blog.views || 0),
      image: blog.image || "",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      date: blog.published_at || blog.created_at,
    }));
  }, [data]);

  // ==========================================
  // STATISTICS
  // ==========================================

  const stats = useMemo(
    () => [
      {
        title: "Total Blogs",
        value: blogs.length,
        icon: Newspaper,
        color: "red",
        description: "All blog posts",
      },
      {
        title: "Published",
        value: blogs.filter(
          (blog) => blog.status?.toLowerCase() === "published"
        ).length,
        icon: CheckCircle2,
        color: "green",
        description: "Live on website",
      },
      {
        title: "Drafts",
        value: blogs.filter(
          (blog) => blog.status?.toLowerCase() === "draft"
        ).length,
        icon: FileEdit,
        color: "orange",
        description: "Unpublished blogs",
      },
      {
        title: "Total Views",
        value: blogs
          .reduce(
            (sum, blog) => sum + Number(blog.views || 0),
            0
          )
          .toLocaleString(),
        icon: EyeIcon,
        color: "blue",
        description: "Overall blog views",
      },
    ],
    [blogs]
  );

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        blog.title.toLowerCase().includes(searchText) ||
        blog.category.toLowerCase().includes(searchText) ||
        blog.author.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        blog.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [blogs, search, statusFilter]);

  // ==========================================
  // PAGINATION
  // ==========================================

  const paginatedBlogs = filteredBlogs.slice(
    (page - 1) * limit,
    page * limit
  );

  // ==========================================
  // DATE FORMAT
  // ==========================================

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

  // ==========================================
  // MODAL HANDLERS
  // ==========================================

  const openAddModal = () => {
    setSelectedBlog(null);
    setIsModalOpen(true);
  };

  const openEditModal = (blog) => {
    setSelectedBlog(blog);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBlog(null);
  };

  const openViewModal = (blog) => {
    setSelectedBlog(blog);
    setIsViewOpen(true);
  };

  const closeViewModal = () => {
    setIsViewOpen(false);
    setSelectedBlog(null);
  };

  // ==========================================
  // SAVE BLOG
  // ==========================================

 const handleSaveBlog = async (formData) => {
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
    // return

    if (editingBlog) {
      // Update Blog
      await apiServices.put(
        `blogs/${editingBlog.id}`,
        formData
      );

      toast.success("Blog updated successfully!");
    } else {
      // Create Blog
      await apiServices.post("blogs", formData);

      toast.success("Blog added successfully!");

      // Reset filters and pagination
      setPage(1);
      setSearch("");
      // setStatus("All");
    }

    // Refresh blog list
    await mutate();

    // Close modal
    closeModal();

  } catch (error) {
    console.error("Save blog error:", error);

    toast.error(error.message || "Unable to save blog");

    throw error;
  }
};
  // ==========================================
  // DELETE BLOG
  // ==========================================

  const handleDeleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      // Connect your DELETE API here.
      // Do not remove the database record using local state only.

      console.log("Delete blog ID:", id);

    } catch (error) {
      console.error("Delete blog error:", error);
    }
  };

  // ==========================================
  // TABLE COLUMNS
  // ==========================================

  const columns = [
    {
      key: "title",
      label: "BLOG DETAILS",

      render: (row) => (
        <div className="flex items-center gap-3 min-w-[220px]">

          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-100 to-rose-100 flex items-center justify-center text-red-600 shrink-0 overflow-hidden">

            {row.image ? (
              <img
                src={row.image}
                alt={row.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <Newspaper size={20} />
            )}

          </div>

          <div className="min-w-0">

            <p className="font-semibold text-gray-800 truncate">
              {row.title}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              By {row.author}
            </p>

          </div>
        </div>
      ),
    },

    {
      key: "category",
      label: "CATEGORY",
    },

    {
      key: "date",
      label: "DATE",

      render: (row) => (
        <span className="flex items-center gap-2 text-gray-600 text-sm">
          <CalendarDays size={15} />
          {formatDate(row.date)}
        </span>
      ),
    },

    {
      key: "views",
      label: "VIEWS",

      render: (row) => (
        <span className="font-semibold text-gray-700">
          {Number(row.views || 0).toLocaleString()}
        </span>
      ),
    },

    {
      key: "status",
      label: "STATUS",

      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.status.toLowerCase() === "published"
              ? "bg-green-50 text-green-600"
              : "bg-orange-50 text-orange-600"
          }`}
        >
          {row.status}
        </span>
      ),
    },

    {
      key: "actions",
      label: "ACTIONS",

      render: (row) => (
        <div className="flex items-center gap-1">

          <button
            onClick={() => openViewModal(row)}
            className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
            title="View"
          >
            <Eye size={17} />
          </button>

          <button
            onClick={() => openEditModal(row)}
            className="p-2 rounded-lg text-green-600 hover:bg-green-50"
            title="Edit"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => handleDeleteBlog(row.id)}
            className="p-2 rounded-lg text-red-600 hover:bg-red-50"
            title="Delete"
          >
            <Trash2 size={17} />
          </button>

        </div>
      ),
    },
  ];

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="space-y-6 pb-8">

      {/* PAGE HEADING */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Blog Management
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Create, manage and publish your blood donation blogs.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <Plus size={18} />
          Add New Blog
        </button>

      </div>

      {/* STATISTICS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {stats.map((item, index) => (
          <StatCard
            key={item.title}
            {...item}
            index={index}
          />
        ))}

      </div>

      {/* STATUS FILTER */}

      <div className="flex flex-wrap items-center gap-2">

        {["All", "Published", "Draft"].map((status) => (

          <button
            key={status}
            onClick={() => {
              setStatusFilter(status);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              statusFilter === status
                ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:border-red-300"
            }`}
          >
            {status}
          </button>

        ))}

      </div>

      {/* DATA TABLE */}

      <DataTable
        title="All Blogs"
        subtitle="Manage all your blog posts from here."
        columns={columns}
        data={paginatedBlogs}
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        searchPlaceholder="Search blogs..."
        loading={isLoading}
        emptyMessage={
          error
            ? "Failed to load blogs."
            : "No blogs found."
        }
        page={page}
        limit={limit}
        total={filteredBlogs.length}
        onPageChange={setPage}
      />

      {/* ADD / EDIT MODAL */}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedBlog ? "Edit Blog" : "Create New Blog"}
        subtitle="Enter blog details below."
        size="xl"
      >
        <BlogForm
          key={editingBlog?.id || "new-donor"}
          initialData={editingBlog || null}
          // initialData={selectedBlog}
          onSubmit={handleSaveBlog}
          onCancel={closeModal}
        />
      </Modal>

      {/* VIEW BLOG MODAL */}

      <Modal
        isOpen={isViewOpen}
        onClose={closeViewModal}
        title="Blog Details"
        subtitle="View complete blog information."
        size="lg"
      >

        {selectedBlog && (

          <div className="space-y-4">

            {/* BLOG IMAGE */}

            {selectedBlog.image && (
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="w-full h-52 object-cover rounded-xl"
              />
            )}

            {/* BLOG TITLE */}

            <div>

              <span className="text-xs font-semibold text-red-600 uppercase">
                {selectedBlog.category}
              </span>

              <h2 className="text-xl font-bold text-gray-800 mt-1">
                {selectedBlog.title}
              </h2>

            </div>

            {/* BLOG META */}

            <div className="flex flex-wrap gap-4 text-sm text-gray-500">

              <span>
                Author: {selectedBlog.author}
              </span>

              <span>
                Date: {formatDate(selectedBlog.date)}
              </span>

              <span>
                Status: {selectedBlog.status}
              </span>

              <span>
                Views: {selectedBlog.views}
              </span>

            </div>

            {/* EXCERPT */}

            <div className="p-4 rounded-xl bg-gray-50">

              <p className="text-sm font-semibold text-gray-700 mb-2">
                Description
              </p>

              <p className="text-sm text-gray-600">
                {selectedBlog.excerpt || "-"}
              </p>

            </div>

            {/* CONTENT */}

            <div>

              <p className="text-sm font-semibold text-gray-700 mb-2">
                Blog Content
              </p>

              <p className="text-sm text-gray-600 leading-7 whitespace-pre-wrap">
                {selectedBlog.content || "-"}
              </p>

            </div>

            {/* SEO DETAILS */}

            <div className="p-4 rounded-xl bg-gray-50 space-y-2">

              <p className="text-sm font-semibold text-gray-700">
                SEO Information
              </p>

              <p className="text-sm text-gray-600">
                Meta Title: {selectedBlog.meta_title || "-"}
              </p>

              <p className="text-sm text-gray-600">
                Meta Description: {selectedBlog.meta_description || "-"}
              </p>

              <p className="text-sm text-gray-600">
                Meta Keywords: {selectedBlog.meta_keywords || "-"}
              </p>

              <p className="text-sm text-gray-600">
                Slug: {selectedBlog.slug || "-"}
              </p>

            </div>

          </div>

        )}

      </Modal>

    </div>
  );
};

export default Blogpage;


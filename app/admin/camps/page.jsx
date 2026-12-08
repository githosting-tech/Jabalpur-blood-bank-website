
"use client";

import React, { useState } from "react";

import DataTable from "@/app/components/admin/DataTable";
import StatCard from "@/app/components/admin/StatCard";
import Modal from "@/app/components/common/Modal";
import Donationcampfrom from "@/app/components/admin/forms/Donationcampfrom";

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

// STATISTICS
const stats = [
  {
    title: "Total Camps",
    value: "50",
    icon: CalendarDays,
    color: "red",
    trend: "+12%",
  },
  {
    title: "Upcoming Camps",
    value: "12",
    icon: CalendarCheck,
    color: "orange",
    trend: "+8%",
  },
  {
    title: "Completed Camps",
    value: "38",
    icon: CheckCircle2,
    color: "green",
    trend: "+15%",
  },
  {
    title: "Total Registrations",
    value: "2,500",
    icon: Users,
    color: "rose",
    trend: "+20%",
  },
];

// DEMO DATA
const initialCamps = [
  {
    id: 1,
    name: "Mega Blood Donation Camp",
    date: "15 Dec 2026",
    location: "Jabalpur",
    status: "Upcoming",
  },
  {
    id: 2,
    name: "Community Blood Camp",
    date: "20 Dec 2026",
    location: "Jabalpur",
    status: "Completed",
  },
];

const Page = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [camps, setCamps] = useState(initialCamps);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState(null);
  const [viewCamp, setViewCamp] = useState(null);

  // SEARCH
  const filtered = camps.filter((item) =>
    `${item.name} ${item.location} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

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
  const handleSaveCamp = (formData) => {
    if (selectedCamp) {
      setCamps((prev) =>
        prev.map((camp) =>
          camp.id === selectedCamp.id
            ? { ...camp, ...formData }
            : camp
        )
      );

      toast.success("Camp updated successfully");
    } else {
      const newCamp = {
        ...formData,
        id: Date.now(),
      };

      setCamps((prev) => [newCamp, ...prev]);

      toast.success("Camp added successfully");
    }

    setIsModalOpen(false);
    setSelectedCamp(null);
  };

  // DELETE CAMP
  const handleDeleteCamp = (camp) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${camp.name}?`
    );

    if (!confirmDelete) return;

    setCamps((prev) =>
      prev.filter((item) => item.id !== camp.id)
    );

    toast.success("Camp deleted successfully");
  };

  // TABLE COLUMNS
  const columns = [
    {
      key: "name",
      label: "Camp Name",
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-800">
            {row.name}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Camp ID: #{row.id}
          </p>
        </div>
      ),
    },
    {
      key: "date",
      label: "Date",
    },
    {
      key: "location",
      label: "Location",
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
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
            className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            onClick={() => handleEditCamp(row)}
            title="Edit Camp"
            className="p-2 rounded-lg text-amber-500 hover:bg-amber-50 transition"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={() => handleDeleteCamp(row)}
            title="Delete Camp"
            className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4 sm:p-5 space-y-5">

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

  <div className="flex flex-wrap gap-2">
    <button
      type="button"
      onClick={handleAddCamp}
      className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <Plus size={17} />
      Add New Camp
    </button>
  </div>
</div>

        

      {/* STAT CARDS */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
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

      {/* ADD / EDIT CAMP MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCamp(null);
        }}
        title={selectedCamp ? "Edit Donation Camp" : "Add New Camp"}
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
            <div>
              <p className="text-xs text-gray-400">Camp Name</p>
              <p className="font-bold text-gray-800 mt-1">
                {viewCamp.name}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Date</p>
              <p className="text-sm font-semibold text-gray-700 mt-1">
                {viewCamp.date}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Location</p>
              <p className="text-sm font-semibold text-gray-700 mt-1">
                {viewCamp.location}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Status</p>
              <p className="text-sm font-semibold text-red-600 mt-1">
                {viewCamp.status}
              </p>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default Page;

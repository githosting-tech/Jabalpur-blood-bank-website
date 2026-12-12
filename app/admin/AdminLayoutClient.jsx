
"use client";

import React, { useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";

export default function AdminLayoutClient({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#fff8fa]">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <main
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "lg:ml-[68px]" : "lg:ml-[224px]"
        }`}
      >
        <Header />

        <div className="p-3 sm:p-4">
          {children}
        </div>
      </main>
    </div>
  );
}

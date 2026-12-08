// import React from "react";
// import Sidebar from "../components/admin/Sidebar";
// import Header from "../components/admin/Header";


// export default function AdminLayout({ children }) {
//   return (
//      <div className="min-h-screen bg-slate-50">
//       <Sidebar />

//       <div className="min-h-screen lg:ml-[248px]">
//         <Header />

//         <main className="min-h-[calc(100vh-72px)] p-4 sm:p-6 lg:p-7">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useState } from "react";
// import Sidebar from "../components/admin/Sidebar";
// import Header from "../components/admin/Header";


// export default function AdminLayout({ children }) {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Sidebar
//         collapsed={collapsed}
//         setCollapsed={setCollapsed}
//       />

//       <div
//         className={`min-h-screen transition-[margin] duration-300 ease-in-out ${
//           collapsed ? "lg:ml-[82px]" : "lg:ml-[248px]"
//         }`}
//       >
//         <Header />

//         <main className="min-h-[calc(100vh-72px)] p-4 pt-16 sm:p-6 sm:pt-16 lg:p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }



"use client";

import React, { useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";

export default function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    // <div className="min-h-screen bg-slate-50">
    //   <Sidebar
    //     collapsed={collapsed}
    //     setCollapsed={setCollapsed}
    //   />

    //   {/* Main Content */}
    //   <div
    //     className={`min-h-screen transition-[margin] duration-300 ease-in-out ${
    //       collapsed ? "lg:ml-[82px]" : "lg:ml-[248px]"
    //     }`}
    //   >
    //     <Header />

    //     <main className="min-h-[calc(100vh-72px)] p-4 pt-16 sm:p-6 sm:pt-16 lg:p-6">
    //       {children}
    //     </main>
    //   </div>
    // </div>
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



// "use client";

// import React from "react";
// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   ArrowUpDown,
//   FilterX,
// } from "lucide-react";

// const DataTable = ({
//   title = "All Records",
//   subtitle,
//   columns = [],
//   data = [],
//   search = "",
//   onSearchChange,
//   searchPlaceholder = "Search records...",
//   filters,
//   actions,
//   loading = false,
//   emptyMessage = "No records found",
//   page = 1,
//   limit = 10,
//   total,
//   onPageChange,
//   onRowClick,
// }) => {
//   const filteredData = data;
//   const totalRecords = total ?? filteredData.length;
//   const totalPages = Math.max(1, Math.ceil(totalRecords / limit));

//   const start = totalRecords === 0 ? 0 : (page - 1) * limit + 1;
//   const end = Math.min(page * limit, totalRecords);

//   return (
//     <div className="bg-white border border-red-50 rounded-2xl shadow-sm overflow-hidden">

//       {/* HEADER */}
//       <div className="p-4 sm:p-5 border-b border-gray-100">
//         <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">

//           <div>
//             <h2 className="text-base font-bold text-gray-900">
//               {title}
//             </h2>
//             {subtitle && (
//               <p className="text-xs text-gray-400 mt-1">
//                 {subtitle}
//               </p>
//             )}
//           </div>

//           <div className="flex flex-col sm:flex-row gap-3">

//             {/* SEARCH */}
//             {onSearchChange && (
//               <div className="relative">
//                 <Search
//                   size={17}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />

//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => onSearchChange(e.target.value)}
//                   placeholder={searchPlaceholder}
//                   className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-50 transition"
//                 />
//               </div>
//             )}

//             {/* FILTERS */}
//             {filters && (
//               <div className="flex flex-wrap items-center gap-2">
//                 {filters}
//               </div>
//             )}

//             {/* EXTRA ACTIONS */}
//             {actions && (
//               <div className="flex items-center gap-2">
//                 {actions}
//               </div>
//             )}

//           </div>
//         </div>
//       </div>

//       {/* TABLE */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[750px] text-left">

//           <thead>
//             <tr className="bg-red-50/60 text-xs text-gray-500 uppercase tracking-wider">
//               {columns.map((column, index) => (
//                 <th
//                   key={column.key || index}
//                   className={`px-5 py-4 font-semibold whitespace-nowrap ${
//                     column.headerClassName || ""
//                   }`}
//                   style={{ width: column.width }}
//                 >
//                   {column.label}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-100">

//             {loading ? (
//               Array.from({ length: 5 }).map((_, index) => (
//                 <tr key={index}>
//                   {columns.map((column, i) => (
//                     <td key={i} className="px-5 py-5">
//                       <div className="h-4 w-24 rounded-md bg-gray-100 animate-pulse" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : filteredData.length > 0 ? (
//               filteredData.map((row, rowIndex) => (
//                 <tr
//                   key={row.id ?? rowIndex}
//                   onClick={() => onRowClick?.(row)}
//                   className={`hover:bg-red-50/30 transition-colors ${
//                     onRowClick ? "cursor-pointer" : ""
//                   }`}
//                 >
//                   {columns.map((column, colIndex) => (
//                     <td
//                       key={column.key || colIndex}
//                       className={`px-5 py-4 text-sm text-gray-600 ${
//                         column.cellClassName || ""
//                       }`}
//                     >
//                       {column.render
//                         ? column.render(row, rowIndex)
//                         : row[column.key] ?? "-"}
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan={columns.length || 1}
//                   className="py-16 text-center"
//                 >
//                   <div className="flex flex-col items-center">
//                     <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-3">
//                       <FilterX size={22} className="text-red-400" />
//                     </div>

//                     <h3 className="text-sm font-bold text-gray-800">
//                       {emptyMessage}
//                     </h3>

//                     <p className="text-xs text-gray-400 mt-1">
//                       Try changing your search or filters.
//                     </p>
//                   </div>
//                 </td>
//               </tr>
//             )}

//           </tbody>
//         </table>
//       </div>

//       {/* PAGINATION */}
//       <div className="px-4 sm:px-5 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">

//         <p className="text-xs text-gray-500">
//           Showing{" "}
//           <span className="font-bold text-gray-800">{start}</span>
//           {" "}to{" "}
//           <span className="font-bold text-gray-800">{end}</span>
//           {" "}of{" "}
//           <span className="font-bold text-gray-800">{totalRecords}</span>
//           {" "}records
//         </p>

//         <div className="flex items-center gap-2">

//           <button
//             type="button"
//             disabled={page <= 1}
//             onClick={() => onPageChange?.(page - 1)}
//             className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
//           >
//             <ChevronLeft size={17} />
//           </button>

//           <span className="text-xs font-semibold text-gray-600 px-2">
//             Page {page} of {totalPages}
//           </span>

//           <button
//             type="button"
//             disabled={page >= totalPages}
//             onClick={() => onPageChange?.(page + 1)}
//             className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
//           >
//             <ChevronRight size={17} />
//           </button>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default DataTable;




"use client";

import React from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  FilterX,
} from "lucide-react";

const DataTable = ({
  title = "All Records",
  subtitle,
  columns = [],
  data = [],
  search = "",
  onSearchChange,
  searchPlaceholder = "Search records...",
  filters,
  actions,
  loading = false,
  emptyMessage = "No records found",
  page = 1,
  limit = 10,
  total,
  onPageChange,
  onRowClick,
}) => {
  const totalRecords = total ?? data.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / limit));

  const start =
    totalRecords === 0 ? 0 : (page - 1) * limit + 1;

  const end = Math.min(page * limit, totalRecords);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center">

        <div>
          <h2 className="text-sm font-bold text-gray-800">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-xs text-gray-400">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">

          {/* SEARCH */}
          {onSearchChange && (
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-xs outline-none transition focus:border-red-400 focus:bg-white sm:w-52"
              />
            </div>
          )}

          {/* FILTERS */}
          {filters && (
            <div className="flex flex-wrap gap-2">
              {filters}
            </div>
          )}

          {/* ACTIONS */}
          {actions && (
            <div className="flex flex-wrap gap-2">
              {actions}
            </div>
          )}

        </div>
      </div>

      {/* TABLE */}
      <div className="w-full overflow-x-auto">

        <table className="w-full min-w-[750px] text-left">

          <thead>
            <tr className="bg-gray-50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">

              {columns.map((column, index) => (
                <th
                  key={column.key || index}
                  className={`whitespace-nowrap px-4 py-3 ${
                    column.headerClassName || ""
                  }`}
                  style={{ width: column.width }}
                >
                  {column.label}
                </th>
              ))}

            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {columns.map((column, i) => (
                    <td key={i} className="px-4 py-3">
                      <div className="h-3.5 w-24 animate-pulse rounded bg-gray-100" />
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr
                  key={row.id ?? rowIndex}
                  onClick={() => onRowClick?.(row)}
                  className={`transition hover:bg-red-50/30 ${
                    onRowClick ? "cursor-pointer" : ""
                  }`}
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={column.key || colIndex}
                      className={`px-4 py-3 text-xs text-gray-600 ${
                        column.cellClassName || ""
                      }`}
                    >
                      {column.render
                        ? column.render(row, rowIndex)
                        : row[column.key] ?? "-"}
                        {/* {column.render
                          ? column.render(row[column.key], row, rowIndex)
                          : row[column.key] ?? "-"} */}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="px-5 py-12 text-center"
                >
                  <FilterX
                    size={30}
                    className="mx-auto mb-2 text-gray-300"
                  />

                  <p className="text-sm font-semibold text-gray-600">
                    {emptyMessage}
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
          {start} - {end} of {totalRecords} records
        </p>

        <div className="flex items-center gap-2">

          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange?.(page - 1)}
            className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="rounded-lg bg-gradient-to-r from-red-600 to-rose-600 px-3 py-1.5 text-xs font-semibold text-white">
            {page} / {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange?.(page + 1)}
            className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>

        </div>
      </div>

    </div>
  );
};

export default DataTable;


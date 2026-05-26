// "use client";

// import { useEffect, useState, useMemo } from "react";
// import Link from "next/link";
// import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
// import {
//   useReactTable,
//   getCoreRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   getFilteredRowModel,
//   flexRender,
// } from "@tanstack/react-table";

// // ✅ 1. Import the Modal
// import AddPlantModal from "./AddPlantModal"; 
// import EditPlantModal from "./EditPlantModal";

// export default function AdminDashboard() {
//   const [plants, setPlants] = useState([]);
//   const [sorting, setSorting] = useState([]);
//   const [globalFilter, setGlobalFilter] = useState("");

//   // ✅ 2. Add state for modal visibility
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // ✅ 2. Edit Modal State
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [editingPlant, setEditingPlant] = useState(null);

//   const fetchPlants = async () => {
//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/plants`);
//       const data = await res.json();
//       setPlants(data);
//     } catch (error) {
//       console.error("Failed to fetch plants", error);
//     }
//   };

//   useEffect(() => {
//     fetchPlants();
//   }, []);

//   const openEditModal = (plant) => {
//     setEditingPlant(plant);
//     setIsEditModalOpen(true);
//   };

//   const deletePlant = async (id) => {
//     if (!confirm("Are you sure want to delete this plant?")) return;
//     try {
//       await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/plants/${id}`, { method: "DELETE" });
//       fetchPlants();
//     } catch (error) { console.error("Error deleting", error); }
//   };

//   const columns = useMemo(() => [
//     { accessorKey: "name", header: "Plant Name", cell: (info) => <span className="font-semibold">{info.getValue()}</span> },
//     { accessorKey: "category", header: "Category" },
//     { accessorKey: "price", header: "Price", cell: (info) => `$${info.getValue()}` },
//     {
//       id: "actions",
//       header: "Actions",
//       cell: ({ row }) => (
//         <div className="flex justify-end gap-3">
//           <Link href={`/admin/edit/${row.original.id}`} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></Link>
//           <button onClick={() => deletePlant(row.original.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
//         </div>
//       ),
//     },
//   ], []);

//   const table = useReactTable({
//     data: plants,
//     columns,
//     state: { sorting, globalFilter },
//     onSortingChange: setSorting,
//     onGlobalFilterChange: setGlobalFilter,
//     getCoreRowModel: getCoreRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     initialState: { pagination: { pageSize: 5 } }
//   });

//   return (
//     <main className="max-w-7xl mx-auto px-6 py-16">
//       {/* ✅ 3. Place the Modal Here */}
//       <AddPlantModal 
//         isOpen={isModalOpen} 
//         onClose={() => setIsModalOpen(false)} 
//         onPlantAdded={fetchPlants} 
//       />
//       <EditPlantModal 
//         isOpen={isEditModalOpen}
//         onClose={() => setIsEditModalOpen(false)}
//         plant={editingPlant} // Pass the selected plant
//         onPlantUpdated={fetchPlants}
//       />

//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-4xl font-bold text-green-900">Admin Panel 🌿</h1>

//         {/* ✅ 4. Change Link to Button to open Modal */}
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="bg-green-700 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-green-800 transition-all shadow-md"
//         >
//           <Plus size={18} /> Add Plant
//         </button>
//       </div>

//       {/* Search Bar */}
//       <div className="mb-6 relative">
//         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//           <Search className="h-5 w-5 text-gray-400" />
//         </div>
//         <input
//           value={globalFilter ?? ""}
//           onChange={(e) => setGlobalFilter(e.target.value)}
//           className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 focus:ring-green-500 focus:border-green-500"
//           placeholder="Search plants..."
//         />
//       </div>

//       {/* Table (Simplified for brevity, use your existing table code here) */}
//       <div className="bg-white rounded-3xl shadow-lg border border-green-100 overflow-hidden">
//         <table className="w-full text-left">
//           <thead className="bg-green-50 text-green-900 border-b border-green-100">
//             {table.getHeaderGroups().map((headerGroup) => (
//               <tr key={headerGroup.id}>
//                 {headerGroup.headers.map((header) => (
//                   <th key={header.id} className="p-4 font-semibold cursor-pointer" onClick={header.column.getToggleSortingHandler()}>
//                     {flexRender(header.column.columnDef.header, header.getContext())}
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>
//           <tbody className="divide-y divide-gray-100">
//             {table.getRowModel().rows.map((row) => (
//               <tr key={row.id} className="hover:bg-green-50/50">
//                 {row.getVisibleCells().map((cell) => (
//                   <td key={cell.id} className="p-4 text-gray-700">
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {/* Pagination Controls */}
//         <div className="p-4 flex justify-between items-center bg-gray-50/50">
//              <span className="text-sm text-gray-500">Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
//              <div className="flex gap-2">
//                 <button className="p-2 border rounded hover:bg-white" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}><ChevronLeft size={20} /></button>
//                 <button className="p-2 border rounded hover:bg-white" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}><ChevronRight size={20} /></button>
//              </div>
//         </div>
//       </div>
//     </main>
//   );
// }

"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";

import AddPlantModal from "./AddPlantModal";
// ✅ 1. Import Edit Modal
import EditPlantModal from "./EditPlantModal";

export default function AdminDashboard() {
  const [plants, setPlants] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // ✅ 2. Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);

  const fetchPlants = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/plants`);
      const data = await res.json();
      setPlants(data);
      console.log(data)
    } catch (error) {
      console.error("Failed to fetch plants", error);
    }
  };

  useEffect(() => {
    fetchPlants();
  }, []);

  // ✅ 3. Handler to open Edit Modal
  const openEditModal = (plant) => {
    setEditingPlant(plant);
    setIsEditModalOpen(true);
  };

  const deletePlant = async (id) => {
    if (!confirm("Are you sure want to delete this plant?")) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/plants/${id}`, { method: "DELETE" });
    fetchPlants();
  };

  const columns = useMemo(() => [
    { accessorKey: "id", header: "id" },
    { accessorKey: "name", header: "Plant Name", cell: (info) => <span className="font-semibold">{info.getValue()}</span> },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "price", header: "Price", cell: (info) => `$${info.getValue()}` },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex justify gap-3">
          {/* ✅ 4. Changed Link to Button calling openEditModal */}
          <button
            onClick={() => openEditModal(row.original)}
            className="text-blue-600 hover:text-blue-800 transition-colors"
          >
            <Pencil size={18} />
          </button>

          <button onClick={() => deletePlant(row.original.id)} className="text-red-600 hover:text-red-800 transition-colors">
            <Trash2 size={18} />
          </button>
        </div>
      ),
    },
  ], []);

  const table = useReactTable({
    data: plants,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } }
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">

      {/* Add Modal */}
      <AddPlantModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onPlantAdded={fetchPlants}
      />

      {/* ✅ 5. Render Edit Modal */}
      <EditPlantModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        plant={editingPlant} // Pass the selected plant
        onPlantUpdated={fetchPlants}
      />

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-green-900">Admin Panel 🌿</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-green-700 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-green-800 transition-all shadow-md"
        >
          <Plus size={18} /> Add Plant
        </button>
      </div>

      {/* ... (Search Bar and Table code remains exact same as previous response) ... */}
      <div className="mb-6 relative">
        {/* Search Input Code... */}
        <input
          value={globalFilter ?? ""}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="block w-full pl-3 pr-3 py-3 border border-gray-200 rounded-xl"
          placeholder="Search..."
        />
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-green-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-green-50 text-green-900 border-b border-green-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="p-4 font-semibold cursor-pointer" onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-100">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-green-50/50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="p-4 text-gray-700">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination ... */}
        <div className="p-4 flex justify-between items-center bg-gray-50/50">
          <span className="text-sm text-gray-500">Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
          <div className="flex gap-2">
            <button className="p-2 border rounded hover:bg-white" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}><ChevronLeft size={20} /></button>
            <button className="p-2 border rounded hover:bg-white" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>

    </main>
  );
}
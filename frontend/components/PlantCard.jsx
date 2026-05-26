// import Link from "next/link";

// export default function PlantCard({ plant }) {
//   return (
//     <div className="group relative bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl overflow-hidden border border-green-100 hover:border-green-300 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
//       <div className="relative overflow-hidden">
//         <img
//           src={plant.main_image}
//           className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//       </div>

//       <div className="p-6">
//         <div className="flex items-start justify-between mb-3">
//           <h3 className="font-bold text-xl text-gray-800 group-hover:text-green-700 transition-colors">
//             {plant.name}
//           </h3>
//           <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg">
//             Rs.{plant.price}
//           </span>
//         </div>

//         <Link
//           href={`/plant/${plant.id}`}
//           className="flex items-center justify-center gap-2 mt-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transform transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
//         >
//           <span>View Details</span>
//           <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//           </svg>
//         </Link>
//       </div>
//     </div>
//   );
// }

import React from 'react';
import Link from "next/link";

export default function PlantCard({ plant }) {
  return (
    <Link
    href={`/plant/${plant.id}`}
    >
    <div className="bg-white rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="bg-gray-100 aspect-square">
        <img
          src={plant.image}
          alt={plant.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 text-center">
        <h3 className="text-gray-800 font-medium text-base mb-1">
          {plant.name}
        </h3>
        <p className="text-amber-600 text-sm font-medium">
        {plant.price}
        </p>
      </div>
    </div>
    
    </Link>
    
  );
}
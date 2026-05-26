// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   ArrowLeft,
//   Heart,
//   Share2,
//   Phone,
//   MessageCircle,
//   MapPin,
//   CheckCircle,
//   Leaf,
// } from "lucide-react";
// import { useRouter, useParams } from "next/navigation";
// import Navbar from "@/components/Navbar";

// // Animation variants
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.1 },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.5, ease: "easeOut" },
//   },
// };

// const imageVariants = {
//   hidden: { opacity: 0, scale: 0.9 },
//   visible: {
//     opacity: 1,
//     scale: 1,
//     transition: { duration: 0.6, ease: "easeOut" },
//   },
// };

// export default function PlantDetails() {
//   const router = useRouter();
//   const params = useParams();
//   const id = params.id; // ✅ keep as string

//   const [plant, setPlant] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadPlant() {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/plants/${id}`
//         );

//         if (!res.ok) throw new Error("Plant not found");

//         const data = await res.json();
//         setPlant(data);
//       } catch (err) {
//         console.log("Error fetching plant:", err);
//         setPlant(null);
//       } finally {
//         setLoading(false);
//       }
//     }

//     if (id) loadPlant();
//   }, [id]);
//   // ✅ Loading UI
//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
//           <p className="text-lg font-semibold text-green-700">
//             Loading plant details...
//           </p>
//         </div>
//       </>
//     );
//   }

//   // ✅ Not found UI
//   if (!plant) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="text-center bg-white/80 backdrop-blur-lg p-12 rounded-3xl shadow-xl"
//           >
//             <div className="text-6xl mb-4">🌿</div>
//             <p className="text-2xl font-bold text-gray-800 mb-2">
//               Plant not found
//             </p>
//             <p className="text-gray-600 mb-6">
//               This plant doesn't exist in our collection
//             </p>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => router.push("/shop")}
//               className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold"
//             >
//               Back to Shop
//             </motion.button>
//           </motion.div>
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />

//       <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-teal-50/20 relative overflow-hidden">
//         {/* Animated Background */}
//         <motion.div
//           animate={{
//             x: [0, 30, -20, 0],
//             y: [0, -50, 20, 0],
//             scale: [1, 1.1, 0.9, 1],
//           }}
//           transition={{
//             duration: 7,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute top-20 -right-20 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
//         />

//         <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
//           {/* Back Button */}
//           <motion.button
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             whileHover={{ x: -5 }}
//             onClick={() => router.back()}
//             className="flex items-center gap-2 text-gray-700 hover:text-green-600 mb-8 group transition-colors duration-300"
//           >
//             <ArrowLeft
//               className="group-hover:-translate-x-1 transition-transform duration-300"
//               size={20}
//             />
//             <span className="font-medium">Back to Plants</span>
//           </motion.button>

//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="grid lg:grid-cols-2 gap-12 items-start"
//           >
//             {/* Image Section */}
//             <motion.div variants={itemVariants} className="space-y-6">
//               <motion.div variants={imageVariants} className="relative group">
//                 <img
//                   src={plant.image}
//                   alt={plant.name}
//                   className="relative rounded-3xl shadow-2xl w-full aspect-square object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
//                 />

//                 {/* Floating Badge */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.5 }}
//                   className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl"
//                 >
//                   <div className="flex items-center gap-2">
//                     <div className="bg-green-100 p-2 rounded-xl">
//                       <CheckCircle className="text-green-600" size={24} />
//                     </div>
//                     <div>
//                       <div className="font-bold text-gray-900 text-sm">
//                         100% Healthy
//                       </div>
//                       <div className="text-xs text-gray-600">Quality Assured</div>
//                     </div>
//                   </div>
//                 </motion.div>
//               </motion.div>

//               {/* Action Buttons */}
//               <motion.div variants={itemVariants} className="flex gap-3 mt-6">
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-green-200 text-gray-700 px-6 py-3 rounded-2xl font-semibold hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-2"
//                 >
//                   <Heart size={20} />
//                   Save
//                 </motion.button>
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-green-200 text-gray-700 px-6 py--3 rounded-2xl font-semibold hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-2"
//                 >
//                   <Share2 size={20} />
//                   Share
//                 </motion.button>
//               </motion.div>
//             </motion.div>

//             {/* Details Section */}
//             <motion.div variants={itemVariants} className="space-y-8">
//               {/* Category Badge */}
//               <motion.span
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.3 }}
//                 className="inline-block bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-5 py-2 rounded-full text-sm font-semibold border border-green-200"
//               >
//                 {plant.category}
//               </motion.span>

//               {/* Title & Price */}
//               <div>
//                 <motion.h1
//                   variants={itemVariants}
//                   className="text-5xl font-bold text-gray-900 leading-tight"
//                 >
//                   {plant.name}
//                 </motion.h1>

//                 <motion.div
//                   variants={itemVariants}
//                   className="flex items-baseline gap-3 mt-4"
//                 >
//                   <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
//                     Rs. {plant.price}
//                   </span>
//                 </motion.div>
//               </div>

//               {/* Description */}
//               <motion.div
//                 variants={itemVariants}
//                 className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-100"
//               >
//                 <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
//                   <Leaf className="text-green-600" size={20} />
//                   About this plant
//                 </h3>
//                 <p className="text-gray-700 leading-relaxed">
//                   {plant.description ||
//                     "Healthy, well-grown plant perfect for home and garden."}
//                 </p>
//               </motion.div>

//               {/* Contact Buttons */}
//               <motion.div variants={itemVariants} className="space-y-4">
//                 <motion.a
//                   href={`https://wa.me/94771234567?text=I want to order ${plant.name}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                   className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3"
//                 >
//                   <MessageCircle size={24} />
//                   Order via WhatsApp
//                 </motion.a>

//                 <motion.a
//                   href="tel:+94771234567"
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                   className="w-full bg-white/80 backdrop-blur-sm border-2 border-green-200 text-green-700 px-8 py-4 rounded-2xl font-bold text-lg hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-3"
//                 >
//                   <Phone size={24} />
//                   Call Us Now
//                 </motion.a>
//               </motion.div>

//               {/* Visit Store */}
//               <motion.div
//                 variants={itemVariants}
//                 className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border border-green-200"
//               >
//                 <div className="flex items-start gap-3">
//                   <div className="bg-white p-3 rounded-xl">
//                     <MapPin className="text-green-600" size={24} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-1">
//                       Visit Our Nursery
//                     </h4>
//                     <p className="text-gray-700 text-sm mb-2">
//                       123 Green Street, Negombo, Sri Lanka
//                     </p>
//                     <p className="text-gray-600 text-sm">
//                       Open Mon-Sat: 8AM - 7PM | Sun: 9AM - 5PM
//                     </p>
//                   </div>
//                 </div>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </main>
//     </>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Share2,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle,
  Leaf,
} from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import staticPlants from "@/data/plants";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function PlantDetails() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ slider index
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    async function loadPlant() {
      try {
        // const res = await fetch(
        //   `${process.env.NEXT_PUBLIC_API_URL}/api/plants/${id}`
        // );

        // if (!res.ok) throw new Error("Plant not found");

        // const data = await res.json();
        const data = staticPlants.find(p => p.id.toString() === id || p._id === id);
        if (!data) throw new Error("Plant not found");

        setPlant(data);

        // start slider from main image
        setActiveIndex(0);
      } catch (err) {
        console.log("Error fetching plant:", err);
        setPlant(null);
      } finally {
        setLoading(false);
      }
    }

    if (id) loadPlant();
  }, [id]);

  // ✅ auto slider
  useEffect(() => {
    if (!plant) return;

    const all = [plant.main_image, ...(plant.images || [])];

    if (all.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % all.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [plant]);

  // ✅ Loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <p className="text-lg font-semibold text-green-700">
          Loading plant details...
        </p>
      </div>
    );
  }

  // ✅ Not found UI
  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white/80 backdrop-blur-lg p-12 rounded-3xl shadow-xl"
        >
          <div className="text-6xl mb-4">🌿</div>
          <p className="text-2xl font-bold text-gray-800 mb-2">
            Plant not found
          </p>
          <p className="text-gray-600 mb-6">
            This plant does not exist in our collection
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/shop")}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold"
          >
            Back to Shop
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // ✅ combine images
  // For mock data, we might only have `image`
  const allImages = plant.main_image ? [plant.main_image, ...(plant.images || [])] : (plant.image ? [plant.image] : []);
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-teal-50/20 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -50, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 -right-20 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-700 hover:text-green-600 mb-8 group transition-colors duration-300"
        >
          <ArrowLeft
            className="group-hover:-translate-x-1 transition-transform duration-300"
            size={20}
          />
          <span className="font-medium">Back to Plants</span>
        </motion.button>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          {/* ✅ Image Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* ✅ Auto Slider */}
            <motion.div variants={imageVariants} className="relative group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={allImages[activeIndex]?.startsWith('http') || allImages[activeIndex]?.startsWith('/') ? allImages[activeIndex] : `${process.env.NEXT_PUBLIC_API_URL}${allImages[activeIndex]}`}

                  alt={plant.name}
                  className="relative rounded-3xl shadow-2xl w-full aspect-square object-cover"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.5 }}
                  drag={allImages.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(e, info) => {
                    if (allImages.length <= 1) return;

                    if (info.offset.x < -50) {
                      setActiveIndex((prev) => (prev + 1) % allImages.length);
                    } else if (info.offset.x > 50) {
                      setActiveIndex(
                        (prev) => (prev - 1 + allImages.length) % allImages.length
                      );
                    }
                  }}
                />
              </AnimatePresence>

              {/* Slider Dots */}
              {allImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {allImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        i === activeIndex ? "bg-green-700" : "bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="bg-green-100 p-2 rounded-xl">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">
                      100% Healthy
                    </div>
                    <div className="text-xs text-gray-600">Quality Assured</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* ✅ Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-3 flex-wrap">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-2xl overflow-hidden border-2 transition ${
                      index === activeIndex
                        ? "border-green-600"
                        : "border-green-200 hover:border-green-400"
                    }`}
                  >
                    <img
                      src={img?.startsWith('http') || img?.startsWith('/') ? img : `${process.env.NEXT_PUBLIC_API_URL}${img}`}
                      alt={`thumb-${index}`}
                      className="h-20 w-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex gap-3 mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-green-200 text-gray-700 px-6 py-3 rounded-2xl font-semibold hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Heart size={20} />
                Save
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-green-200 text-gray-700 px-6 py-3 rounded-2xl font-semibold hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Share2 size={20} />
                Share
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ✅ Details Section */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Category Badge */}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-5 py-2 rounded-full text-sm font-semibold border border-green-200"
            >
              {plant.category}
            </motion.span>

            {/* Title & Price */}
            <div>
              <motion.h1
                variants={itemVariants}
                className="text-5xl font-bold text-gray-900 leading-tight"
              >
                {plant.name}
              </motion.h1>

              <motion.div
                variants={itemVariants}
                className="flex items-baseline gap-3 mt-4"
              >
                <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Rs. {plant.price}
                </span>
              </motion.div>
            </div>

            {/* Description */}
            <motion.div
              variants={itemVariants}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-green-100"
            >
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Leaf className="text-green-600" size={20} />
                About this plant
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {plant.description ||
                  "Healthy, well-grown plant perfect for home and garden."}
              </p>
            </motion.div>

            {/* Contact Buttons */}
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.a
                href={`https://wa.me/94771234567?text=I want to order ${plant.name}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3"
              >
                <MessageCircle size={24} />
                Order via WhatsApp
              </motion.a>

              <motion.a
                href="tel:+94771234567"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white/80 backdrop-blur-sm border-2 border-green-200 text-green-700 px-8 py-4 rounded-2xl font-bold text-lg hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Phone size={24} />
                Call Us Now
              </motion.a>
            </motion.div>

            {/* Visit Store */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border border-green-200"
            >
              <div className="flex items-start gap-3">
                <div className="bg-white p-3 rounded-xl">
                  <MapPin className="text-green-600" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Visit Our Nursery
                  </h4>
                  <p className="text-gray-700 text-sm mb-2">
                    123 Green Street, Negombo, Sri Lanka
                  </p>
                  <p className="text-gray-600 text-sm">
                    Open Mon-Sat: 8AM - 7PM | Sun: 9AM - 5PM
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}


"use client";

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, Sparkles, Grid3x3, LayoutGrid } from "lucide-react";
import PlantCard from "@/components/PlantCard";
import staticPlants from "@/data/plants";

const categories = [
  { name: "All", icon: "🌿", color: "from-green-500 to-emerald-500" },
  { name: "Flower Plants", icon: "🌸", color: "from-pink-500 to-rose-500" },
  { name: "Fruit Plants", icon: "🍊", color: "from-orange-500 to-amber-500" },
  { name: "Decorative Plants", icon: "🪴", color: "from-emerald-500 to-teal-500" },
  { name: "Medicinal Plants", icon: "🌱", color: "from-green-600 to-lime-500" },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const categoryVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  tap: { scale: 0.95 },
  hover: { scale: 1.05 },
};

const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: {
      duration: 0.3,
    },
  },
};

const blobVariants = {
  animate: {
    x: [0, 30, -20, 0],
    y: [0, -50, 20, 0],
    scale: [1, 1.1, 0.9, 1],
    transition: {
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function ShopPage() {

  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPlants() {
      try {
        // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/plants`);
        // const data = await res.json();
        // console.log(data)
        setPlants(staticPlants);
      } catch (err) {
        console.log("Error fetching plants:", err);
      } finally {
        setLoading(false);
      }
    }

    loadPlants();
  }, []);


  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [viewMode, setViewMode] = useState("grid-4");


  const filteredPlants = useMemo(() => {
    let list = [...plants];

    if (selectedCategory !== "All") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (search.trim()) {
      list = list.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [plants, selectedCategory, search, sort]);



  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-teal-50/20 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <motion.div
        variants={blobVariants}
        animate="animate"
        className="absolute top-20 -right-20 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
      />
      <motion.div
        variants={blobVariants}
        animate="animate"
        transition={{ delay: 2 }}
        className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {/* <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4"
          >
            <Sparkles size={16} />
            <span>Fresh Collection</span>
          </motion.div> */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
          >
            Our Plants Collection
            <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mt-2">
              🌿
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Browse our healthy plants collection — flower, fruit, decorative, and medicinal plants
          </motion.p>
        </motion.div>

        {/* Search & Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 mb-8 border border-green-100"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <motion.div
              whileFocus={{ scale: 1.02 }}
              className="flex-1 relative group"
            >
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors duration-300" size={20} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search plants... (Eg: Rose, Mango, Aloe)"
                className="w-full bg-green-50/50 border-2 border-green-100 rounded-2xl py-4 pl-14 pr-6 outline-none focus:ring-2 focus:ring-green-400 focus:border-green-300 transition-all duration-300"
              />
            </motion.div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 bg-green-50/50 border-2 border-green-100 rounded-2xl px-5 py-3">
              <SlidersHorizontal className="text-green-700" size={20} />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent outline-none text-sm font-medium text-gray-700 cursor-pointer"
              >
                <option value="default">Default</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex gap-2 bg-green-50/50 border-2 border-green-100 rounded-2xl p-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode("grid-3")}
                className={`p-3 rounded-xl transition-all duration-300 ${viewMode === "grid-3"
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-white"
                  }`}
              >
                <Grid3x3 size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode("grid-4")}
                className={`p-3 rounded-xl transition-all duration-300 ${viewMode === "grid-4"
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-white"
                  }`}
              >
                <LayoutGrid size={20} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-3 mb-8"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              variants={categoryVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => setSelectedCategory(cat.name)}
              className={`relative px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${selectedCategory === cat.name
                ? "bg-gradient-to-r " + cat.color + " text-white shadow-lg"
                : "bg-white/80 backdrop-blur-sm text-gray-700 border-2 border-green-100 hover:border-green-300"
                }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-lg">{cat.icon}</span>
                {cat.name}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-between mb-6"
        >
          <p className="text-sm font-medium text-gray-600">
            <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-green-100">
              Showing <span className="font-bold text-green-700">{filteredPlants.length}</span> plants
            </span>
          </p>
        </motion.div>

        {/* Grid */}
        {/* Grid */}
        {loading ? (
          <div className="text-center py-20">
            <p className="text-lg font-semibold text-green-700">Loading plants...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${search}-${plants.length}`} // ✅ includes plants length
              variants={cardContainerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className={`grid grid-cols-2 ${viewMode === "grid-4" ? "md:grid-cols-4" : "md:grid-cols-3"
                } gap-6`}
            >
              {filteredPlants.map((plant) => (
                <motion.div
                  key={plant._id || plant.id} // ✅ safe key
                  variants={cardVariants}
                  layout
                >
                  <PlantCard plant={plant} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}


        {/* No Results */}
        <AnimatePresence>
          {filteredPlants.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="text-center py-20"
            >
              <div className="inline-block bg-white/80 backdrop-blur-lg rounded-3xl p-12 shadow-xl border border-green-100">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  className="text-6xl mb-4"
                >
                  🔍
                </motion.div>
                <p className="text-2xl font-bold text-gray-800 mb-2">
                  No plants found
                </p>
                <p className="text-gray-600 mb-6">
                  Try changing category or searching a different name.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                  }}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Clear Filters
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}